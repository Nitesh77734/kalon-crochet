import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  UserRound,
  Package,
  MapPin,
  LogOut,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Heart,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

function MyAccount() {
  const { user, loading, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await signOut()
      navigate('/login', { replace: true })
    } catch (error) {
      alert(error.message || 'Unable to logout. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-alabaster">
        <p className="text-sm tracking-wide text-taupe">
          Loading your account...
        </p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const customerName =
    user.user_metadata?.full_name || 'Customer'

  const firstName = customerName.split(' ')[0]

  return (
    <div className="min-h-screen bg-alabaster px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-10 animate-fade-up">
          <p className="text-[10px] font-semibold tracking-[0.35em] text-terracotta">
            YOUR PERSONAL SPACE
          </p>

          <h1 className="mt-3 font-heading text-4xl text-espresso sm:text-5xl">
            My Account
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-taupe">
            Welcome back, {firstName}. Your little corner of Kalon is
            ready. Manage your account and keep track of your orders.
          </p>
        </div>

        {/* Profile Card */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-linen bg-ivory p-6 shadow-sm sm:p-9">
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-oat/70 blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-linen bg-oat text-espresso">
              <UserRound size={34} strokeWidth={1.2} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold tracking-[0.25em] text-terracotta">
                WELCOME TO KALON
              </p>

              <h2 className="mt-2 font-heading text-2xl text-espresso sm:text-3xl">
                {customerName}
              </h2>

              <p className="mt-2 break-all text-sm text-taupe">
                {user.email}
              </p>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-sage/10 px-3 py-1.5 text-xs text-sage">
                <ShieldCheck size={14} />
                Customer Account
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 self-start rounded-lg border border-linen px-5 py-3 text-sm text-espresso transition duration-300 hover:border-terracotta hover:bg-terracotta hover:text-white sm:self-center"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

        {/* Account Options */}
        <div className="mb-10">
          <div className="mb-5">
            <p className="text-[10px] font-semibold tracking-[0.3em] text-terracotta">
              ACCOUNT OVERVIEW
            </p>

            <h2 className="mt-2 font-heading text-2xl text-espresso">
              Everything in one place.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {/* My Orders */}
            <Link
              to="/my-orders"
              className="group rounded-2xl border border-linen bg-ivory p-7 transition duration-300 hover:-translate-y-1 hover:border-terracotta hover:shadow-lg sm:p-8"
            >
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-oat text-espresso transition duration-300 group-hover:bg-terracotta group-hover:text-white">
                <Package size={25} strokeWidth={1.4} />
              </div>

              <div className="flex items-center justify-between gap-3">
                <h3 className="font-heading text-2xl text-espresso">
                  My Orders
                </h3>

                <ArrowRight
                  size={20}
                  className="shrink-0 text-taupe transition duration-300 group-hover:translate-x-1 group-hover:text-terracotta"
                />
              </div>

              <p className="mt-3 text-sm leading-7 text-taupe">
                View your purchases, check order details and follow
                your order progress.
              </p>

              <p className="mt-6 text-[10px] font-semibold tracking-[0.2em] text-terracotta">
                VIEW YOUR ORDERS ↗
              </p>
            </Link>

            {/* Continue Shopping */}
            <Link
              to="/shop"
              className="group rounded-2xl border border-linen bg-ivory p-7 transition duration-300 hover:-translate-y-1 hover:border-terracotta hover:shadow-lg sm:p-8"
            >
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-oat text-espresso transition duration-300 group-hover:bg-terracotta group-hover:text-white">
                <ShoppingBag size={25} strokeWidth={1.4} />
              </div>

              <div className="flex items-center justify-between gap-3">
                <h3 className="font-heading text-2xl text-espresso">
                  Continue Shopping
                </h3>

                <ArrowRight
                  size={20}
                  className="shrink-0 text-taupe transition duration-300 group-hover:translate-x-1 group-hover:text-terracotta"
                />
              </div>

              <p className="mt-3 text-sm leading-7 text-taupe">
                Discover thoughtful handmade crochet pieces made
                with creativity and love.
              </p>

              <p className="mt-6 text-[10px] font-semibold tracking-[0.2em] text-terracotta">
                EXPLORE COLLECTION ↗
              </p>
            </Link>

          </div>
        </div>

        {/* Bottom Message */}
        <div className="rounded-2xl border border-linen bg-oat/60 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ivory text-terracotta">
              <Heart size={20} strokeWidth={1.5} />
            </div>

            <div>
              <h3 className="font-heading text-xl text-espresso">
                Made with love, just for you.
              </h3>

              <p className="mt-2 text-sm leading-7 text-taupe">
                Thank you for being a part of Kalon. Your account
                keeps your orders and shopping journey together.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default MyAccount