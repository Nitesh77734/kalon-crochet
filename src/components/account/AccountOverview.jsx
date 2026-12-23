import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Heart,
  MapPin,
  PackageCheck,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  XCircle,
} from 'lucide-react'
import {
  KALON_EASE,
  buttonTap,
  cardHoverLift,
  heartPopVariants,
  staggerContainer,
  staggerItem,
} from '../../lib/motion'
import { EditorialArtwork } from '../common/Motion'

const PROGRESS_STEPS = [
  { key: 'ordered', label: 'Ordered', icon: ClipboardList },
  { key: 'handcrafted', label: 'Handcrafted', icon: Sparkles },
  { key: 'packed', label: 'Packed', icon: PackageCheck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle2 },
]

function mapOrderToStep(status) {
  const s = (status || 'pending').toLowerCase()
  if (s === 'cancelled') return -1
  if (s === 'delivered') return 3
  if (s === 'shipped') return 2
  if (s === 'processing') return 1
  return 0 // pending / confirmed
}

function getStatusChip(status) {
  const s = (status || 'pending').toLowerCase()
  if (s === 'delivered') {
    return {
      label: 'Delivered',
      className: 'bg-[var(--brand-sage)]/14 text-[var(--brand-sage)]',
    }
  }
  if (s === 'shipped') {
    return {
      label: 'Packed & Shipped',
      className: 'bg-[var(--brand-sage)]/12 text-[var(--brand-sage)]',
    }
  }
  if (s === 'processing') {
    return {
      label: 'Being Handcrafted',
      className: 'bg-[var(--brand-ochre)]/18 text-[#966510]',
    }
  }
  if (s === 'confirmed') {
    return {
      label: 'Confirmed',
      className: 'bg-[var(--brand-ochre)]/18 text-[#966510]',
    }
  }
  if (s === 'cancelled') {
    return {
      label: 'Cancelled',
      className: 'bg-[var(--brand-rose)]/18 text-[#8D3E49]',
    }
  }
  return {
    label: 'Order Received',
    className: 'bg-[var(--brand-terracotta)]/14 text-[var(--brand-terracotta)]',
  }
}

