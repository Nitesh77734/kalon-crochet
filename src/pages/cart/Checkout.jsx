import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  LoaderCircle,
  Lock,
  MapPin,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
} from 'lucide-react'
import { useCart } from '../../context/useCart'
import { useAuth } from '../../context/useAuth'
import { useStoreSettings } from '../../context/useStoreSettings'
import { supabase } from '../../services/supabase'

function Checkout() {
  const { cartItems, cartSubtotal, clearCart } = useCart()
  const { user, loading: authLoading } = useAuth()
  const { settings, loading: settingsLoading } = useStoreSettings()

  const [formData, setFormData] = useState({
    name: null,
    email: null,
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    payment: 'cod',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [orderId, setOrderId] = useState('')

  const effectiveName = formData.name ?? user?.user_metadata?.full_name ?? ''
  const effectiveEmail = formData.email ?? user?.email ?? ''

  const freeShippingLimit = Number(settings.free_shipping_threshold ?? 2999)
  const shippingCharge = Number(settings.shipping_fee ?? 149)

  const shipping =
    cartSubtotal === 0 || cartSubtotal >= freeShippingLimit
      ? 0
      : shippingCharge

  const total = cartSubtotal + shipping
  const remainingAmount = Math.max(0, freeShippingLimit - cartSubtotal)

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading || settingsLoading || authLoading) return

    if (!user) {
      setError('Please sign in before placing your order.')
      return
    }

    if (cartItems.length === 0) {
      setError('Your bag is empty.')
      return
    }

    try {
      setLoading(true)
      setError('')

      const orderItems = cartItems.map((item) => ({
        product_id: item.originalProductId || item.id,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        color: item.color || '',
        size: item.size || '',
        image: item.image || '',
      }))

      const orderData = {
        customer_id: user.id,
        customer_name: effectiveName.trim(),
        email: effectiveEmail.trim(),
        phone: formData.phone.trim(),
        address_line: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        postal_code: formData.pincode.trim(),
        country: 'India',
        items: orderItems,
        subtotal: cartSubtotal,
        shipping_fee: shipping,
        total,
        payment_method: 'cod',
        payment_status: 'pending',
        status: 'pending',
      }

      const { data, error: orderError } = await supabase
        .from('orders')
        .insert([orderData])
        .select()
        .single()

      if (orderError) throw orderError

      setOrderId(data.id)
      clearCart()
    } catch (err) {
      console.error('Order creation error:', err)
      setError(
        err.message || 'Unable to place your order. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-linen bg-ivory px-4 py-3.5 text-sm text-espresso placeholder:text-taupe/60 outline-none transition focus:border-espresso focus:ring-2 focus:ring-espresso/10'

  if (authLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-alabaster">
        <LoaderCircle size={28} className="animate-spin text-terracotta" />
      </main>
    )
  }

  // Strict Guest Checkout Block
  if (!user && !orderId) {
    return (
      <main className="page-enter linen-texture flex min-h-[72vh] items-center justify-center bg-alabaster px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-linen bg-ivory p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-oat text-terracotta">
            <Lock size={26} strokeWidth={1.5} />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
            Sign In Required
          </p>
          <h1 className="mt-3 font-heading text-3xl text-espresso sm:text-4xl">
            Checkout is for members
          </h1>
          <p className="mt-3 text-sm leading-7 text-taupe">
            Please sign in to place your order and track your delivery.
            {cartItems.length > 0 &&
              ` Your ${cartItems.length} saved item${cartItems.length === 1 ? '' : 's'} will stay in your bag.`}
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              to="/login"
              state={{ from: '/checkout' }}
              className="btn-luxury flex w-full items-center justify-center gap-2.5 rounded-full bg-espresso px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
            >
              Sign In to Continue
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/signup"
              state={{ from: '/checkout' }}
              className="rounded-full border border-linen bg-alabaster px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition hover:border-espresso"
            >
              Create Account
            </Link>
          </div>
        </div>
      </main>
    )
  }

  // Success Screen
  if (orderId) {
    return (
      <main className="page-enter linen-texture flex min-h-[80vh] items-center justify-center bg-alabaster px-4 py-16">
        <div className="animate-fade-up w-full max-w-lg rounded-2xl border border-linen bg-ivory p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-sage/12">
            <CheckCircle size={40} className="text-sage" strokeWidth={1.5} />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
            A Little Joy Is On Its Way
          </p>
          <h1 className="mt-3 font-heading text-4xl text-espresso">
            Thank You!
          </h1>
          <p className="mt-4 text-sm leading-7 text-taupe">
            Your order has been received. We&apos;re excited to prepare your
            handmade Kalon piece with care.
          </p>

          <div className="mt-7 rounded-xl bg-oat p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
              Order Reference
            </p>
            <p className="mt-2 break-all text-sm font-semibold text-espresso">
              {orderId}
            </p>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-taupe">
            <Truck size={15} className="text-sage" />
            Cash on Delivery
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <Link
              to="/my-orders"
              className="btn-luxury flex w-full items-center justify-center gap-2.5 rounded-full bg-espresso py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
            >
              Track My Order
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/shop"
              className="py-2 text-xs font-semibold uppercase tracking-[0.16em] text-taupe hover:text-terracotta"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    )
  }

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <main className="page-enter flex min-h-[70vh] items-center justify-center bg-alabaster px-5">
        <div className="text-center">
          <ShoppingBag size={46} strokeWidth={1.1} className="mx-auto mb-5 text-taupe/40" />
          <h1 className="font-heading text-3xl text-espresso sm:text-4xl">
            Your bag is empty.
          </h1>
          <p className="mt-3 text-sm text-taupe">
            Let&apos;s find something handmade for you first.
          </p>
          <Link
            to="/shop"
            className="btn-luxury mt-7 inline-flex items-center gap-2.5 rounded-full bg-espresso px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
          >
            Explore Collection
            <ArrowRight size={15} />
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page-enter min-h-screen bg-alabaster px-4 py-10 sm:px-6 md:py-14 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 border-b border-linen pb-7">
          <Link
            to="/cart"
            className="mb-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-taupe transition hover:text-terracotta"
          >
            <ArrowLeft size={14} />
            Back to Bag
          </Link>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
            Almost Yours
          </p>
          <h1 className="mt-2 font-heading text-4xl font-normal text-espresso sm:text-5xl md:text-6xl">
            Checkout<span className="italic text-terracotta">.</span>
          </h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-10 lg:grid-cols-[1fr_390px] lg:gap-14">
            {/* Left Form */}
            <div className="space-y-9">
              {/* Step 1 */}
              <section className="rounded-xl border border-linen bg-ivory p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-oat text-espresso">
                    <UserRound size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                      Step 01
                    </p>
                    <h2 className="font-heading text-2xl text-espresso">
                      Contact Details
                    </h2>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    name="name"
                    placeholder="Full Name"
                    value={effectiveName}
                    onChange={handleChange}
                    className={inputClass}
                    autoComplete="name"
                    required
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={effectiveEmail}
                    onChange={handleChange}
                    className={inputClass}
                    autoComplete="email"
                    required
                  />
                  <div className="sm:col-span-2">
                    <input
                      name="phone"
                      type="tel"
                      placeholder="10-Digit Mobile Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClass}
                      pattern="[0-9]{10}"
                      maxLength={10}
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>
              </section>

              {/* Step 2 */}
              <section className="rounded-xl border border-linen bg-ivory p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-oat text-espresso">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                      Step 02
                    </p>
                    <h2 className="font-heading text-2xl text-espresso">
                      Delivery Address
                    </h2>
                  </div>
                </div>

                <div className="space-y-4">
                  <textarea
                    name="address"
                    placeholder="House No., Street, Landmark, Area"
                    value={formData.address}
                    onChange={handleChange}
                    className={inputClass}
                    rows={3}
                    autoComplete="street-address"
                    required
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleChange}
                      className={inputClass}
                      autoComplete="address-level2"
                      required
                    />
                    <input
                      name="state"
                      placeholder="State"
                      value={formData.state}
                      onChange={handleChange}
                      className={inputClass}
                      autoComplete="address-level1"
                      required
                    />
                  </div>
                  <input
                    name="pincode"
                    placeholder="6-Digit PIN Code"
                    value={formData.pincode}
                    onChange={handleChange}
                    className={inputClass}
                    pattern="[0-9]{6}"
                    maxLength={6}
                    inputMode="numeric"
                    autoComplete="postal-code"
                    required
                  />
                </div>
              </section>

              {/* Step 3 */}
              <section className="rounded-xl border border-linen bg-ivory p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-oat text-espresso">
                    <ShoppingBag size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                      Step 03
                    </p>
                    <h2 className="font-heading text-2xl text-espresso">
                      Payment Method
                    </h2>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-espresso bg-alabaster p-5">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={formData.payment === 'cod'}
                    onChange={handleChange}
                    className="h-4 w-4 accent-espresso"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-espresso">
                      Cash on Delivery
                    </p>
                    <p className="mt-0.5 text-xs text-taupe">
                      Pay when your handmade order arrives at your doorstep.
                    </p>
                  </div>
                  <Truck size={21} className="text-sage" />
                </label>
              </section>
            </div>

            {/* Right Summary */}
            <aside className="h-fit lg:sticky lg:top-28">
              <div className="rounded-xl border border-linen bg-ivory p-6 sm:p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-terracotta">
                  Your Selection
                </p>
                <h2 className="mt-2 mb-6 font-heading text-3xl text-espresso">
                  Order Summary
                </h2>

                <div className="mb-6 max-h-80 space-y-4 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3.5">
                      <div className="h-20 w-16 shrink-0 overflow-hidden rounded-sm bg-oat">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <ShoppingBag size={18} className="text-taupe/40" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-espresso">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-taupe">
                          Qty: {item.quantity}
                          {item.color ? ` · ${item.color}` : ''}
                          {item.size ? ` · ${item.size}` : ''}
                        </p>
                        <p className="mt-1.5 text-sm font-semibold text-espresso">
                          ₹{(
                            Number(item.price || 0) * Number(item.quantity || 1)
                          ).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mb-5 rounded-lg bg-oat/80 p-3.5 text-xs text-cocoa">
                  {shipping === 0
                    ? 'Your order qualifies for free shipping.'
                    : `Add ₹${remainingAmount.toLocaleString('en-IN')} more for complimentary shipping.`}
                </div>

                <div className="space-y-3 border-t border-linen pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-taupe">Subtotal</span>
                    <span className="text-espresso">
                      ₹{cartSubtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-taupe">Shipping</span>
                    <span className={shipping === 0 ? 'font-semibold text-sage' : 'text-espresso'}>
                      {shipping === 0
                        ? 'FREE'
                        : `₹${shipping.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-linen pt-4">
                    <span className="font-semibold text-espresso">Total</span>
                    <span className="font-heading text-3xl text-espresso">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {error && (
                  <p className="mt-4 rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || settingsLoading}
                  className="btn-luxury mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-espresso px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <LoaderCircle size={16} className="animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      Place Your Order
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-taupe">
                  <ShieldCheck size={14} className="text-sage" />
                  Order details are securely submitted
                </div>
              </div>

              <div className="mt-6 text-center">
                <PackageCheck size={20} className="mx-auto text-sage" />
                <p className="mt-2 font-heading text-lg italic text-espresso">
                  Made with love, just for you.
                </p>
              </div>
            </aside>
          </div>
        </form>
      </div>
    </main>
  )
}

export default Checkout
