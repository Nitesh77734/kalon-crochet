
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Package,
  ShoppingBag,
  CalendarDays,
  ArrowRight,
  LoaderCircle,
  PackageCheck,
  CreditCard,
  Receipt,
} from 'lucide-react'

import { supabase } from '../../services/supabase'
import { useAuth } from '../../context/AuthContext'

function MyOrders() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  const [orders, setOrders] = useState([])
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (loading) return

    if (!user) {
      navigate('/login', { replace: true })
      return
    }

    const fetchOrders = async () => {
      setFetching(true)
      setError('')

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('customer_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        setError(error.message)
      } else {
        setOrders(data || [])
      }

      setFetching(false)
    }

    fetchOrders()
  }, [user, loading, navigate])

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const getStatusStyle = (status) => {
    const value = status?.toLowerCase()

    if (value === 'delivered') {
      return 'bg-sage/15 text-sage'
    }

    if (value === 'shipped') {
      return 'bg-blue-50 text-blue-700'
    }

    if (value === 'cancelled') {
      return 'bg-red-50 text-red-700'
    }

    if (value === 'processing') {
      return 'bg-terracotta/10 text-terracotta'
    }

    return 'bg-oat text-taupe'
  }

  if (loading || fetching) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-alabaster">
        <div className="text-center">
          <LoaderCircle
            size={34}
            className="mx-auto animate-spin text-terracotta"
          />
          <p className="mt-4 text-sm text-taupe">
            Preparing your orders...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-alabaster px-5 py-12 md:px-12">
      <div className="mx-auto max-w-6xl">

        <Link
          to="/account"
          className="mb-10 inline-flex items-center gap-2 text-sm text-taupe transition hover:text-terracotta"
        >
          <ArrowLeft size={16} />
          Back to Account
        </Link>

        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-linen pb-9 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs tracking-[0.3em] text-terracotta">
              YOUR KALON EXPERIENCE
            </p>

            <h1 className="mt-3 font-heading text-4xl text-espresso md:text-5xl">
              My Orders<span className="text-terracotta">.</span>
            </h1>

            <p className="mt-3 text-sm text-taupe">
              Every handmade piece, all in one place.
            </p>
          </div>

          <Link
            to="/shop"
            className="premium-button inline-flex w-fit items-center gap-3 bg-espresso px-6 py-3.5 text-xs tracking-wider text-white transition hover:bg-terracotta"
          >
            <ShoppingBag size={16} />
            EXPLORE COLLECTION
          </Link>
        </div>

        {/* Order Summary */}
        {!error && orders.length > 0 && (
          <div className="mb-9 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-4 border border-linen bg-ivory p-5">
              <div className="flex h-12 w-12 items-center justify-center bg-oat text-espresso">
                <Package size={23} strokeWidth={1.4} />
              </div>

              <div>
                <p className="text-xs text-taupe">Total Orders</p>
                <p className="mt-1 font-heading text-2xl text-espresso">
                  {orders.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border border-linen bg-ivory p-5">
              <div className="flex h-12 w-12 items-center justify-center bg-oat text-espresso">
                <PackageCheck size={23} strokeWidth={1.4} />
              </div>

              <div>
                <p className="text-xs text-taupe">Delivered Orders</p>
                <p className="mt-1 font-heading text-2xl text-espresso">
                  {orders.filter(
                    (order) => order.status?.toLowerCase() === 'delivered'
                  ).length}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="border border-red-200 bg-red-50 p-5 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!error && orders.length === 0 && (
          <div className="border border-linen bg-ivory px-6 py-16 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-oat text-espresso">
              <ShoppingBag size={34} strokeWidth={1.2} />
            </div>

            <p className="text-xs tracking-[0.25em] text-terracotta">
              A LITTLE SOMETHING IS MISSING
            </p>

            <h2 className="mt-3 font-heading text-3xl text-espresso">
              No orders yet.
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-taupe">
              Your handmade favourites are waiting. Explore our collection
              and find something special.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-espresso px-7 py-3.5 text-xs tracking-wider text-white transition hover:bg-terracotta"
            >
              EXPLORE COLLECTION
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* Orders */}
        <div className="space-y-5">
          {orders.map((order, index) => (
            <article
              key={order.id}
              className="group border border-linen bg-ivory p-5 transition duration-300 hover:border-terracotta/50 md:p-7 animate-fade-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex flex-col justify-between gap-4 border-b border-linen pb-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-taupe">
                    ORDER REFERENCE
                  </p>

                  <h3 className="mt-2 break-all font-heading text-lg text-espresso">
                    #{order.id}
                  </h3>
                </div>

                <span
                  className={`w-fit rounded-full px-4 py-2 text-xs font-medium capitalize ${getStatusStyle(order.status)}`}
                >
                  {order.status || 'Pending'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-6 py-6 md:grid-cols-3">

                <div>
                  <div className="mb-2 flex items-center gap-2 text-taupe">
                    <CalendarDays size={15} />
                    <span className="text-[10px] tracking-wider">
                      ORDER DATE
                    </span>
                  </div>

                  <p className="text-sm text-espresso">
                    {formatDate(order.created_at)}
                  </p>
                </div>

                <div>
                  <div className="mb-2 flex items-center gap-2 text-taupe">
                    <CreditCard size={15} />
                    <span className="text-[10px] tracking-wider">
                      PAYMENT
                    </span>
                  </div>

                  <p className="text-sm capitalize text-espresso">
                    {order.payment_method || 'COD'}
                  </p>

                  <p className="mt-1 text-xs capitalize text-taupe">
                    {order.payment_status || 'Pending'}
                  </p>
                </div>

                <div className="col-span-2 md:col-span-1">
                  <div className="mb-2 flex items-center gap-2 text-taupe">
                    <Receipt size={15} />
                    <span className="text-[10px] tracking-wider">
                      ORDER TOTAL
                    </span>
                  </div>

                  <p className="font-heading text-xl text-espresso">
                    ₹{Number(order.total || 0).toLocaleString('en-IN')}
                  </p>
                </div>

              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-linen pt-5 sm:flex-row sm:items-center">
                <p className="text-xs text-taupe">
                  {Array.isArray(order.items)
                    ? `${order.items.length} item(s) in this order`
                    : 'Your Kalon order'}
                </p>

                <Link
                  to={`/my-orders/${order.id}`}
                  className="inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-wider text-espresso transition hover:text-terracotta"
                >
                  VIEW ORDER DETAILS
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Note */}
        {orders.length > 0 && (
          <div className="mt-9 border border-linen bg-oat/50 p-5">
            <p className="text-xs leading-6 text-taupe">
              Need help with an order? Your order details and current status
              are available through the View Order Details link above.
            </p>
          </div>
        )}

      </div>
    </div>
  )
}

export default MyOrders
