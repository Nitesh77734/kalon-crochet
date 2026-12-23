import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  CreditCard,
  LoaderCircle,
  MapPin,
  Package,
  Receipt,
  ShoppingBag,
  Truck,
  UserRound,
} from 'lucide-react'

import { supabase } from '../../services/supabase'
import { useAuth } from '../../context/useAuth'

function OrderDetails() {
  const { id } = useParams()
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  const [order, setOrder] = useState(null)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (loading) return

    if (!user) {
      navigate('/login', { state: { from: `/my-orders/${id}` }, replace: true })
      return
    }

    let active = true

    supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .eq('customer_id', user.id)
      .maybeSingle()
      .then(({ data, error: fetchError }) => {
        if (!active) return
        if (fetchError) setError(fetchError.message)
        else setOrder(data)
        setFetching(false)
      })

    return () => {
      active = false
    }
  }, [id, user, loading, navigate])

  const formatDate = (date) => {
    if (!date) return 'Not available'
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const money = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`

  if (loading || fetching) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-alabaster">
        <LoaderCircle size={30} className="animate-spin text-terracotta" />
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-alabaster px-5">
        <div className="max-w-md rounded-2xl border border-linen bg-ivory p-10 text-center">
          <Package size={40} className="mx-auto mb-5 text-taupe/50" />
          <h2 className="font-heading text-3xl text-espresso">
            Order not found.
          </h2>
          <p className="mt-3 text-sm text-taupe">
            {error || 'This order could not be found.'}
          </p>
          <Link
            to="/my-orders"
            className="btn-luxury mt-7 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-terracotta"
          >
            <ArrowLeft size={14} />
            Back to My Orders
          </Link>
        </div>
      </div>
    )
  }

  // Includes 'confirmed' so admin status matches customer tracker
  const steps = [
    { key: 'pending', label: 'Pending', icon: Clock3 },
    { key: 'confirmed', label: 'Confirmed', icon: ClipboardCheck },
    { key: 'processing', label: 'Processing', icon: Package },
    { key: 'shipped', label: 'Shipped', icon: Truck },
    { key: 'delivered', label: 'Delivered', icon: CheckCircle2 },
  ]

  const currentStatus = order.status?.toLowerCase() || 'pending'
  const currentStep = steps.findIndex((step) => step.key === currentStatus)
  const isCancelled = currentStatus === 'cancelled'
  const items = Array.isArray(order.items) ? order.items : []

  const getItemName = (item) =>
    item.name || item.title || item.product_name || 'Crochet Product'
  const getItemImage = (item) =>
    item.image || item.image_url || item.image_urls?.[0] || null

  return (
    <main className="page-enter min-h-screen bg-alabaster px-4 py-12 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/my-orders"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-taupe transition hover:text-terracotta"
        >
          <ArrowLeft size={14} />
          Back to My Orders
        </Link>

        <div className="mb-8 border-b border-linen pb-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
            Order Tracking
          </p>
          <h1 className="mt-2 font-heading text-4xl text-espresso sm:text-5xl">
            Order Details<span className="italic text-terracotta">.</span>
          </h1>
          <p className="mt-3 break-all text-xs text-taupe">
            #{order.id} · {formatDate(order.created_at)}
          </p>
        </div>

        {/* Stepper */}
        <section className="mb-6 rounded-xl border border-linen bg-ivory p-5 sm:p-8">
          <div className="mb-7 flex items-center justify-between gap-3">
            <h2 className="font-heading text-2xl text-espresso">
              Order Progress
            </h2>
            <span className="rounded-full bg-oat px-3.5 py-1 text-xs font-semibold capitalize text-espresso">
              {order.status || 'Pending'}
            </span>
          </div>

          {isCancelled ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              This order has been cancelled.
            </div>
          ) : (
            <div className="no-scrollbar overflow-x-auto pb-1">
              <div className="grid min-w-[420px] grid-cols-5 gap-2">
                {steps.map((step, index) => {
                  const completed = currentStep >= 0 && index <= currentStep
                  const StepIcon = step.icon

                  return (
                    <div key={step.key} className="text-center">
                      <div
                        className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full transition ${
                          completed
                            ? 'bg-sage text-ivory shadow-sm'
                            : 'bg-oat text-taupe'
                        }`}
                      >
                        <StepIcon size={17} />
                      </div>
                      <p
                        className={`mt-2.5 text-[10px] sm:text-xs ${
                          completed
                            ? 'font-semibold text-espresso'
                            : 'text-taupe'
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            {/* Items */}
            <section className="rounded-xl border border-linen bg-ivory p-5 sm:p-7">
              <h2 className="mb-6 flex items-center gap-2.5 font-heading text-2xl text-espresso">
                <ShoppingBag size={19} className="text-terracotta" />
                Ordered Items
              </h2>
              <div className="divide-y divide-linen">
                {items.map((item, idx) => {
                  const image = getItemImage(item)
                  return (
                    <div
                      key={item.id || idx}
                      className="flex gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="h-20 w-16 shrink-0 overflow-hidden rounded-sm bg-oat">
                        {image ? (
                          <img
                            src={image}
                            alt={getItemName(item)}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-taupe">
                            <Package size={20} />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-espresso">
                          {getItemName(item)}
                        </p>
                        <p className="mt-1 text-xs text-taupe">
                          Qty: {item.quantity || 1}
                        </p>
                        {(item.color || item.size) && (
                          <p className="mt-0.5 text-xs text-taupe">
                            {[item.color, item.size].filter(Boolean).join(' / ')}
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 text-sm font-semibold text-espresso">
                        {money(
                          Number(item.price || item.sale_price || 0) *
                            Number(item.quantity || 1)
                        )}
                      </p>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Delivery */}
            <section className="rounded-xl border border-linen bg-ivory p-5 sm:p-7">
              <h2 className="mb-5 flex items-center gap-2.5 font-heading text-2xl text-espresso">
                <MapPin size={19} className="text-terracotta" />
                Delivery Address
              </h2>
              <div className="flex gap-3.5 text-sm text-taupe">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-oat text-espresso">
                  <UserRound size={17} />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-espresso">
                    {order.customer_name || 'Customer'}
                  </p>
                  {order.address_line && <p>{order.address_line}</p>}
                  <p>
                    {[order.city, order.state, order.postal_code]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                  {order.country && <p>{order.country}</p>}
                  {order.phone && <p className="pt-1">Phone: {order.phone}</p>}
                  {order.email && <p>Email: {order.email}</p>}
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-xl border border-linen bg-ivory p-5 sm:p-6">
              <h2 className="mb-5 flex items-center gap-2 font-heading text-2xl text-espresso">
                <Receipt size={19} className="text-terracotta" />
                Summary
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-taupe">
                  <span>Subtotal</span>
                  <span>{money(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-taupe">
                  <span>Shipping</span>
                  <span>{money(order.shipping_fee)}</span>
                </div>
                <div className="flex justify-between border-t border-linen pt-4 font-semibold text-espresso">
                  <span>Total</span>
                  <span className="font-heading text-2xl">
                    {money(order.total)}
                  </span>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-linen bg-ivory p-5 sm:p-6">
              <h2 className="mb-5 flex items-center gap-2 font-heading text-2xl text-espresso">
                <CreditCard size={19} className="text-terracotta" />
                Payment
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-taupe">Method</span>
                  <span className="capitalize text-espresso">
                    {order.payment_method || 'COD'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-taupe">Status</span>
                  <span className="capitalize text-espresso">
                    {order.payment_status || 'Pending'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-taupe">Placed On</span>
                  <span className="inline-flex items-center gap-1.5 text-espresso">
                    <CalendarDays size={13} className="text-sage" />
                    {formatDate(order.created_at)}
                  </span>
                </div>
              </div>
            </section>

            <Link
              to="/shop"
              className="btn-luxury flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
            >
              <ShoppingBag size={15} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default OrderDetails
