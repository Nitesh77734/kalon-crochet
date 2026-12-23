import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Heart,
  LoaderCircle,
  LogOut,
  Package,
  ShieldCheck,
  ShoppingBag,
  UserRound,
} from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { useCart } from '../../context/useCart'

function MyAccount() {
  const { user, loading, signOut } = useAuth()
  const { cartCount, showToast } = useCart()
  const navigate = useNavigate()
  const [signingOut, setSigningOut] = useState(false)

  const handleLogout = async () => {
    if (signingOut) return
    setSigningOut(true)
    try {
      await signOut()
      showToast('Signed out successfully', { variant: 'success' })
      navigate('/login', { replace: true })
    } catch (error) {
      showToast(error.message || 'Unable to sign out. Please try again.', {
        variant: 'warning',
      })
      setSigningOut(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-alabaster">
        <LoaderCircle size={28} className="animate-spin text-terracotta" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: '/account' }} replace />
  }

  const customerName =
    user.user_metadata?.full_name || user.email?.split('@')[0] || 'Customer'
  const firstName = customerName.split(' ')[0]

  return (
    <main className="page-enter linen-texture min-h-screen bg-alabaster px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-9">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
            Your Personal Space
          </p>
          <h1 className="mt-2 font-heading text-4xl font-normal text-espresso sm:text-5xl">
            Hello, <span className="italic text-terracotta">{firstName}.</span>
          </h1>
          <p className="mt-2 text-sm text-taupe">
            Manage your bag, order history, and account from one calm place.
          </p>
        </div>

        {/* Profile Card */}
        <section className="relative mb-8 overflow-hidden rounded-2xl bg-espresso p-6 text-ivory shadow-[0_24px_50px_-28px_rgba(31,26,23,0.45)] sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-ivory/10" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-brass/50 bg-ivory/10 text-brass sm:h-20 sm:w-20">
              <UserRound size={30} strokeWidth={1.3} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-brass">
                Kalon Member
              </p>
              <h2 className="mt-1 font-heading text-3xl text-ivory">
                {customerName}
              </h2>
              <p className="mt-1 break-all text-sm text-linen/75">
                {user.email}
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sage/25 px-3 py-1 text-[11px] font-medium text-[#BFD5B8]">
                <ShieldCheck size={13} />
                Verified Customer Session
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={signingOut}
              className="inline-flex w-fit items-center justify-center gap-2 rounded-full border border-ivory/25 bg-ivory/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:border-terracotta hover:bg-terracotta disabled:opacity-60"
            >
              {signingOut ? (
                <LoaderCircle size={15} className="animate-spin" />
              ) : (
                <LogOut size={15} />
              )}
              {signingOut ? 'Signing Out' : 'Logout'}
            </button>
          </div>
        </section>

        {/* Action Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/my-orders"
            className="hover-lift group rounded-xl border border-linen bg-ivory p-7"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-oat text-espresso transition group-hover:bg-terracotta group-hover:text-ivory">
              <Package size={21} strokeWidth={1.5} />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-2xl text-espresso">My Orders</h3>
              <ArrowRight
                size={18}
                className="text-taupe transition group-hover:translate-x-1 group-hover:text-terracotta"
              />
            </div>
            <p className="mt-2 text-xs leading-6 text-taupe">
              Track deliveries and review your past handmade purchases.
            </p>
          </Link>

          <Link
            to="/cart"
            className="hover-lift group rounded-xl border border-linen bg-ivory p-7"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-oat text-espresso transition group-hover:bg-terracotta group-hover:text-ivory">
              <ShoppingBag size={21} strokeWidth={1.5} />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-2xl text-espresso">
                Shopping Bag
              </h3>
              <ArrowRight
                size={18}
                className="text-taupe transition group-hover:translate-x-1 group-hover:text-terracotta"
              />
            </div>
            <p className="mt-2 text-xs leading-6 text-taupe">
              {cartCount > 0
                ? `You have ${cartCount} ${cartCount === 1 ? 'item' : 'items'} waiting in your bag.`
                : 'Your bag is empty — explore new stitches.'}
            </p>
          </Link>

          <Link
            to="/shop"
            className="hover-lift group rounded-xl border border-linen bg-ivory p-7 sm:col-span-2 lg:col-span-1"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-oat text-espresso transition group-hover:bg-terracotta group-hover:text-ivory">
              <Heart size={21} strokeWidth={1.5} />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-2xl text-espresso">
                Shop Collection
              </h3>
              <ArrowRight
                size={18}
                className="text-taupe transition group-hover:translate-x-1 group-hover:text-terracotta"
              />
            </div>
            <p className="mt-2 text-xs leading-6 text-taupe">
              Discover fresh small-batch crochet bags, accessories, and decor.
            </p>
          </Link>
        </div>
      </div>
    </main>
  )
}

export default MyAccount
