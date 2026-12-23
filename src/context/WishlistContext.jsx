import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from './useAuth'
import { WishlistContext } from './useWishlist'

const GUEST_WISHLIST_KEY = 'kalon-wishlist-guest'

function getWishlistKey(userId) {
  return userId ? `kalon-wishlist-${userId}` : GUEST_WISHLIST_KEY
}

function readWishlist(key) {
  try {
    const saved = localStorage.getItem(key)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const { user, loading: authLoading } = useAuth()
  const activeOwner = user?.id || 'guest'

  const [state, setState] = useState(() => ({
    owner: 'guest',
    items: readWishlist(GUEST_WISHLIST_KEY),
  }))

  const wishlistItems = useMemo(() => {
    if (state.owner === activeOwner) return state.items
    return readWishlist(getWishlistKey(user?.id ?? null))
  }, [activeOwner, user?.id, state])

  useEffect(() => {
    if (authLoading) return
    if (state.owner !== activeOwner) return
    try {
      localStorage.setItem(
        getWishlistKey(user?.id ?? null),
        JSON.stringify(state.items)
      )
    } catch {
      // Ignore storage quota issues
    }
  }, [authLoading, activeOwner, user?.id, state])

  const isWishlisted = useCallback(
    (productId) => wishlistItems.some((item) => item.id === productId),
    [wishlistItems]
  )

  const toggleWishlist = useCallback(
    (product) => {
      if (!product?.id) return false
      let added = false

      setState((prev) => {
        const base =
          prev.owner === activeOwner
            ? prev.items
            : readWishlist(getWishlistKey(user?.id ?? null))

        const exists = base.some((item) => item.id === product.id)

        if (exists) {
          added = false
          return {
            owner: activeOwner,
            items: base.filter((item) => item.id !== product.id),
          }
        }

        added = true
        const normalized = {
          id: product.id,
          name: product.name || 'Handmade Piece',
          category: product.category || '',
          price: Number(product.price || 0),
          original_price: Number(
            product.original_price ?? product.originalPrice ?? 0
          ),
          image_url:
            product.image_urls?.[0] ||
            product.image_url ||
            product.image ||
            '',
          image_urls: Array.isArray(product.image_urls)
            ? product.image_urls
            : [],
          stock: product.stock,
          colors: Array.isArray(product.colors) ? product.colors : [],
          sizes: Array.isArray(product.sizes) ? product.sizes : [],
        }

        return {
          owner: activeOwner,
          items: [normalized, ...base],
        }
      })

      return added
    },
    [activeOwner, user?.id]
  )

  const removeFromWishlist = useCallback(
    (productId) => {
      setState((prev) => {
        const base =
          prev.owner === activeOwner
            ? prev.items
            : readWishlist(getWishlistKey(user?.id ?? null))
        return {
          owner: activeOwner,
          items: base.filter((item) => item.id !== productId),
        }
      })
    },
    [activeOwner, user?.id]
  )

  const value = useMemo(
    () => ({
      wishlistItems,
      wishlistCount: wishlistItems.length,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
    }),
    [wishlistItems, isWishlisted, toggleWishlist, removeFromWishlist]
  )

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}
