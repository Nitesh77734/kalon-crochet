
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Package,
  MapPin,
  CalendarDays,
  LoaderCircle,
  CheckCircle2,
  Clock3,
  Truck,
  CreditCard,
  Receipt,
  ShoppingBag,
  UserRound,
} from 'lucide-react'

import { supabase } from '../../services/supabase'
import { useAuth } from '../../context/AuthContext'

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
      navigate('/login', { replace: true })
      return
    }

    const fetchOrder = async () => {
      setFetching(true)
      setError('')

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('id', id)
        .eq('customer_id', user.id)
        .maybeSingle()

      if (error) {
        setError(error.message)
      } else {
        setOrder(data)
      }

      setFetching(false)
    }

    fetchOrder()
  }, [id, user, loading, navigate])

  const formatDate = (date) => {
    if (!date) return 'Not available'

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const money = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN')}`

  if (loading || fetching) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-alabaster">
        <div className="text-center">
          <LoaderCircle
            size={34}
            className="mx-auto animate-spin text-terracotta"
          />
          <p className="mt-4 text-sm text-taupe">
            Loading your order...
          </p>
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-alabaster px-5">
        <div className="max-w-md border border-linen bg-ivory p-10 text-center">
          <Package size={42} className="mx-auto mb-5 text-taupe" />

          <h2 className="font-heading text-3xl text-espresso">
            Order not found.
          </h2>

          <p className="mt-3 text-sm leading-6 text-taupe">
            {error || 'This order could not be found.'}
          </p>

          <Link
            to="/my-orders"
            className="mt-7 inline-flex items-center gap-2 bg-espresso px-6 py-3 text-sm text-white transition hover:bg-terracotta"
          >
            <ArrowLeft size={16} />
            Back to My Orders
          </Link>
        </div>
      </div>
    )
  }

  const steps = [
    { label: 'Pending', icon: Clock3 },
    { label: 'Processing', icon: Package },
    { label: 'Shipped', icon: Truck },
    { label: 'Delivered', icon: CheckCircle2 },
  ]

  const currentStatus = order.status?.toLowerCase() || 'pending'
  const currentStep = steps.findIndex(
    (step) => step.label.toLowerCase() === currentStatus
  )

  const isCancelled = currentStatus === 'cancelled'
  const items = Array.isArray(order.items) ? order.items : []

  const getItemName = (item) =>
    item.name || item.title || item.product_name || 'Crochet Product'

  const getItemImage = (item) =>
    item.image || item.image_url || item.image_urls?.[0] || null

  return (
    <div className="min-h-screen bg-alabaster px-5 py-12 md:px-12">
      <div className="mx-auto max-w-6xl">

        <Link
          to="/my-orders"
          className="mb-10 inline-flex items-center gap-2 text-sm text-taupe transition hover:text-terracotta"
        >
          <ArrowLeft size={16} />
          Back to My Orders
        </Link>

        {/* Header */}
        <div className="mb-10 border-b border-linen pb-9">
          <p className="text-xs tracking-[0.3em] text-terracotta">
            YOUR KALON EXPERIENCE
          </p>

          <h1 className="mt-3 font-heading text-4xl text-espresso md:text-5xl">
            Order Details<span className="text-terracotta">.</span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-taupe">
            <span className="break-all">Order ID: #{order.id}</span>
            <span className="hidden sm:block">•</span>
            <span>{formatDate(order.created_at)}</span>
          </div>
        </div>

        {/* Tracking */}
        <section className="mb-7 border border-linen bg-ivory p-6 md:p-9">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center bg-oat text-espresso">
              <Truck size={21} />
            </div>

            <div>
              <h2 className="font-heading text-2xl text-espresso">
                Track Your Order
              </h2>
              <p className="mt-1 text-xs text-taupe">
                Your order journey with Kalon.
              </p>
            </div>
          </div>

          {isCancelled ? (
            <div className="border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              This order has been cancelled.
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {steps.map((step, index) => {
                const completed = currentStep >= 0 && index <= currentStep
                const StepIcon = step.icon

                return (
                  <div key={step.label} className="relative text-center">
                    <div
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full ${
                        completed
                          ? 'bg-sage text-white'
                          : 'bg-oat text-taupe'
                      }`}
                    >
                      <StepIcon size={18} />
                    </div>

                    <p
                      className={`mt-3 text-[10px] sm:text-xs ${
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
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-linen pt-5">
            <span className="text-xs text-taupe">CURRENT ORDER STATUS</span>

            <span className="bg-oat px-4 py-2 text-xs font-semibold capitalize text-espresso">
              {order.status || 'Pending'}
            </span>
          </div>
        </section>

        <div className="grid gap-7 lg:grid-cols-[1.5fr_1fr]">

          {/* Left Column */}
          <div className="space-y-7">

            {/* Products */}
            <section className="border border-linen bg-ivory p-6 md:p-8">
              <div className="mb-7 flex items-center gap-3">
                <ShoppingBag size={21} className="text-terracotta" />
                <h2 className="font-heading text-2xl text-espresso">
                  Ordered Products
                </h2>
              </div>

              {items.length === 0 ? (
                <p className="text-sm text-taupe">
                  Product details are not available.
                </p>
              ) : (
                <div className="space-y-5">
                  {items.map((item, index) => {
                    const image = getItemImage(item)

                    return (
                      <div
                        key={item.id || index}
                        className="flex gap-4 border-b border-linen pb-5 last:border-0 last:pb-0"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden bg-oat">
                          {image ? (
                            <img
                              src={image}
                              alt={getItemName(item)}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-taupe">
                              <Package size={25} />
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-medium text-espresso">
                            {getItemName(item)}
                          </h3>

                          <p className="mt-2 text-xs text-taupe">
                            Quantity: {item.quantity || 1}
                          </p>

                          {(item.color || item.size) && (
                            <p className="mt-1 text-xs text-taupe">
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
              )}
            </section>

            {/* Delivery */}
            <section className="border border-linen bg-ivory p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <MapPin size={21} className="text-terracotta" />
                <h2 className="font-heading text-2xl text-espresso">
                  Delivery Information
                </h2>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-oat text-espresso">
                  <UserRound size={19} />
                </div>

                <div className="space-y-2 text-sm text-taupe">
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
                  {order.phone && <p>Phone: {order.phone}</p>}
                  {order.email && <p>Email: {order.email}</p>}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-7">

            {/* Price Summary */}
            <section className="border border-linen bg-ivory p-6 md:p-7">
              <div className="mb-6 flex items-center gap-3">
                <Receipt size={21} className="text-terracotta" />
                <h2 className="font-heading text-2xl text-espresso">
                  Order Summary
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-3 text-taupe">
                  <span>Subtotal</span>
                  <span>{money(order.subtotal)}</span>
                </div>

                <div className="flex justify-between gap-3 text-taupe">
                  <span>Shipping</span>
                  <span>{money(order.shipping_fee)}</span>
                </div>

                <div className="flex justify-between gap-3 border-t border-linen pt-5 font-semibold text-espresso">
                  <span>Total Amount</span>
                  <span className="font-heading text-xl">
                    {money(order.total)}
                  </span>
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="border border-linen bg-ivory p-6 md:p-7">
              <div className="mb-6 flex items-center gap-3">
                <CreditCard size={21} className="text-terracotta" />
                <h2 className="font-heading text-2xl text-espresso">
                  Payment Details
                </h2>
              </div>

              <div className="space-y-5 text-sm">
                <div>
                  <p className="mb-1 text-xs text-taupe">Payment Method</p>
                  <p className="capitalize text-espresso">
                    {order.payment_method || 'COD'}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs text-taupe">Payment Status</p>
                  <p className="capitalize text-espresso">
                    {order.payment_status || 'Pending'}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs text-taupe">Order Placed On</p>
                  <div className="flex items-center gap-2 text-espresso">
                    <CalendarDays size={15} className="text-sage" />
                    {formatDate(order.created_at)}
                  </div>
                </div>
              </div>
            </section>

            <Link
              to="/shop"
              className="flex items-center justify-center gap-3 bg-espresso px-6 py-4 text-xs tracking-wider text-white transition hover:bg-terracotta"
            >
              <ShoppingBag size={17} />
              CONTINUE SHOPPING
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetails
