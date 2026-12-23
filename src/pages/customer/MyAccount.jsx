import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  LogOut,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { supabase } from '../../services/supabase'
import { useAuth } from '../../context/useAuth'
import { useCart } from '../../context/useCart'
import { useWishlist } from '../../context/useWishlist'
import AccountTabs from '../../components/account/AccountTabs'
import AccountOverview from '../../components/account/AccountOverview'
import AccountOrders from '../../components/account/AccountOrders'
import {
  AccountAddressesTab,
  AccountCustomRequestTab,
  AccountWishlistTab,
} from '../../components/account/AccountPanels'
import {
  KALON_EASE,
  buttonTap,
  tabContentVariants,
} from '../../lib/motion'

function getAddressKey(userId) {
  return userId ? `kalon-addresses-${userId}` : null
}

function readSavedAddresses(userId) {
  const key = getAddressKey(userId)
  if (!key) return []
  try {
    const saved = localStorage.getItem(key)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function getRewardsTier(orders) {
  const totalSpent = orders.reduce(
    (sum, order) =>
      order.status?.toLowerCase() === 'cancelled'
        ? sum
        : sum + Number(order.total || 0),
    0
  )

  if (totalSpent >= 5000 || orders.length >= 5) {
    return { name: 'Gold Loom Member', points: Math.round(totalSpent / 10) }
  }
  if (totalSpent >= 1500 || orders.length >= 2) {
    return { name: 'Silver Stitch Member', points: Math.round(totalSpent / 10) }
  }
  return { name: 'Stitch Circle Member', points: Math.round(totalSpent / 10) }
}

function AccountSkeleton() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="skeleton-shimmer h-52 w-full rounded-3xl" />
        <div className="skeleton-shimmer h-14 w-full rounded-2xl" />
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="skeleton-shimmer h-72 rounded-3xl lg:col-span-8" />
          <div className="skeleton-shimmer h-72 rounded-3xl lg:col-span-4" />
          <div className="skeleton-shimmer h-64 rounded-3xl lg:col-span-12" />
        </div>
      </div>
    </main>
  )
}

function MyAccount() {
  const { user, loading: authLoading, signOut } = useAuth()
  const { addToCart, showToast } = useCart()
  const { wishlistItems, toggleWishlist } = useWishlist()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('overview')
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [signingOut, setSigningOut] = useState(false)
  const [addrState, setAddrState] = useState({ ownerId: null, items: [] })

  const userId = user?.id ?? null

  useEffect(() => {
    if (authLoading || !userId) return

    let active = true

    supabase
      .from('orders')
      .select('*')
      .eq('customer_id', userId)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!active) return
        if (!error && Array.isArray(data)) {
          setOrders(data)
        }
        setOrdersLoading(false)
      })

    return () => {
      active = false
    }
  }, [authLoading, userId])

  const savedAddresses = useMemo(() => {
    if (!userId) return []
    if (addrState.ownerId === userId) return addrState.items
    return readSavedAddresses(userId)
  }, [userId, addrState])

  // Merge latest order address if no saved custom address exists
  const allAddresses = useMemo(() => {
    if (savedAddresses.length > 0) return savedAddresses
    const latestOrder = orders.find((o) => o.address_line)
    if (!latestOrder) return []
    return [
      {
        id: `order-${latestOrder.id}`,
        label: 'Latest Order',
        name: latestOrder.customer_name || '',
        phone: latestOrder.phone || '',
        address_line: latestOrder.address_line,
        city: latestOrder.city,
        state: latestOrder.state,
        postal_code: latestOrder.postal_code,
        isDefault: true,
        fromOrder: true,
      },
    ]
  }, [savedAddresses, orders])

  const defaultAddress =
    allAddresses.find((a) => a.isDefault) || allAddresses[0] || null

  const persistAddresses = (nextItems) => {
    if (!userId) return
    setAddrState({ ownerId: userId, items: nextItems })
    const key = getAddressKey(userId)
    if (key) {
      try {
        localStorage.setItem(key, JSON.stringify(nextItems))
      } catch {
        // Ignore storage error
      }
    }
  }

  const handleAddAddress = (newAddr) => {
    const next = [...savedAddresses, newAddr]
    persistAddresses(next)
    showToast('Address saved', { variant: 'success' })
  }

  const handleDeleteAddress = (id) => {
    const filtered = savedAddresses.filter((a) => a.id !== id)
    if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
      filtered[0] = { ...filtered[0], isDefault: true }
    }
    persistAddresses(filtered)
  }

  const handleSetDefaultAddress = (id) => {
    const next = savedAddresses.map((a) => ({
      ...a,
      isDefault: a.id === id,
    }))
    persistAddresses(next)
  }

  const handleToggleWishlist = (product) => {
    const added = toggleWishlist(product)
    showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', {
      subtext: product.name,
      variant: 'success',
    })
  }

  const handleQuickReorder = (order) => {
    const items = Array.isArray(order?.items) ? order.items : []
    if (items.length === 0) return

    items.forEach((item) => {
      addToCart(
        {
          id: item.product_id || item.id,
          originalProductId: item.product_id || item.id,
          name: item.name || 'Handmade Piece',
          price: Number(item.price || 0),
          image: item.image || '',
          color: item.color || '',
          size: item.size || '',
        },
        Number(item.quantity || 1)
      )
    })
  }

  const handleLogout = async () => {
    if (signingOut) return
    setSigningOut(true)
    try {
      await signOut()
      showToast('Signed out successfully', { variant: 'success' })
      navigate('/login', { replace: true })
    } catch (err) {
      showToast(err.message || 'Unable to logout.', { variant: 'warning' })
      setSigningOut(false)
    }
  }

  if (authLoading || (user && ordersLoading)) {
    return <AccountSkeleton />
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: '/account' }} replace />
  }

  const customerName =
    user.user_metadata?.full_name || user.email?.split('@')[0] || 'Friend'
  const firstName = customerName.split(' ')[0]
  const userInitial = customerName.trim().charAt(0).toUpperCase() || 'K'
  const rewards = getRewardsTier(orders)

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* 1. Hero Profile Header with Soft Gradient Mesh */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: KALON_EASE }}
          className="hero-mesh shadow-warm relative overflow-hidden rounded-3xl border border-[var(--border-warm)] p-6 sm:p-9"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4 sm:items-center sm:gap-5">
              {/* Warm Initial Avatar */}
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--text-primary)] font-heading text-3xl italic text-[var(--brand-ochre)] shadow-[0_10px_24px_-12px_rgba(35,27,23,0.45)] sm:h-20 sm:w-20 sm:text-4xl">
                {userInitial}
              </div>

              <div className="min-w-0">
                {/* Stitch Rewards Ochre Tier Pill */}
                <div className="mb-2.5 inline-flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand-ochre)]/45 bg-[var(--brand-ochre)]/18 px-3 py-1 text-[11px] font-semibold text-[#875809]">
                    <Award size={12} />
                    {rewards.name}
                  </span>
                  <span className="tabular-nums rounded-full bg-[var(--bg-card)]/80 px-2.5 py-1 text-[10px] font-semibold text-[var(--text-muted)]">
                    {rewards.points} Stitch pts
                  </span>
                </div>

                <h1 className="font-heading text-3xl font-medium leading-tight text-[var(--text-primary)] sm:text-4xl md:text-[42px]">
                  Welcome back,{' '}
                  <span className="italic text-[var(--brand-terracotta)]">
                    {firstName}
                  </span>
                </h1>
                <p className="mt-1 truncate text-xs text-[var(--text-muted)] sm:text-sm">
                  {user.email}
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <motion.div whileTap={buttonTap}>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-terracotta)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFDF9] shadow-[0_10px_24px_-12px_rgba(217,107,67,0.7)] transition hover:bg-[var(--text-primary)]"
                >
                  <Sparkles size={14} />
                  Browse New Drops
                  <ArrowRight size={14} />
                </Link>
              </motion.div>

              <motion.button
                type="button"
                whileTap={buttonTap}
                onClick={handleLogout}
                disabled={signingOut}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-warm)] bg-[var(--bg-card)]/90 px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--brand-terracotta)] hover:text-[var(--brand-terracotta)] disabled:opacity-60"
              >
                <LogOut size={14} />
                {signingOut ? 'Signing out...' : 'Logout'}
              </motion.button>
            </div>
          </div>

          {/* Warm Quick Stats Strip */}
          <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[var(--border-warm)]/80 pt-5 sm:max-w-lg sm:gap-6">
            <div>
              <p className="tabular-nums font-heading text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                {orders.length}
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">Orders</p>
            </div>
            <div className="border-l border-[var(--border-warm)] pl-3 sm:pl-6">
              <p className="tabular-nums font-heading text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                {wishlistItems.length}
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">Saved</p>
            </div>
            <div className="border-l border-[var(--border-warm)] pl-3 sm:pl-6">
              <p className="tabular-nums flex items-center gap-1 font-heading text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                {orders.filter((o) => o.status?.toLowerCase() === 'delivered').length}
                <ShoppingBag size={14} className="text-[var(--brand-sage)]" />
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">Delivered</p>
            </div>
          </div>
        </motion.section>

        {/* 2. Animated Navigation Tabs (layoutId="account-tab-pill") */}
        <AccountTabs
          activeTab={activeTab}
          onChange={setActiveTab}
          counts={{
            orders: orders.length,
            wishlist: wishlistItems.length,
          }}
        />

        {/* 3. Animated Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={tabContentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {activeTab === 'overview' && (
              <AccountOverview
                orders={orders}
                wishlistItems={wishlistItems}
                defaultAddress={defaultAddress}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={(item) => addToCart(item, 1)}
                onQuickReorder={handleQuickReorder}
                onSwitchTab={setActiveTab}
              />
            )}

            {activeTab === 'orders' && (
              <AccountOrders
                orders={orders}
                onQuickReorder={handleQuickReorder}
              />
            )}

            {activeTab === 'wishlist' && (
              <AccountWishlistTab
                wishlistItems={wishlistItems}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={(item) => addToCart(item, 1)}
              />
            )}

            {activeTab === 'addresses' && (
              <AccountAddressesTab
                addresses={allAddresses}
                onAddAddress={handleAddAddress}
                onDeleteAddress={handleDeleteAddress}
                onSetDefault={handleSetDefaultAddress}
              />
            )}

            {activeTab === 'custom' && (
              <AccountCustomRequestTab user={user} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  )
}

export default MyAccount
