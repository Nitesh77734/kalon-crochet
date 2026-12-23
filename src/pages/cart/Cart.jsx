
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Truck,
  ShieldCheck,
  PackageCheck,
} from 'lucide-react'

import { useCart } from '../../context/CartContext'
import { supabase } from '../../services/supabase'

function Cart() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    removeFromCart,
    updateQuantity,
  } = useCart()

  const [shippingSettings, setShippingSettings] = useState({
    freeShippingLimit: 2999,
    shippingCharge: 149,
  })

  useEffect(() => {
    async function getShippingSettings() {
      const { data, error } = await supabase
        .from('store_settings')
        .select('free_shipping_threshold, shipping_fee')
        .eq('id', 1)
        .single()

      if (!error && data) {
        setShippingSettings({
          freeShippingLimit: Number(data.free_shipping_threshold ?? 2999),
          shippingCharge: Number(data.shipping_fee ?? 149),
        })
      }
    }

    getShippingSettings()
  }, [])

  const { freeShippingLimit, shippingCharge } = shippingSettings

  const shipping =
    cartSubtotal >= freeShippingLimit || cartSubtotal === 0
      ? 0
      : shippingCharge

  const total = cartSubtotal + shipping

  const remainingAmount = Math.max(
    0,
    freeShippingLimit - cartSubtotal
  )

  const progress =
    freeShippingLimit > 0
      ? Math.min(100, (cartSubtotal / freeShippingLimit) * 100)
      : 100

  return (
    <main className="min-h-screen bg-alabaster px-5 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 border-b border-linen pb-8">
          <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-terracotta">
            YOUR LITTLE COLLECTION
          </p>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h1 className="font-heading text-4xl text-espresso md:text-6xl">
              Shopping Bag<span className="text-terracotta">.</span>
            </h1>

            <p className="text-sm text-taupe">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
            </p>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-linen bg-ivory py-24 text-center">
            <ShoppingBag
              size={48}
              strokeWidth={1}
              className="mx-auto mb-6 text-taupe/40"
            />

            <h2 className="font-heading text-3xl text-espresso">
              Your bag is waiting.
            </h2>

            <p className="mt-3 text-sm text-taupe">
              Discover something beautifully handcrafted.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-espresso px-8 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-terracotta"
            >
              Explore Collection
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">

            {/* Products */}
            <section>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-heading text-2xl text-espresso">
                  Your Items
                </h2>

                <span className="text-xs text-taupe">
                  {cartItems.length} products
                </span>
              </div>

              <div className="border-t border-linen">
                {cartItems.map((item) => (
                  <article
                    key={item.id}
                    className="group flex gap-4 border-b border-linen py-7 md:gap-6"
                  >
                    {/* Image */}
                    <Link
                      to={`/product/${item.originalProductId || item.id}`}
                      className="h-32 w-28 shrink-0 overflow-hidden rounded-lg bg-oat md:h-40 md:w-36"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <ShoppingBag className="text-taupe/40" />
                        </div>
                      )}
                    </Link>

                    {/* Information */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <Link
                          to={`/product/${item.originalProductId || item.id}`}
                          className="font-heading text-lg text-espresso transition-colors hover:text-terracotta md:text-xl"
                        >
                          {item.name}
                        </Link>

                        {item.color && (
                          <p className="mt-2 text-xs text-taupe">
                            Colour: {item.color}
                          </p>
                        )}

                        {item.size && (
                          <p className="mt-1 text-xs text-taupe">
                            Size: {item.size}
                          </p>
                        )}

                        <p className="mt-3 text-sm font-semibold text-espresso">
                          ₹{Number(item.price || 0).toLocaleString('en-IN')}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        {/* Quantity */}
                        <div className="flex items-center rounded-md border border-linen bg-ivory">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                            className="p-2.5 hover:text-terracotta disabled:opacity-30"
                          >
                            <Minus size={13} />
                          </button>

                          <span className="w-8 text-center text-xs">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="p-2.5 hover:text-terracotta"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center gap-1.5 text-xs text-taupe transition-colors hover:text-terracotta"
                        >
                          <Trash2 size={14} />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="hidden text-right md:block">
                      <p className="text-sm font-semibold text-espresso">
                        ₹{(
                          Number(item.price || 0) *
                          Number(item.quantity || 1)
                        ).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <Link
                to="/shop"
                className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-taupe transition-colors hover:text-terracotta"
              >
                <ArrowRight size={15} className="rotate-180" />
                Continue Shopping
              </Link>

              {/* Trust Information */}
              <div className="mt-12 grid grid-cols-2 gap-4 border-t border-linen pt-8">
                <div className="flex items-center gap-3">
                  <PackageCheck size={22} className="text-sage" />
                  <div>
                    <p className="text-xs font-medium text-espresso">
                      Handmade with Care
                    </p>
                    <p className="mt-1 text-[10px] text-taupe">
                      Every piece is special
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck size={22} className="text-sage" />
                  <div>
                    <p className="text-xs font-medium text-espresso">
                      Secure Checkout
                    </p>
                    <p className="mt-1 text-[10px] text-taupe">
                      Safe order process
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Summary */}
            <aside className="h-fit lg:sticky lg:top-28">
              <div className="rounded-xl border border-linen bg-ivory p-6 md:p-8">

                <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-terracotta">
                  YOUR ORDER
                </p>

                <h2 className="mb-8 font-heading text-3xl text-espresso">
                  Order Summary
                </h2>

                {/* Shipping Progress */}
                <div className="mb-7 rounded-lg bg-oat p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <Truck size={17} className="text-terracotta" />

                    <span className="text-xs font-medium text-espresso">
                      {shipping === 0
                        ? 'You unlocked free shipping!'
                        : 'Free shipping is waiting'}
                    </span>
                  </div>

                  {shipping > 0 ? (
                    <>
                      <p className="text-xs leading-5 text-taupe">
                        Add ₹{remainingAmount.toLocaleString('en-IN')} more
                        to get free shipping.
                      </p>

                      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-linen">
                        <div
                          className="h-full rounded-full bg-terracotta transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-taupe">
                      Your order qualifies for complimentary shipping.
                    </p>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-taupe">Subtotal</span>
                    <span className="text-espresso">
                      ₹{cartSubtotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-taupe">Shipping</span>
                    <span
                      className={
                        shipping === 0
                          ? 'font-medium text-sage'
                          : 'text-espresso'
                      }
                    >
                      {shipping === 0
                        ? 'FREE'
                        : `₹${shipping.toLocaleString('en-IN')}`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-linen pt-5">
                    <span className="font-medium text-espresso">
                      Total Amount
                    </span>

                    <span className="font-heading text-2xl text-espresso">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-[10px] text-taupe">
                  Shipping charges are calculated according to your order value.
                </p>

                <Link
                  to="/checkout"
                  className="mt-8 flex w-full items-center justify-center gap-3 bg-espresso px-5 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-terracotta"
                >
                  Proceed to Checkout
                  <ArrowRight size={17} />
                </Link>

                <p className="mt-5 text-center text-[10px] text-taupe">
                  Thank you for supporting handmade creations.
                </p>

              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}

export default Cart
