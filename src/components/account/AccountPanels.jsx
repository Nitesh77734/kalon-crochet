import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  LoaderCircle,
  MapPin,
  Plus,
  Send,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { supabase } from '../../services/supabase'
import {
  buttonTap,
  cardHoverLift,
  heartPopVariants,
  staggerContainer,
  staggerItem,
} from '../../lib/motion'
import { EditorialArtwork } from '../common/Motion'

export function AccountWishlistTab({ wishlistItems = [], onToggleWishlist, onAddToCart }) {
  if (wishlistItems.length === 0) {
    return (
      <div className="shadow-warm flex flex-col items-center justify-center rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-card)] px-6 py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand-rose)]/14 text-[var(--brand-rose)]">
          <Heart size={28} strokeWidth={1.5} />
        </div>
        <h3 className="font-heading text-2xl text-[var(--text-primary)]">
          Your wishlist is empty
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--text-muted)]">
          Save handmade bags, charms, and home decor pieces you love while
          browsing the shop.
        </p>
        <motion.div whileTap={buttonTap} className="mt-6">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-terracotta)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFDF9] transition hover:bg-[var(--text-primary)]"
          >
            Explore Collection
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3"
    >
      {wishlistItems.map((item) => (
        <motion.article
          key={item.id}
          variants={staggerItem}
          whileHover={cardHoverLift}
          className="shadow-warm group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)]"
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-subtle)]">
            <Link to={`/product/${item.id}`} className="block h-full w-full">
              {item.image_url ? (
                <img
                  src={item.image_url}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <EditorialArtwork label={item.name} sublabel="Saved" />
              )}
            </Link>

            <motion.button
              type="button"
              variants={heartPopVariants}
              initial="rest"
              whileTap="pop"
              onClick={() => onToggleWishlist(item)}
              aria-label={`Remove ${item.name} from wishlist`}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9]/92 text-[var(--brand-rose)] shadow-sm backdrop-blur-sm"
            >
              <Heart size={16} className="fill-[var(--brand-rose)]" />
            </motion.button>
          </div>

          <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
            <div>
              <Link
                to={`/product/${item.id}`}
                className="line-clamp-2 font-heading text-base leading-snug text-[var(--text-primary)] hover:text-[var(--brand-terracotta)] sm:text-lg"
              >
                {item.name}
              </Link>
              <p className="tabular-nums mt-1 text-sm font-bold text-[var(--text-primary)]">
                ₹{Number(item.price || 0).toLocaleString('en-IN')}
              </p>
            </div>

            <motion.button
              type="button"
              whileTap={buttonTap}
              onClick={() => onAddToCart(item)}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--text-primary)] py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFFDF9] transition hover:bg-[var(--brand-terracotta)]"
            >
              <ShoppingBag size={13} />
              Move to Bag
            </motion.button>
          </div>
        </motion.article>
      ))}
    </motion.div>
  )
}

