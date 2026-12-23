import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle2, ShoppingBag, X } from 'lucide-react'
import { useAuth } from './useAuth'
import { CartContext } from './useCart'

const GUEST_CART_KEY = 'kalon-cart-guest'

function getCartStorageKey(userId) {
  return userId ? `kalon-cart-${userId}` : GUEST_CART_KEY
}

function readCart(storageKey) {
  if (!storageKey) return []

  try {
    const saved = localStorage.getItem(storageKey)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function mergeCartItems(userItems, guestItems) {
  if (!guestItems.length) return userItems
  if (!userItems.length) return guestItems

  const mergedMap = new Map()

  for (const item of userItems) {
    mergedMap.set(item.id, { ...item })
  }

  for (const guestItem of guestItems) {
    const existing = mergedMap.get(guestItem.id)
    if (existing) {
      const maxStock =
        guestItem.stock === undefined || guestItem.stock === null
          ? existing.stock === undefined || existing.stock === null
            ? Infinity
            : Math.max(1, Number(existing.stock))
          : Math.max(1, Number(guestItem.stock))

      mergedMap.set(guestItem.id, {
        ...existing,
        ...guestItem,
        quantity: Math.min(
          Number(existing.quantity || 1) + Number(guestItem.quantity || 1),
          maxStock
        ),
      })
    } else {
      mergedMap.set(guestItem.id, { ...guestItem })
    }
  }

  return Array.from(mergedMap.values())
}

function buildCartItemId(product) {
  const baseId = product.originalProductId || product.id
  const color = (product.color || product.colors?.[0] || '').trim()
  const size = (product.size || product.sizes?.[0] || '').trim()
  return `${baseId}::${color}::${size}`
}

export function CartProvider({ children }) {
  const { user, loading: authLoading } = useAuth()

  const currentUserId = user?.id ?? null
  const activeOwner = currentUserId || 'guest'

  // Track owner alongside items so switching guest <-> user never triggers
  // synchronous setState inside effects or leaks carts across accounts.
  const [cartState, setCartState] = useState(() => ({
    owner: 'guest',
    items: readCart(GUEST_CART_KEY),
  }))

  const [toast, setToast] = useState(null)

  const cartItems = useMemo(() => {
    if (cartState.owner === activeOwner) {
      return cartState.items
    }

    if (currentUserId) {
      const userSaved = readCart(getCartStorageKey(currentUserId))
      const guestSaved = readCart(GUEST_CART_KEY)
      return mergeCartItems(userSaved, guestSaved)
    }

    return readCart(GUEST_CART_KEY)
  }, [activeOwner, currentUserId, cartState])

  // Persist cart changes & merge guest cart into logged-in user storage on login
  useEffect(() => {
    if (authLoading) return

    const storageKey = getCartStorageKey(currentUserId)

    try {
      if (currentUserId && cartState.owner !== currentUserId) {
        const guestSaved = readCart(GUEST_CART_KEY)
        if (guestSaved.length > 0) {
          const userSaved = readCart(storageKey)
          const merged = mergeCartItems(userSaved, guestSaved)
          localStorage.setItem(storageKey, JSON.stringify(merged))
          localStorage.removeItem(GUEST_CART_KEY)
        }
        return
      }

      if (cartState.owner === activeOwner) {
        localStorage.setItem(storageKey, JSON.stringify(cartState.items))
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [authLoading, activeOwner, currentUserId, cartState])

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), toast.duration || 3200)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = useCallback((message, options = {}) => {
    setToast({
      id: Date.now(),
      message,
      subtext: options.subtext || '',
      variant: options.variant || 'success',
      showBagLink: Boolean(options.showBagLink),
      duration: options.duration || 3200,
    })
  }, [])

  const updateCartItems = useCallback(
    (updater) => {
      setCartState((prev) => {
        let baseItems

        if (prev.owner === activeOwner) {
          baseItems = prev.items
        } else if (currentUserId) {
          baseItems = mergeCartItems(
            readCart(getCartStorageKey(currentUserId)),
            readCart(GUEST_CART_KEY)
          )
        } else {
          baseItems = readCart(GUEST_CART_KEY)
        }

        const nextItems = updater(baseItems)

        if (currentUserId) {
          try {
            localStorage.removeItem(GUEST_CART_KEY)
          } catch {
            // Ignore storage errors
          }
        }

        return {
          owner: activeOwner,
          items: nextItems,
        }
      })
    },
    [activeOwner, currentUserId]
  )

  const addToCart = useCallback(
    (product, quantityToAdd = 1) => {
      if (authLoading) return false

      const qty = Math.max(1, Math.floor(Number(quantityToAdd) || 1))
      const availableStock =
        product.stock === undefined || product.stock === null
          ? Infinity
          : Math.max(0, Number(product.stock))

      if (availableStock < 1) {
        showToast('Currently out of stock', {
          subtext: 'This handmade piece is sold out right now.',
          variant: 'warning',
        })
        return false
      }

      const selectedColor = (product.color || product.colors?.[0] || '').trim()
      const selectedSize = (product.size || product.sizes?.[0] || '').trim()
      const originalProductId = product.originalProductId || product.id
      const cartId = buildCartItemId({
        ...product,
        originalProductId,
        color: selectedColor,
        size: selectedSize,
      })

      const normalizedProduct = {
        ...product,
        id: cartId,
        originalProductId,
        color: selectedColor,
        size: selectedSize,
        price: Number(product.price || 0),
        originalPrice: Number(
          product.originalPrice ?? product.original_price ?? 0
        ),
        image:
          product.image ||
          product.image_urls?.[0] ||
          product.image_url ||
          '',
        craftHours: product.craftHours ?? product.craft_hours ?? 0,
        stock: availableStock === Infinity ? undefined : availableStock,
      }

      let capped = false

      updateCartItems((currentItems) => {
        const existingItem = currentItems.find((item) => item.id === cartId)

        if (existingItem) {
          const nextQty = existingItem.quantity + qty
          if (nextQty > availableStock) {
            capped = true
          }
          const finalQty = Math.min(nextQty, availableStock)
          return currentItems.map((item) =>
            item.id === cartId
              ? { ...item, ...normalizedProduct, quantity: finalQty }
              : item
          )
        }

        const finalQty = Math.min(qty, availableStock)
        if (qty > availableStock) capped = true

        return [...currentItems, { ...normalizedProduct, quantity: finalQty }]
      })

      if (capped) {
        showToast('Maximum stock added', {
          subtext: `Only ${availableStock} piece${availableStock === 1 ? '' : 's'} available for ${product.name}.`,
          variant: 'warning',
          showBagLink: true,
        })
      } else {
        showToast(
          qty > 1 ? `${qty} items added to bag` : 'Added to your bag',
          {
            subtext: user
              ? product.name
              : `${product.name} · Sign in at checkout`,
            variant: 'success',
            showBagLink: true,
          }
        )
      }

      return true
    },
    [authLoading, user, showToast, updateCartItems]
  )

  const removeFromCart = useCallback(
    (productId) => {
      updateCartItems((currentItems) =>
        currentItems.filter((item) => item.id !== productId)
      )
    },
    [updateCartItems]
  )

  const updateQuantity = useCallback(
    (productId, quantity) => {
      const nextQuantity = Math.floor(Number(quantity))
      if (!Number.isFinite(nextQuantity) || nextQuantity < 1) return

      let cappedTo = null

      updateCartItems((currentItems) =>
        currentItems.map((item) => {
          if (item.id !== productId) return item
          const maxStock =
            item.stock === undefined || item.stock === null
              ? Infinity
              : Math.max(1, Number(item.stock))

          if (nextQuantity > maxStock) {
            cappedTo = maxStock
            return { ...item, quantity: maxStock }
          }

          return { ...item, quantity: nextQuantity }
        })
      )

      if (cappedTo !== null) {
        showToast('Stock limit reached', {
          subtext: `Only ${cappedTo} piece${cappedTo === 1 ? '' : 's'} available.`,
          variant: 'warning',
        })
      }
    },
    [updateCartItems, showToast]
  )

  const clearCart = useCallback(() => {
    setCartState({ owner: activeOwner, items: [] })
    const key = getCartStorageKey(currentUserId)
    try {
      localStorage.removeItem(key)
      if (currentUserId) {
        localStorage.removeItem(GUEST_CART_KEY)
      }
    } catch {
      // Ignore storage error
    }
  }, [activeOwner, currentUserId])

  const cartCount = useMemo(
    () =>
      cartItems.reduce((total, item) => total + Number(item.quantity || 0), 0),
    [cartItems]
  )

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total + Number(item.price || 0) * Number(item.quantity || 0),
        0
      ),
    [cartItems]
  )

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      cartSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      showToast,
    }),
    [
      cartItems,
      cartCount,
      cartSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      showToast,
    ]
  )

  return (
    <CartContext.Provider value={value}>
      {children}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed right-4 top-20 z-[9999] w-[calc(100%-2rem)] max-w-sm sm:right-6"
        >
          <div className="flex items-start gap-3.5 rounded-2xl border border-ivory/10 bg-espresso/95 px-4 py-4 text-ivory shadow-2xl backdrop-blur-md">
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                toast.variant === 'warning'
                  ? 'bg-terracotta/25 text-brass'
                  : 'bg-sage/25 text-[#A7C19F]'
              }`}
            >
              {toast.variant === 'warning' ? (
                <AlertCircle size={17} />
              ) : (
                <CheckCircle2 size={17} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-snug text-ivory">
                {toast.message}
              </p>
              {toast.subtext && (
                <p className="mt-1 truncate text-xs text-ivory/65">
                  {toast.subtext}
                </p>
              )}
              {toast.showBagLink && (
                <Link
                  to="/cart"
                  onClick={() => setToast(null)}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brass transition hover:text-ivory"
                >
                  <ShoppingBag size={12} />
                  View Bag
                </Link>
              )}
            </div>

            <button
              type="button"
              onClick={() => setToast(null)}
              className="rounded-full p-1 text-ivory/50 transition hover:bg-ivory/10 hover:text-ivory"
              aria-label="Close notification"
            >
              <X size={15} />
            </button>
          </div>
        </div>
      )}
    </CartContext.Provider>
  )
}