function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function AccountOverview({
  orders = [],
  wishlistItems = [],
  defaultAddress = null,
  onToggleWishlist,
  onAddToCart,
  onQuickReorder,
  onSwitchTab,
}) {
  const latestOrder = orders[0] || null
  const activeStep = latestOrder ? mapOrderToStep(latestOrder.status) : 0
  const isCancelled = latestOrder?.status?.toLowerCase() === 'cancelled'
  const progressPercent = isCancelled
    ? 0
    : Math.max(0, (activeStep / (PROGRESS_STEPS.length - 1)) * 100)

  const latestItems = Array.isArray(latestOrder?.items) ? latestOrder.items : []
  const previewWishlist = wishlistItems.slice(0, 3)

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid gap-5 lg:grid-cols-12"
    >
      {/* 1. Live / Recent Order Bento Card (spans 8 cols) */}
      <motion.section
        variants={staggerItem}
        className="shadow-warm flex flex-col justify-between rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 sm:p-7 lg:col-span-8"
      >
        {latestOrder ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--brand-terracotta)]">
                  Latest Creation
                </p>
                <h2 className="mt-1.5 font-heading text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                  Order #{latestOrder.id.slice(0, 8).toUpperCase()}
                </h2>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Placed on {formatDate(latestOrder.created_at)} ·{' '}
                  <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                    ₹{Number(latestOrder.total || 0).toLocaleString('en-IN')}
                  </span>
                </p>
              </div>

              <span
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${getStatusChip(latestOrder.status).className}`}
              >
                {getStatusChip(latestOrder.status).label}
              </span>
            </div>

            {/* Animated Horizontal Step Progress Bar */}
            {isCancelled ? (
              <div className="my-7 flex items-center gap-3 rounded-2xl bg-[var(--brand-rose)]/12 px-4 py-3.5 text-sm text-[#8D3E49]">
                <XCircle size={18} className="shrink-0" />
                <span>This order was cancelled. Reach out if you need any help!</span>
              </div>
            ) : (
              <div className="my-8">
                <div className="relative mx-4 sm:mx-6">
                  {/* Track */}
                  <div className="h-1.5 w-full rounded-full bg-[var(--bg-subtle)]" />
                  {/* Animated Fill */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: progressPercent / 100 }}
                    transition={{ duration: 0.9, ease: KALON_EASE, delay: 0.15 }}
                    style={{ originX: 0 }}
                    className="absolute inset-y-0 left-0 h-1.5 w-full rounded-full bg-gradient-to-r from-[var(--brand-terracotta)] via-[var(--brand-ochre)] to-[var(--brand-sage)]"
                  />

                  {/* Nodes */}
                  <div className="relative -mt-[21px] flex items-center justify-between">
                    {PROGRESS_STEPS.map((step, index) => {
                      const StepIcon = step.icon
                      const completed = index <= activeStep
                      const isCurrent = index === activeStep

                      return (
                        <div
                          key={step.key}
                          className="flex flex-col items-center text-center"
                        >
                          <motion.div
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                              delay: 0.15 + index * 0.1,
                              duration: 0.35,
                              ease: KALON_EASE,
                            }}
                            className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors sm:h-10 sm:w-10 ${
                              completed
                                ? 'border-[var(--brand-sage)] bg-[var(--brand-sage)] text-[#FFFDF9]'
                                : 'border-[var(--border-warm)] bg-[var(--bg-card)] text-[var(--text-muted)]'
                            } ${isCurrent ? 'ring-4 ring-[var(--brand-sage)]/18' : ''}`}
                          >
                            <StepIcon size={16} strokeWidth={1.9} />
                          </motion.div>
                          <span
                            className={`mt-2.5 text-[10px] font-semibold tracking-wide sm:text-xs ${
                              completed
                                ? 'text-[var(--text-primary)]'
                                : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Item Preview & Action */}
            <div className="flex flex-col gap-4 border-t border-[var(--border-warm)] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {latestItems.slice(0, 3).map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className="h-12 w-10 overflow-hidden rounded-lg border-2 border-[var(--bg-card)] bg-[var(--bg-subtle)]"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name || 'Order item'}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-[var(--text-muted)]">
                          <ShoppingBag size={14} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                    {latestItems[0]?.name || 'Handmade Kalon Piece'}
                    {latestItems.length > 1 && ` +${latestItems.length - 1} more`}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {latestItems.length} item{latestItems.length === 1 ? '' : 's'} ·{' '}
                    <span className="capitalize">{latestOrder.payment_method || 'COD'}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <motion.div whileTap={buttonTap}>
                  <Link
                    to={`/my-orders/${latestOrder.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2.5 text-xs font-semibold text-[#FFFDF9] transition hover:bg-[var(--brand-terracotta)]"
                  >
                    Track Details
                    <ArrowRight size={13} />
                  </Link>
                </motion.div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--brand-terracotta)]">
              <ShoppingBag size={24} strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-2xl text-[var(--text-primary)]">
              Your first stitch awaits
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--text-muted)]">
              Once you place an order, you&apos;ll see live handcrafting and
              delivery milestones right here.
            </p>
            <motion.div whileTap={buttonTap} className="mt-6">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-terracotta)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFDF9] transition hover:bg-[var(--text-primary)]"
              >
                Explore New Drops
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        )}
      </motion.section>

      {/* 2. Default Address & Quick Reorder Card (spans 4 cols) */}
      <motion.section
        variants={staggerItem}
        className="shadow-warm flex flex-col justify-between gap-5 rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 lg:col-span-4"
      >
        <div>
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--brand-sage)]">
              Default Delivery
            </p>
            <button
              type="button"
              onClick={() => onSwitchTab('addresses')}
              className="text-xs font-semibold text-[var(--brand-terracotta)] hover:underline"
            >
              Manage
            </button>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-2xl bg-[var(--bg-subtle)]/75 p-4">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-card)] text-[var(--brand-sage)]">
              <MapPin size={17} />
            </div>
            {defaultAddress ? (
              <div className="min-w-0 text-xs leading-5 text-[var(--text-muted)]">
                <p className="font-semibold text-[var(--text-primary)]">
                  {defaultAddress.label || defaultAddress.name || 'Home'}
                </p>
                <p className="mt-1">{defaultAddress.address_line}</p>
                <p>
                  {[defaultAddress.city, defaultAddress.state, defaultAddress.postal_code]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              </div>
            ) : (
              <div className="text-xs leading-5 text-[var(--text-muted)]">
                <p className="font-semibold text-[var(--text-primary)]">
                  No address saved yet
                </p>
                <p className="mt-0.5">
                  Save your shipping spot for faster handmade checkout.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Reorder */}
        <div className="border-t border-[var(--border-warm)] pt-5">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
            <RotateCcw size={12} className="text-[var(--brand-terracotta)]" />
            Quick Reorder
          </div>

          {latestItems.length > 0 ? (
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="min-w-0 truncate text-xs font-medium text-[var(--text-primary)]">
                {latestItems[0]?.name}
              </p>
              <motion.button
                type="button"
                whileTap={buttonTap}
                onClick={() => onQuickReorder(latestOrder)}
                className="shrink-0 rounded-full border border-[var(--brand-terracotta)] px-3.5 py-2 text-[11px] font-semibold text-[var(--brand-terracotta)] transition hover:bg-[var(--brand-terracotta)] hover:text-[#FFFDF9]"
              >
                Reorder
              </motion.button>
            </div>
          ) : (
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Your favourites will appear here after your first order.
            </p>
          )}
        </div>
      </motion.section>

      {/* 3. Saved Wishlist Preview Cards (full width 12 cols) */}
      <motion.section
        variants={staggerItem}
        className="shadow-warm rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 sm:p-7 lg:col-span-12"
      >
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--brand-rose)]">
              <Heart size={11} className="fill-[var(--brand-rose)]" />
              Saved Favourites
            </p>
            <h2 className="mt-1 font-heading text-2xl font-medium text-[var(--text-primary)]">
              Your Wishlist Preview
            </h2>
          </div>

          {wishlistItems.length > 0 && (
            <button
              type="button"
              onClick={() => onSwitchTab('wishlist')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-terracotta)] hover:underline"
            >
              View all ({wishlistItems.length})
              <ArrowRight size={13} />
            </button>
          )}
        </div>

        {previewWishlist.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {previewWishlist.map((item) => (
              <motion.article
                key={item.id}
                whileHover={cardHoverLift}
                className="group overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-canvas)] transition-shadow hover:shadow-[0_14px_28px_-14px_rgba(35,27,23,0.14)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-subtle)]">
                  <Link to={`/product/${item.id}`} className="block h-full w-full">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <EditorialArtwork
                        variant={
                          item.category === 'accessories'
                            ? 'accessories'
                            : item.category === 'home-decor'
                              ? 'decor'
                              : 'bags'
                        }
                        label={item.name}
                        sublabel="Saved"
                      />
                    )}
                  </Link>

                  <motion.button
                    type="button"
                    variants={heartPopVariants}
                    initial="rest"
                    whileTap="pop"
                    onClick={() => onToggleWishlist(item)}
                    aria-label={`Remove ${item.name} from wishlist`}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9]/92 text-[var(--brand-rose)] shadow-sm backdrop-blur-sm transition hover:scale-105"
                  >
                    <Heart size={16} className="fill-[var(--brand-rose)]" />
                  </motion.button>
                </div>

                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <Link
                      to={`/product/${item.id}`}
                      className="block truncate font-heading text-lg text-[var(--text-primary)] hover:text-[var(--brand-terracotta)]"
                    >
                      {item.name}
                    </Link>
                    <p className="tabular-nums text-xs font-semibold text-[var(--text-muted)]">
                      ₹{Number(item.price || 0).toLocaleString('en-IN')}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={buttonTap}
                    onClick={() => onAddToCart(item)}
                    className="shrink-0 rounded-full bg-[var(--text-primary)] px-3.5 py-2 text-[11px] font-semibold text-[#FFFDF9] transition hover:bg-[var(--brand-terracotta)]"
                  >
                    Add
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-warm)] bg-[var(--bg-subtle)]/45 px-6 py-10 text-center">
            <Heart
              size={26}
              strokeWidth={1.5}
              className="text-[var(--brand-rose)]"
            />
            <p className="mt-3 font-heading text-xl text-[var(--text-primary)]">
              No saved pieces yet
            </p>
            <p className="mt-1 max-w-xs text-xs text-[var(--text-muted)]">
              Tap the heart icon on any crochet piece while browsing to keep it
              safe here.
            </p>
            <motion.div whileTap={buttonTap} className="mt-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-warm)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--brand-terracotta)] hover:text-[var(--brand-terracotta)]"
              >
                Browse Collection
                <ArrowRight size={13} />
              </Link>
            </motion.div>
          </div>
        )}
      </motion.section>
    </motion.div>
  )
}

export default AccountOverview
