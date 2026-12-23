import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Lock,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react'

import { useAuth } from '../../context/useAuth'
import { useCart } from '../../context/useCart'
import { useStoreSettings } from '../../context/useStoreSettings'
import { EditorialArtwork } from '../../components/common/Motion'

function Cart() {
  const { user, loading: authLoading } = useAuth()
  const { settings } = useStoreSettings()
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    removeFromCart,
    updateQuantity,
  } = useCart()

  const freeShippingLimit = Number(settings.free_shipping_threshold ?? 2999)
  const shippingCharge = Number(settings.shipping_fee ?? 149)

  const shipping =
    cartSubtotal >= freeShippingLimit || cartSubtotal === 0 ? 0 : shippingCharge

  const total = cartSubtotal + shipping
  const remainingAmount = Math.max(0, freeShippingLimit - cartSubtotal)
  const progress =
    freeShippingLimit > 0
      ? Math.min(100, (cartSubtotal / freeShippingLimit) * 100)
      : 100

  return (
    <main className="page-enter min-h-screen bg-alabaster px-4 py-10 sm:px-6 md:py-14 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-10 border-b border-linen pb-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
            Your Little Collection
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="font-heading text-4xl font-normal text-espresso sm:text-5xl md:text-6xl">
              Shopping <span className="italic text-terracotta">Bag.</span>
            </h1>
            <p className="text-sm text-taupe">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
            </p>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-xl border border-linen bg-ivory px-6 py-24 text-center">
            <ShoppingBag
              size={44}
              strokeWidth={1.1}
              className="mx-auto mb-5 text-taupe/40"
            />
            <h2 className="font-heading text-3xl text-espresso sm:text-4xl">
              Your bag is waiting.
            </h2>
            <p className="mt-3 text-sm text-taupe">
              Discover something beautifully handcrafted to fill it.
            </p>
            <Link
              to="/shop"
              className="btn-luxury mt-8 inline-flex items-center gap-2.5 rounded-full bg-espresso px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
            >
              Explore Collection
              <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
            {/* Items */}
            <section>
              <div className="divide-y divide-linen border-y border-linen">
                {cartItems.map((item) => {
                  const maxStock =
                    item.stock === undefined || item.stock === null
                      ? null
                      : Number(item.stock)
                  const atMax = maxStock !== null && item.quantity >= maxStock

                  return (
                    <article
                      key={item.id}
                      className="flex gap-4 py-6 sm:gap-6 sm:py-7"
                    >
                      <Link
                        to={`/product/${item.originalProductId || item.id}`}
                        className="h-28 w-24 shrink-0 overflow-hidden rounded-sm bg-oat sm:h-36 sm:w-28"
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover transition duration-500 hover:scale-105"
                          />
                        ) : (
                          <EditorialArtwork label="Kalon" sublabel="" />
                        )}
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.originalProductId || item.id}`}
                              className="font-heading text-xl leading-tight text-espresso transition hover:text-terracotta sm:text-2xl"
                            >
                              {item.name}
                            </Link>
                            <p className="hidden shrink-0 text-sm font-bold text-espresso sm:block">
                              ₹{(
                                Number(item.price || 0) * Number(item.quantity || 1)
                              ).toLocaleString('en-IN')}
                            </p>
                          </div>

                          <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] text-taupe">
                            {item.color && (
                              <span className="rounded-full bg-oat px-2.5 py-0.5">
                                {item.color}
                              </span>
                            )}
                            {item.size && (
                              <span className="rounded-full bg-oat px-2.5 py-0.5">
                                {item.size}
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-sm font-semibold text-espresso sm:text-xs sm:font-medium sm:text-taupe">
                            ₹{Number(item.price || 0).toLocaleString('en-IN')} each
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <div className="flex items-center rounded-full border border-linen bg-ivory">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              aria-label="Decrease quantity"
                              className="p-2.5 transition hover:text-terracotta disabled:opacity-30"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold text-espresso">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={atMax}
                              aria-label="Increase quantity"
                              className="p-2.5 transition hover:text-terracotta disabled:opacity-30"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-taupe transition hover:text-terracotta"
                          >
                            <Trash2 size={14} />
                            Remove
                          </button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-taupe transition hover:text-terracotta"
                >
                  <ArrowRight size={14} className="rotate-180" />
                  Continue Shopping
                </Link>

                <div className="flex items-center gap-5 text-xs text-taupe">
                  <span className="inline-flex items-center gap-1.5">
                    <PackageCheck size={16} className="text-sage" />
                    Handmade with care
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={16} className="text-sage" />
                    Secure checkout
                  </span>
                </div>
              </div>
            </section>

            {/* Summary */}
            <aside className="h-fit lg:sticky lg:top-28">
              <div className="rounded-xl border border-linen bg-ivory p-6 sm:p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-terracotta">
                  Your Order
                </p>
                <h2 className="mt-2 font-heading text-3xl text-espresso">
                  Order Summary
                </h2>

                {/* Free Shipping Progress */}
                <div className="mt-6 rounded-lg bg-oat/80 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-espresso">
                    <Truck size={15} className="text-terracotta" />
                    <span>
                      {shipping === 0
                        ? 'Complimentary shipping unlocked!'
                        : `Add ₹${remainingAmount.toLocaleString('en-IN')} for free shipping`}
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-linen">
                    <div
                      className="h-full rounded-full bg-terracotta transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-3.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-taupe">Subtotal</span>
                    <span className="font-medium text-espresso">
                      ₹{cartSubtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-taupe">Shipping</span>
                    <span
                      className={
                        shipping === 0
                          ? 'font-semibold text-sage'
                          : 'font-medium text-espresso'
                      }
                    >
                      {shipping === 0
                        ? 'FREE'
                        : `₹${shipping.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-linen pt-4">
                    <span className="font-semibold text-espresso">Total</span>
                    <span className="font-heading text-3xl font-medium text-espresso">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {!authLoading && !user ? (
                  <>
                    <Link
                      to="/login"
                      state={{ from: '/checkout' }}
                      className="btn-luxury mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-espresso px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
                    >
                      <Lock size={14} />
                      Sign In to Checkout
                      <ArrowRight size={15} />
                    </Link>
                    <p className="mt-3 text-center text-[11px] leading-5 text-taupe">
                      Login required to place an order — your bag items will be
                      saved automatically.
                    </p>
                  </>
                ) : (
                  <>
                    <Link
                      to="/checkout"
                      className="btn-luxury mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-espresso px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta"
                    >
                      Proceed to Checkout
                      <ArrowRight size={15} />
                    </Link>
                    <p className="mt-4 text-center text-[11px] text-taupe">
                      Cash on Delivery available across India.
                    </p>
                  </>
                )}
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}

export default Cart
