import { ArrowUp, ArrowUpRight, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { useStoreSettings } from '../../context/useStoreSettings'

function Footer() {
  const { settings } = useStoreSettings()
  const { user } = useAuth()

  const instagramLink =
    'https://www.instagram.com/fromyarn2you?dmpr=MWdjeDRreTF6MmE1ZQ=='

  const rawName = (settings.store_name || 'Kalon').trim()
  const displayBrand = rawName.replace(/\s*crochet\s*$/i, '').trim() || 'Kalon'

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden bg-espresso text-alabaster">
      {/* Subtle Top Accent */}
      <div className="h-[3px] w-full bg-gradient-to-r from-espresso via-brass to-terracotta" />

      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-6 lg:px-10">
        {/* Giant Editorial Brand Callout */}
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/12 pb-12 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brass">
              Slow Made · Handcrafted
            </p>
            <h2 className="mt-3 font-heading text-5xl font-normal leading-none tracking-wide sm:text-6xl lg:text-7xl">
              {displayBrand}{' '}
              <span className="italic text-terracotta">Crochet.</span>
            </h2>
          </div>

          <Link
            to="/shop"
            className="btn-luxury inline-flex w-fit items-center gap-2.5 rounded-full bg-ivory px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-espresso hover:bg-terracotta hover:text-ivory"
          >
            Explore Collection
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Description */}
          <div>
            <p className="max-w-xs text-sm leading-7 text-linen/80">
              {settings.tagline}
            </p>

            <a
              href={instagramLink}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-brass transition hover:text-ivory"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 transition hover:border-terracotta hover:bg-terracotta">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                </svg>
              </span>
              Instagram
            </a>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-brass">
              Explore
            </h3>
            <div className="flex flex-col gap-3.5 text-sm text-linen/85">
              <Link to="/" className="w-fit transition hover:text-terracotta">Home</Link>
              <Link to="/shop" className="w-fit transition hover:text-terracotta">Shop All</Link>
              <Link to="/about" className="w-fit transition hover:text-terracotta">Our Story</Link>
              <Link to="/journal" className="w-fit transition hover:text-terracotta">Journal</Link>
              <Link to="/contact" className="w-fit transition hover:text-terracotta">Contact</Link>
            </div>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-brass">
              Customer Care
            </h3>
            <div className="flex flex-col gap-3.5 text-sm text-linen/85">
              <Link
                to={user ? '/account' : '/login'}
                className="w-fit transition hover:text-terracotta"
              >
                {user ? 'My Account' : 'Sign In'}
              </Link>
              <Link to="/my-orders" className="w-fit transition hover:text-terracotta">
                Track Order
              </Link>
              <Link to="/cart" className="w-fit transition hover:text-terracotta">
                Shopping Bag
              </Link>
              <Link to="/shop/bags-totes" className="w-fit transition hover:text-terracotta">
                Bags &amp; Totes
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-brass">
              Atelier Contact
            </h3>
            <div className="flex flex-col gap-3.5 text-sm leading-6 text-linen/85">
              {settings.contact_email && (
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="break-all transition hover:text-terracotta"
                >
                  {settings.contact_email}
                </a>
              )}
              {settings.contact_phone && (
                <a
                  href={`tel:${settings.contact_phone}`}
                  className="transition hover:text-terracotta"
                >
                  {settings.contact_phone}
                </a>
              )}
              {settings.store_address && <p>{settings.store_address}</p>}
              {!settings.contact_email &&
                !settings.contact_phone &&
                !settings.store_address && (
                  <p>
                    Every stitch tells a story. Reach us anytime via our
                    contact page.
                  </p>
                )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-ivory/12 pt-7 sm:flex-row">
          <p className="text-xs text-linen/65">
            © {new Date().getFullYear()} {settings.store_name}. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-linen/65">
            Crafted with
            <Heart size={12} className="fill-terracotta text-terracotta" />
            in small batches.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-ivory/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/80 transition hover:border-brass hover:text-brass"
          >
            Back to Top
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
