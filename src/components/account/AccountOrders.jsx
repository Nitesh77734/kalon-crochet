import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  Package,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react'
import {
  accordionVariants,
  buttonTap,
  staggerContainer,
  staggerItem,
} from '../../lib/motion'

function getStatusChipClass(status) {
  const s = (status || 'pending').toLowerCase()
  if (s === 'delivered') {
    return 'bg-[var(--brand-sage)]/14 text-[var(--brand-sage)] border-[var(--brand-sage)]/25'
  }
  if (s === 'shipped') {
    return 'bg-[var(--brand-sage)]/12 text-[var(--brand-sage)] border-[var(--brand-sage)]/20'
  }
  if (s === 'confirmed' || s === 'processing') {
    return 'bg-[var(--brand-ochre)]/16 text-[#8E5E0E] border-[var(--brand-ochre)]/30'
  }
  if (s === 'cancelled') {
    return 'bg-[var(--brand-rose)]/16 text-[#8D3E49] border-[var(--brand-rose)]/30'
  }
  return 'bg-[var(--brand-terracotta)]/14 text-[var(--brand-terracotta)] border-[var(--brand-terracotta)]/25'
}

function formatDate(date) {
  if (!date) return 'Date unavailable'
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function money(val) {
  return `₹${Number(val || 0).toLocaleString('en-IN')}`
}

function AccountOrders({ orders = [], onQuickReorder }) {
  const [expandedId, setExpandedId] = useState(null)

  if (orders.length === 0) {
    return (
      <div className="shadow-warm flex flex-col items-center justify-center rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-card)] px-6 py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--brand-terracotta)]">
          <ShoppingBag size={28} strokeWidth={1.4} />
        </div>
        <h3 className="font-heading text-2xl text-[var(--text-primary)]">
          No orders yet
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--text-muted)]">
          When you bring home a handmade Kalon piece, your full receipt and
          live order tracking will live here.
        </p>
        <motion.div whileTap={buttonTap} className="mt-6">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-terracotta)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFDF9] transition hover:bg-[var(--text-primary)]"
          >
            Shop New Drops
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
      className="space-y-4"
    >
      {orders.map((order) => {
        const items = Array.isArray(order.items) ? order.items : []
        const isExpanded = expandedId === order.id

        return (
          <motion.article
            key={order.id}
            variants={staggerItem}
            className="shadow-warm overflow-hidden rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-card)] transition-colors hover:border-[var(--brand-terracotta)]/45"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex -space-x-2">
                    {items.slice(0, 3).map((item, idx) => (
                      <div
                        key={item.id || idx}
                        className="h-14 w-12 overflow-hidden rounded-xl border-2 border-[var(--bg-card)] bg-[var(--bg-subtle)]"
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name || 'Item'}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-[var(--text-muted)]">
                            <Package size={15} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="font-heading text-xl font-medium text-[var(--text-primary)]">
                      Order #{order.id.slice(0, 8).toUpperCase()}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {formatDate(order.created_at)} · {items.length}{' '}
                      {items.length === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold capitalize ${getStatusChipClass(order.status)}`}
                  >
                    {order.status || 'Pending'}
                  </span>
                  <span className="tabular-nums font-heading text-xl font-semibold text-[var(--text-primary)]">
                    {money(order.total)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-warm)] pt-4">
                <motion.button
                  type="button"
                  whileTap={buttonTap}
                  onClick={() => setExpandedId(isExpanded ? null : order.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:text-[var(--brand-terracotta)]"
                >
                  <span>{isExpanded ? 'Hide Receipt' : 'View Receipt'}</span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${
                      isExpanded ? 'rotate-180 text-[var(--brand-terracotta)]' : ''
                    }`}
                  />
                </motion.button>

                <div className="flex items-center gap-2.5">
                  <motion.button
                    type="button"
                    whileTap={buttonTap}
                    onClick={() => onQuickReorder(order)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-subtle)]/70 px-3.5 py-2 text-[11px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--brand-terracotta)] hover:text-[var(--brand-terracotta)]"
                  >
                    <RotateCcw size={12} />
                    Reorder
                  </motion.button>

                  <Link
                    to={`/my-orders/${order.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-2 text-[11px] font-semibold text-[#FFFDF9] transition hover:bg-[var(--brand-terracotta)]"
                  >
                    Track
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Expandable Receipt Accordion */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  key="receipt"
                  variants={accordionVariants}
                  initial="collapsed"
                  animate="expanded"
                  exit="collapsed"
                  className="overflow-hidden border-t border-[var(--border-warm)] bg-[var(--bg-subtle)]/55"
                >
                  <div className="space-y-4 p-5 sm:p-6">
                    <div className="space-y-3">
                      {items.map((item, idx) => (
                        <div
                          key={item.id || idx}
                          className="flex items-center justify-between gap-3 text-sm"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-[var(--text-primary)]">
                              {item.name || 'Crochet Piece'}
                            </p>
                            <p className="text-xs text-[var(--text-muted)]">
                              Qty: {item.quantity || 1}
                              {item.color ? ` · ${item.color}` : ''}
                              {item.size ? ` · ${item.size}` : ''}
                            </p>
                          </div>
                          <span className="tabular-nums shrink-0 font-semibold text-[var(--text-primary)]">
                            {money(
                              Number(item.price || 0) * Number(item.quantity || 1)
                            )}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2 border-t border-[var(--border-warm)] pt-3 text-xs">
                      <div className="flex justify-between text-[var(--text-muted)]">
                        <span>Subtotal</span>
                        <span className="tabular-nums">{money(order.subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[var(--text-muted)]">
                        <span>Shipping</span>
                        <span className="tabular-nums">
                          {Number(order.shipping_fee || 0) === 0
                            ? 'FREE'
                            : money(order.shipping_fee)}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 text-sm font-semibold text-[var(--text-primary)]">
                        <span>Total Paid ({(order.payment_method || 'COD').toUpperCase()})</span>
                        <span className="tabular-nums">{money(order.total)}</span>
                      </div>
                    </div>

                    {order.address_line && (
                      <p className="border-t border-[var(--border-warm)] pt-3 text-xs text-[var(--text-muted)]">
                        <strong className="text-[var(--text-primary)]">Shipped to:</strong>{' '}
                        {order.address_line},{' '}
                        {[order.city, order.state, order.postal_code]
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        )
      })}
    </motion.div>
  )
}

export default AccountOrders
