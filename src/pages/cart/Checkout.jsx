
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  ArrowLeft,
  CheckCircle,
  LoaderCircle,
  Truck,
  ShieldCheck,
  MapPin,
  UserRound,
  PackageCheck,
  ArrowRight,
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../services/supabase'

function Checkout() {
  const { cartItems, cartSubtotal, clearCart } = useCart()
  const { user } = useAuth()

  const [shippingSettings, setShippingSettings] = useState({
    freeShippingLimit: 2999,
    shippingCharge: 149,
  })

  const [settingsLoading, setSettingsLoading] = useState(true)

  const [formData, setFormData] = useState({
    name: '',
    email: user?.email || '',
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

  // Load Shipping Settings
  useEffect(() => {
    async function getShippingSettings() {
      try {
        const { data, error } = await supabase
          .from('store_settings')
          .select('free_shipping_threshold, shipping_fee')
          .eq('id', 1)
          .single()

        if (error) throw error

        if (data) {
          setShippingSettings({
            freeShippingLimit: Number(
              data.free_shipping_threshold ?? 2999
            ),
            shippingCharge: Number(data.shipping_fee ?? 149),
          })
        }
      } catch (err) {
        console.error('Shipping settings error:', err)
      } finally {
        setSettingsLoading(false)
      }
    }

    getShippingSettings()
  }, [])

  const { freeShippingLimit, shippingCharge } = shippingSettings

  const shipping =
    cartSubtotal === 0 || cartSubtotal >= freeShippingLimit
      ? 0
      : shippingCharge

  const total = cartSubtotal + shipping

  const remainingAmount = Math.max(
    0,
    freeShippingLimit - cartSubtotal
  )

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading || settingsLoading) return

    if (!user) {
      setError('Please login before placing your order.')
      return
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty!')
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
        customer_name: formData.name.trim(),
        email: formData.email.trim(),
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
    'w-full border border-linen rounded-lg px-4 py-3.5 bg-ivory text-sm text-espresso placeholder:text-taupe/60 outline-none transition-colors focus:border-espresso focus:ring-1 focus:ring-espresso/10'

  // Success Screen
  if (orderId) {
    return (
      <main className="min-h-screen bg-alabaster px-5 py-16 flex items-center justify-center">
        <div className="max-w-xl w-full bg-ivory border border-linen rounded-2xl p-8 md:p-12 text-center animate-fade-up">

          <div className="w-20 h-20 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-7">
            <CheckCircle size={42} className="text-sage" strokeWidth={1.5} />
          </div>

          <p className="text-[10px] tracking-[0.3em] uppercase text-terracotta mb-4">
            A LITTLE JOY IS ON ITS WAY
          </p>

          <h1 className="font-heading text-3xl md:text-4xl text-espresso">
            Thank You for Your Order!
          </h1>

          <p className="text-sm text-taupe leading-7 mt-5">
            Your order has been received. We're excited to prepare something
            beautiful for you.
          </p>

          <div className="bg-oat rounded-xl p-5 mt-8">
            <p className="text-[10px] tracking-widest uppercase text-taupe mb-3">
              YOUR ORDER NUMBER
            </p>

            <p className="text-sm font-semibold text-espresso break-all">
              {orderId}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-taupe mt-6">
            <Truck size={17} />
            Cash on Delivery
          </div>

          <Link
            to="/my-orders"
            className="flex items-center justify-center gap-3 w-full mt-9 bg-espresso text-white py-4 rounded-lg text-xs tracking-widest uppercase hover:bg-terracotta transition-colors"
          >
            Track My Order
            <ArrowRight size={16} />
          </Link>

          <Link
            to="/shop"
            className="inline-block mt-6 text-sm text-taupe hover:text-terracotta"
          >
            Continue Shopping
          </Link>

        </div>
      </main>
    )
  }

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-alabaster flex items-center justify-center px-5">
        <div className="text-center">
          <ShoppingBag size={48} className="mx-auto text-taupe/40 mb-6" />

          <h1 className="font-heading text-3xl text-espresso">
            Your bag is empty.
          </h1>

          <p className="text-sm text-taupe mt-3">
            Let's find something handmade for you.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-7 bg-espresso text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-terracotta transition"
          >
            Explore Collection
            <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-alabaster px-5 py-12 md:py-16">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="border-b border-linen pb-8 mb-10">

          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs text-taupe hover:text-terracotta mb-9 transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Shopping Bag
          </Link>

          <p className="text-[10px] tracking-[0.3em] text-terracotta uppercase mb-4">
            ALMOST YOURS
          </p>

          <h1 className="font-heading text-4xl md:text-6xl text-espresso">
            Checkout<span className="text-terracotta">.</span>
          </h1>

          <p className="text-sm text-taupe mt-4">
            Just a few details before your handmade happiness arrives.
          </p>
        </div>

        {!user && (
          <div className="mb-8 rounded-xl border border-linen bg-oat p-5">
            <p className="text-sm text-espresso">
              Please login to your customer account before placing an order.
            </p>

            <Link
              to="/login"
              className="inline-block mt-3 text-sm font-semibold text-terracotta hover:underline"
            >
              Login to your account →
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-[1fr_390px] gap-10 lg:gap-16">

            {/* Left Form */}
            <div className="space-y-12">

              {/* Contact */}
              <section>
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-11 h-11 bg-oat rounded-full flex items-center justify-center">
                    <UserRound size={19} className="text-espresso" />
                  </div>

                  <div>
                    <p className="text-[10px] tracking-widest uppercase text-terracotta">
                      STEP 01
                    </p>
                    <h2 className="font-heading text-2xl text-espresso">
                      Contact Information
                    </h2>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                    autoComplete="name"
                    required
                  />

                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    autoComplete="email"
                    required
                  />

                  <div className="sm:col-span-2">
                    <input
                      name="phone"
                      type="tel"
                      placeholder="10 Digit Mobile Number"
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

              {/* Address */}
              <section>
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-11 h-11 bg-oat rounded-full flex items-center justify-center">
                    <MapPin size={19} className="text-espresso" />
                  </div>

                  <div>
                    <p className="text-[10px] tracking-widest uppercase text-terracotta">
                      STEP 02
                    </p>
                    <h2 className="font-heading text-2xl text-espresso">
                      Delivery Address
                    </h2>
                  </div>
                </div>

                <div className="space-y-4">
                  <textarea
                    name="address"
                    placeholder="House No., Street, Area"
                    value={formData.address}
                    onChange={handleChange}
                    className={inputClass}
                    rows={3}
                    autoComplete="street-address"
                    required
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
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
                    placeholder="6 Digit PIN Code"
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

              {/* Payment */}
              <section>
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-11 h-11 bg-oat rounded-full flex items-center justify-center">
                    <ShoppingBag size={19} className="text-espresso" />
                  </div>

                  <div>
                    <p className="text-[10px] tracking-widest uppercase text-terracotta">
                      STEP 03
                    </p>
                    <h2 className="font-heading text-2xl text-espresso">
                      Payment Method
                    </h2>
                  </div>
                </div>

                <label className="flex items-center gap-4 border border-espresso bg-ivory rounded-xl p-5 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={formData.payment === 'cod'}
                    onChange={handleChange}
                    className="accent-espresso"
                  />

                  <div className="flex-1">
                    <p className="text-sm font-semibold text-espresso">
                      Cash on Delivery
                    </p>

                    <p className="text-xs text-taupe mt-1">
                      Pay when your order arrives at your doorstep.
                    </p>
                  </div>

                  <Truck size={22} className="text-sage" />
                </label>
              </section>

            </div>

            {/* Right Summary */}
            <aside className="h-fit lg:sticky lg:top-28">
              <div className="bg-ivory border border-linen rounded-xl p-6 md:p-7">

                <p className="text-[10px] tracking-[0.25em] uppercase text-terracotta mb-3">
                  YOUR SELECTION
                </p>

                <h2 className="font-heading text-3xl text-espresso mb-7">
                  Order Summary
                </h2>

                {/* Products */}
                <div className="space-y-5 mb-7">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-20 bg-oat rounded-md overflow-hidden shrink-0">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ShoppingBag size={20} className="text-taupe/40" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-espresso">
                          {item.name}
                        </p>

                        <p className="text-xs text-taupe mt-1">
                          Qty: {item.quantity}
                        </p>

                        {item.color && (
                          <p className="text-[10px] text-taupe mt-1">
                            Colour: {item.color}
                          </p>
                        )}

                        {item.size && (
                          <p className="text-[10px] text-taupe mt-1">
                            Size: {item.size}
                          </p>
                        )}

                        <p className="text-sm font-semibold text-espresso mt-2">
                          ₹{(
                            Number(item.price || 0) *
                            Number(item.quantity || 1)
                          ).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping */}
                <div className="bg-oat rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Truck size={17} className="text-terracotta" />

                    <span className="text-xs font-medium text-espresso">
                      {shipping === 0
                        ? 'Free Shipping Unlocked'
                        : 'Shipping Information'}
                    </span>
                  </div>

                  <p className="text-xs text-taupe leading-5">
                    {shipping === 0
                      ? 'Your order qualifies for complimentary shipping.'
                      : `Add ₹${remainingAmount.toLocaleString('en-IN')} more to unlock free shipping.`}
                  </p>
                </div>

                {/* Price */}
                <div className="border-t border-linen pt-5 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-taupe">Subtotal</span>
                    <span className="text-espresso">
                      ₹{cartSubtotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-taupe">Shipping</span>
                    <span className={shipping === 0 ? 'text-sage font-medium' : 'text-espresso'}>
                      {shipping === 0
                        ? 'FREE'
                        : `₹${shipping.toLocaleString('en-IN')}`}
                    </span>
                  </div>

                  <div className="border-t border-linen pt-5 flex items-center justify-between">
                    <span className="font-semibold text-espresso">
                      Total
                    </span>

                    <span className="font-heading text-2xl text-espresso">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <p className="mt-5 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                    {error}
                  </p>
                )}

                {/* Place Order */}
                <button
                  type="submit"
                  disabled={loading || settingsLoading || !user}
                  className="w-full mt-8 bg-espresso text-white py-4 px-5 rounded-lg flex items-center justify-center gap-3 text-xs tracking-widest uppercase hover:bg-terracotta transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {settingsLoading ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Loading Shipping...
                    </>
                  ) : loading ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      Place Your Order
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 mt-5 text-taupe">
                  <ShieldCheck size={15} />
                  <span className="text-[10px]">
                    Your order details are securely submitted.
                  </span>
                </div>

              </div>

              {/* Handmade Note */}
              <div className="text-center mt-7 px-5">
                <PackageCheck size={23} className="mx-auto text-sage mb-3" />

                <p className="font-heading text-lg text-espresso">
                  Made with love, just for you.
                </p>

                <p className="text-xs text-taupe mt-2 leading-5">
                  Thank you for supporting handmade creations.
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
