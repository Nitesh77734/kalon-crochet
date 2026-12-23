
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart } from 'lucide-react'
import { supabase } from '../../services/supabase'

function Footer() {
  const instagramLink =
    'https://www.instagram.com/fromyarn2you?dmpr=MWdjeDRreTF6MmE1ZQ=='

  const [settings, setSettings] = useState({
    store_name: 'Kalon Crochet',
    tagline:
      'Thoughtfully handmade crochet pieces, crafted with love to bring warmth and beauty into your everyday life.',
    contact_email: '',
    contact_phone: '',
    store_address: '',
  })

  useEffect(() => {
    async function getStoreSettings() {
      const { data, error } = await supabase
        .from('store_settings')
        .select(
          'store_name, tagline, contact_email, contact_phone, store_address'
        )
        .eq('id', 1)
        .single()

      if (!error && data) {
        setSettings((prev) => ({
          ...prev,
          ...data,
          store_name: data.store_name || prev.store_name,
          tagline: data.tagline || prev.tagline,
        }))
      }
    }

    getStoreSettings()
  }, [])

  return (
    <footer className="mt-20 bg-espresso text-alabaster">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="font-heading text-3xl tracking-wide">
              {settings.store_name}
              <span className="text-terracotta">.</span>
            </Link>

            <span className="mt-0.5 text-center text-[9px] font-medium tracking-[0.42em] text-oat md:text-[10px]">
              CROCHET
            </span>

            <p className="mt-5 max-w-xs text-sm leading-7 text-linen">
              {settings.tagline}
            </p>

            {/* Instagram */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href={instagramLink}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit our Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-taupe transition hover:border-terracotta hover:bg-terracotta"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="18"
                    cy="6"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

              <a
                href={instagramLink}
                target="_blank"
                rel="noreferrer"
                className="self-center text-sm text-linen transition hover:text-terracotta"
              >
                Kalon Crochet ↗
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest">
              Explore
            </h3>

            <div className="flex flex-col gap-4 text-sm text-linen">
              <Link to="/" className="transition hover:text-terracotta">
                Home
              </Link>
              <Link to="/shop" className="transition hover:text-terracotta">
                Shop All
              </Link>
              <Link to="/about" className="transition hover:text-terracotta">
                Our Story
              </Link>
              <Link to="/journal" className="transition hover:text-terracotta">
                Journal
              </Link>
            </div>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest">
              Customer Care
            </h3>

            <div className="flex flex-col gap-4 text-sm text-linen">
              <Link to="/account" className="transition hover:text-terracotta">
                My Account
              </Link>
              <Link to="/my-orders" className="transition hover:text-terracotta">
                Track Order
              </Link>
              <Link to="/cart" className="transition hover:text-terracotta">
                Shopping Bag
              </Link>
              <Link to="/login" className="transition hover:text-terracotta">
                Sign In
              </Link>
            </div>
          </div>

          {/* Contact & Brand Message */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-widest">
              Contact Us
            </h3>

            <div className="flex flex-col gap-4 text-sm leading-6 text-linen">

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

              {settings.store_address && (
                <p>{settings.store_address}</p>
              )}

              {!settings.contact_email &&
                !settings.contact_phone &&
                !settings.store_address && (
                  <p>
                    Every stitch tells a story. Handmade with love and care.
                  </p>
                )}
            </div>

            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 border-b border-terracotta pb-2 text-sm transition hover:text-terracotta"
            >
              Discover our collection
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-taupe">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row md:px-10">

          <p className="text-xs text-linen">
            © {new Date().getFullYear()} {settings.store_name}. All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-xs text-linen">
            Crafted with
            <Heart size={13} className="fill-terracotta text-terracotta" />
            and creativity.
          </p>

        </div>
      </div>

    </footer>
  )
}

export default Footer