export function AccountAddressesTab({
  addresses = [],
  onAddAddress,
  onDeleteAddress,
  onSetDefault,
}) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    label: 'Home',
    name: '',
    phone: '',
    address_line: '',
    city: '',
    state: '',
    postal_code: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.address_line.trim() || !form.city.trim()) return
    onAddAddress({
      id: `addr-${Date.now()}`,
      label: form.label.trim() || 'Home',
      name: form.name.trim(),
      phone: form.phone.trim(),
      address_line: form.address_line.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      postal_code: form.postal_code.trim(),
      isDefault: addresses.length === 0,
    })
    setForm({
      label: 'Home',
      name: '',
      phone: '',
      address_line: '',
      city: '',
      state: '',
      postal_code: '',
    })
    setShowForm(false)
  }

  const inputClass =
    'w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--brand-terracotta)]'

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-2xl text-[var(--text-primary)]">
            Saved Addresses
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            Manage delivery addresses for future handmade orders.
          </p>
        </div>

        <motion.button
          type="button"
          whileTap={buttonTap}
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] transition hover:bg-[var(--brand-terracotta)]"
        >
          <Plus size={14} />
          {showForm ? 'Cancel' : 'Add Address'}
        </motion.button>
      </div>

      {showForm && (
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="shadow-warm space-y-4 rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Label (e.g. Home, Studio)"
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              className={inputClass}
            />
            <input
              placeholder="Recipient Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
              required
            />
          </div>
          <input
            placeholder="Mobile Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass}
          />
          <textarea
            rows={2}
            placeholder="House No., Street, Area"
            value={form.address_line}
            onChange={(e) => setForm({ ...form, address_line: e.target.value })}
            className={inputClass}
            required
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <input
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className={inputClass}
              required
            />
            <input
              placeholder="State"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className={inputClass}
              required
            />
            <input
              placeholder="PIN Code"
              value={form.postal_code}
              onChange={(e) => setForm({ ...form, postal_code: e.target.value })}
              className={inputClass}
              required
            />
          </div>
          <motion.button
            type="submit"
            whileTap={buttonTap}
            className="rounded-full bg-[var(--brand-terracotta)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFDF9] transition hover:bg-[var(--text-primary)]"
          >
            Save Address
          </motion.button>
        </motion.form>
      )}

      {addresses.length === 0 ? (
        <div className="shadow-warm flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-warm)] bg-[var(--bg-card)] px-6 py-14 text-center">
          <MapPin size={26} className="text-[var(--brand-sage)]" />
          <p className="mt-3 font-heading text-xl text-[var(--text-primary)]">
            No saved addresses yet
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Add your delivery address above or place an order to auto-seed it.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {addresses.map((addr) => (
            <motion.div
              key={addr.id}
              whileHover={cardHoverLift}
              className={`shadow-warm flex flex-col justify-between rounded-3xl border bg-[var(--bg-card)] p-6 ${
                addr.isDefault
                  ? 'border-[var(--brand-sage)]/55'
                  : 'border-[var(--border-warm)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-xl text-[var(--text-primary)]">
                    {addr.label || 'Address'}
                  </span>
                  {addr.isDefault && (
                    <span className="rounded-full bg-[var(--brand-sage)]/14 px-2.5 py-1 text-[10px] font-semibold text-[var(--brand-sage)]">
                      Default
                    </span>
                  )}
                </div>
                <div className="mt-3 space-y-1 text-xs leading-5 text-[var(--text-muted)]">
                  {addr.name && (
                    <p className="font-semibold text-[var(--text-primary)]">
                      {addr.name}
                    </p>
                  )}
                  <p>{addr.address_line}</p>
                  <p>
                    {[addr.city, addr.state, addr.postal_code]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                  {addr.phone && <p className="pt-1">{addr.phone}</p>}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-warm)] pt-3.5 text-xs">
                {!addr.isDefault ? (
                  <button
                    type="button"
                    onClick={() => onSetDefault(addr.id)}
                    className="font-semibold text-[var(--brand-sage)] hover:underline"
                  >
                    Set as default
                  </button>
                ) : (
                  <span className="text-[var(--text-muted)]">Primary spot</span>
                )}

                {!addr.fromOrder && (
                  <button
                    type="button"
                    onClick={() => onDeleteAddress(addr.id)}
                    className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--brand-terracotta)]"
                  >
                    <Trash2 size={13} />
                    Remove
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export function AccountCustomRequestTab({ user }) {
  const [form, setForm] = useState({
    itemType: 'Custom Tote / Bag',
    colors: '',
    details: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (form.details.trim().length < 10) {
      setError('Please describe your idea in at least 10 characters.')
      return
    }

    setLoading(true)
    try {
      const { error: submitError } = await supabase
        .from('contact_messages')
        .insert([
          {
            name:
              user?.user_metadata?.full_name ||
              user?.email?.split('@')[0] ||
              'Customer',
            email: user?.email || '',
            subject: `[Custom Request] ${form.itemType}`,
            message: `Preferred colours: ${form.colors.trim() || 'Open to suggestions'}\n\n${form.details.trim()}`,
          },
        ])

      if (submitError) throw submitError
      setSuccess(true)
      setForm({ itemType: 'Custom Tote / Bag', colors: '', details: '' })
    } catch (err) {
      setError(err.message || 'Could not submit request. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--brand-terracotta)]'

  return (
    <div className="shadow-warm rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 sm:p-8">
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand-ochre)]/16 text-[#9B6912]">
          <Sparkles size={22} strokeWidth={1.6} />
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--brand-terracotta)]">
            Made Just For You
          </p>
          <h3 className="mt-1 font-heading text-2xl text-[var(--text-primary)] sm:text-3xl">
            Request a Custom Crochet Piece
          </h3>
          <p className="mt-1.5 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
            Dreaming of a specific colour palette, size, or personalised gift?
            Tell us about it and our studio will reply with timeline &amp;
            pricing.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Piece Type
            <select
              value={form.itemType}
              onChange={(e) => setForm({ ...form, itemType: e.target.value })}
              className={inputClass}
            >
              <option value="Custom Tote / Bag">Custom Tote / Bag</option>
              <option value="Accessory / Charm">Accessory / Charm</option>
              <option value="Home Decor Set">Home Decor Set</option>
              <option value="Gift Hamper">Gift Hamper</option>
              <option value="Something Else">Something Else</option>
            </select>
          </label>

          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Preferred Colours
            <input
              type="text"
              value={form.colors}
              onChange={(e) => setForm({ ...form, colors: e.target.value })}
              placeholder="e.g. Cream, Terracotta, Sage"
              className={inputClass}
            />
          </label>
        </div>

        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Tell Us About Your Idea *
          <textarea
            rows={4}
            required
            minLength={10}
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
            placeholder="Share size, pattern inspiration, occasion, or deadline..."
            className={inputClass}
          />
        </label>

        {error && (
          <p className="rounded-xl bg-[var(--brand-rose)]/14 p-3.5 text-xs font-medium text-[#8D3E49]">
            {error}
          </p>
        )}

        {success && (
          <div className="flex items-center gap-2.5 rounded-xl bg-[var(--brand-sage)]/14 p-3.5 text-xs font-medium text-[var(--brand-sage)]">
            <CheckCircle2 size={16} />
            Your custom request has been sent to our studio! We&apos;ll email
            you soon.
          </div>
        )}

        <motion.button
          type="submit"
          disabled={loading}
          whileTap={buttonTap}
          className="inline-flex items-center gap-2.5 rounded-full bg-[var(--brand-terracotta)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFDF9] transition hover:bg-[var(--text-primary)] disabled:opacity-60"
        >
          {loading ? (
            <>
              <LoaderCircle size={15} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send size={14} />
              Send Custom Request
            </>
          )}
        </motion.button>
      </form>
    </div>
  )
}
