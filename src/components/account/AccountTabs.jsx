import { motion } from 'framer-motion'
import {
  Heart,
  LayoutGrid,
  MapPin,
  Package,
  Sparkles,
} from 'lucide-react'
import { springTabTransition } from '../../lib/motion'

const ACCOUNT_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'custom', label: 'Custom Requests', icon: Sparkles },
]

function AccountTabs({ activeTab, onChange, counts = {} }) {
  return (
    <div
      role="tablist"
      aria-label="Account sections"
      className="no-scrollbar shadow-warm flex items-center gap-1 overflow-x-auto rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-1.5"
    >
      {ACCOUNT_TABS.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        const count = counts[tab.id]

        return (
          <motion.button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            whileTap={{ scale: 0.97 }}
            className={`relative flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors sm:px-5 sm:text-[13px] ${
              isActive
                ? 'text-[#FFFDF9]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="account-tab-pill"
                transition={springTabTransition}
                className="absolute inset-0 rounded-xl bg-[var(--text-primary)] shadow-[0_6px_18px_-8px_rgba(35,27,23,0.45)]"
              />
            )}

            <span className="relative z-10 flex items-center gap-2">
              <Icon
                size={15}
                strokeWidth={isActive ? 2.1 : 1.7}
                className={isActive ? 'text-[var(--brand-ochre)]' : ''}
              />
              <span>{tab.label}</span>
              {typeof count === 'number' && count > 0 && (
                <span
                  className={`tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                    isActive
                      ? 'bg-[var(--brand-terracotta)] text-[#FFFDF9]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  {count}
                </span>
              )}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}

export default AccountTabs
