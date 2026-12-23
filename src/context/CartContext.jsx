
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import { useNavigate } from 'react-router-dom'
import { CheckCircle2, X } from 'lucide-react'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

function getInitialCart() {
  try {
    const savedCart = localStorage.getItem('kalon-cart')
    return savedCart ? JSON.parse(savedCart) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const navigate = useNavigate()
  const { user, loading } = useAuth()

  const [cartItems, setCartItems] = useState(getInitialCart)
  const [toast, setToast] = useState('')

  // Clear cart when customer logs out
  useEffect(() => {
    if (!loading && !user) {
      setCartItems([])
    }
  }, [user, loading])

  // Save cart
  useEffect(() => {
    localStorage.setItem('kalon-cart', JSON.stringify(cartItems))
  }, [cartItems])

  // Auto hide notification
  useEffect(() => {
    if (!toast) return

    const timer = setTimeout(() => {
      setToast('')
    }, 2500)

    return () => clearTimeout(timer)
  }, [toast])

  // Add product to cart
  const addToCart = (product) => {
    if (loading) return false

    if (!user) {
      navigate('/login')
      return false
    }

    const cartProduct = {
      ...product,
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
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === cartProduct.id
      )

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === cartProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [
        ...currentItems,
        { ...cartProduct, quantity: 1 },
      ]
    })

    setToast('Product added to cart!')
    return true
  }

  // Remove product
  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    )
  }

  // Update quantity
  const updateQuantity = (productId, quantity) => {
    const newQuantity = Math.floor(Number(quantity))

    if (!Number.isFinite(newQuantity) || newQuantity < 1) {
      return
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  // Clear cart
  const clearCart = () => {
    setCartItems([])
  }

  // Cart count
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  // Cart subtotal
  const cartSubtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  )

  const value = {
    cartItems,
    cartCount,
    cartSubtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }

  return (
    <CartContext.Provider value={value}>
      {children}

      {/* Cart Success Notification */}
      {toast && (
        <div className="fixed top-6 right-5 z-9999 animate-in slide-in-from-right duration-300">
          <div className="flex items-center gap-3 bg-espresso text-white px-5 py-4 rounded-xl shadow-2xl min-w-70">

            <CheckCircle2
              size={22}
              className="text-sage shrink-0"
            />

            <div className="flex-1">
              <p className="text-sm font-semibold">
                {toast}
              </p>
              <p className="text-xs text-white/60 mt-1">
                Your item is ready in your cart.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setToast('')}
              className="text-white/60 hover:text-white"
              aria-label="Close notification"
            >
              <X size={17} />
            </button>

          </div>
        </div>
      )}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }

  return context
}

export default CartContext
