import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CreditCard,
  LoaderCircle,
  Package,
  PackageCheck,
  Receipt,
  ShoppingBag,
} from 'lucide-react'

import { supabase } from '../../services/supabase'
import { useAuth } from '../../context/useAuth'

function MyOrders() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  const [orders, setOrders] = useState([])
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (loading) return

    if (!user) {
      navigate('/login', { state: { from: '/my-orders' }, replace: true })
      return
    }

    let active = true

    supabase
      .from('orders')
      .select('*')
      .eq('customer_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data, error: fetchError }) => {
        if (!active) return
        if (fetchError) setError(fetchError.message)
        else setOrders(data || [])
        setFetching(false)
      })

    return () => {
      active = false
    }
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
    if (value === 'delivered') return 'bg-sage/15 text-sage'
    if (value === 'confirmed') return 'bg-blue-50 text-blue-700'
    if (value === 'shipped') return 'bg-indigo-50 text-indigo-700'
    if (value === 'cancelled') return 'bg-red-50 text-red-700'
    if (value === 'processing') return 'bg-terracotta/12 text-terracotta'
    return 'bg-oat text-taupe'
  }

  if (loading || fetching) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-alabaster">
        <div className="text-center">
          <LoaderCircle size={30} className="mx-auto animate-spin text-terracotta" />
          <p className="mt-3 text-sm text-taupe">Loading your orders...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="page-enter min-h-screen bg-alabaster px-4 py-12 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/account"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-taupe transition hover:text-terracotta"
        >
          <ArrowLeft size={14} />
          Back to Account
        </Link>

        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-linen pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
              Order History
            </p>
            <h1 className="mt-2 font-heading text-4xl font-normal text-espresso sm:text-5xl">
              My Orders<span className="italic text-terracotta">.</span>
            </h1>
          </div>

          <Link
            to="/shop"
            className="btn-luxury inline-flex w-fit items-center gap-2.5 rounded-full bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-terracotta"
          >
            <ShoppingBag size={14} />
            Shop More
          </Link>
        </div>

        {!error && orders.length > 0 && (
          <div className="mb-8 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-4 rounded-xl border border-linen bg-ivory p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-oat text-espresso">
                <Package size={19} />
              </div>
              <div>
                <p className="text-xs text-taupe">Total Orders</p>
                <p className="font-heading text-3xl text-espresso">{orders.length}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-linen bg-ivory p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sage/12 text-sage">
                <PackageCheck size={19} />
              </div>
              <div>
                <p className="text-xs text-taupe">Delivered</p>
                <p className="font-heading text-3xl text-espresso">
                  {orders.filter((o) => o.status?.toLowerCase() === 'delivered').length}
                </p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
            {error}
          </div>
        )}

        {!error && orders.length === 0 && (
          <div className="rounded-2xl border border-linen bg-ivory px-6 py-20 text-center">
            <ShoppingBag size={36} strokeWidth={1.2} className="mx-auto mb-5 text-taupe/50" />
            <h2 className="font-heading text-3xl text-espresso">No orders yet.</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm text-taupe">
              Your handmade favourites are waiting in our collection.
            </p>
            <Link
              to="/shop"
              className="btn-luxury mt-7 inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
            >
              Explore Collection
              <ArrowRight size={15} />
            </Link>
          </div>
        )}

        <div className="space-y-4">
          {orders.map((order, index) => (
            <article
              key={order.id}
              style={{ animationDelay: `${index * 60}ms` }}
              className="animate-fade-up rounded-xl border border-linen bg-ivory p-5 transition hover:border-brass sm:p-6"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-linen pb-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-taupe">
                    Order Reference
                  </p>
                  <h3 className="mt-1 break-all text-sm font-semibold text-espresso">
                    #{order.id}
                  </h3>
                </div>

                <span
                  className={`w-fit rounded-full px-3.5 py-1.5 text-[11px] font-semibold capitalize ${getStatusStyle(order.status)}`}
                >
                  {order.status || 'Pending'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-5 py-5 sm:grid-cols-3">
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-taupe">
                    <CalendarDays size={13} />
                    Date
                  </p>
                  <p className="mt-1.5 text-sm text-espresso">
                    {formatDate(order.created_at)}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-taupe">
                    <CreditCard size={13} />
                    Payment
                  </p>
                  <p className="mt-1.5 text-sm capitalize text-espresso">
                    {order.payment_method || 'COD'} · {order.payment_status || 'Pending'}
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-taupe">
                    <Receipt size={13} />
                    Total
                  </p>
                  <p className="mt-1 font-heading text-2xl text-espresso">
                    ₹{Number(order.total || 0).toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-linen pt-4">
                <p className="text-xs text-taupe">
                  {Array.isArray(order.items)
                    ? `${order.items.length} item${order.items.length === 1 ? '' : 's'}`
                    : 'Kalon order'}
                </p>

                <Link
                  to={`/my-orders/${order.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition hover:text-terracotta"
                >
                  View Details
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}

export default MyOrders
