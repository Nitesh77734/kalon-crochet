
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  X,
} from 'lucide-react'

import { useCart } from '../../context/CartContext'
import { supabase } from '../../services/supabase'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [storeName, setStoreName] = useState('KALON')
  const [announcement, setAnnouncement] = useState(
    'HANDCRAFTED WITH LOVE — MADE FOR YOU'
  )

  const { cartCount } = useCart()

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Our Story', href: '/about' },
    { name: 'Journal', href: '/journal' },
    { name: 'Contact', href: '/contact' },
  ]

  useEffect(() => {
    async function getStoreSettings() {
      const { data, error } = await supabase
        .from('store_settings')
        .select('store_name, announcement')
        .eq('id', 1)
        .single()

      if (!error && data) {
        setStoreName(data.store_name || 'KALON')
        setAnnouncement(
          data.announcement || 'HANDCRAFTED WITH LOVE — MADE FOR YOU'
        )
      }
    }

    getStoreSettings()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-espresso px-4 py-2 text-center text-[11px] font-medium tracking-wider text-ivory">
        {announcement}
      </div>

      <header className="sticky top-0 z-50 border-b border-linen bg-alabaster/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">

          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="flex shrink-0 flex-col">
            <span className="font-heading text-2xl font-semibold tracking-[0.12em] text-espresso md:text-3xl">
              {storeName.toUpperCase()}
            </span>

            <span className="mt-0.5 text-center text-[9px] font-medium tracking-[0.42em] text-taupe md:text-[10px]">
              CROCHET
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm font-medium text-taupe transition-colors duration-300 hover:text-terracotta md:text-base"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-4 text-espresso md:gap-5">

            <Link
              to="/login"
              aria-label="Customer Account"
              title="My Account"
              className="transition hover:text-terracotta"
            >
              <UserRound size={21} strokeWidth={1.6} />
            </Link>

            <button
              type="button"
              aria-label="Wishlist"
              className="hidden transition hover:text-terracotta sm:block"
            >
              <Heart size={21} strokeWidth={1.6} />
            </button>

            <Link
              to="/cart"
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative transition hover:text-terracotta"
            >
              <ShoppingBag size={22} strokeWidth={1.6} />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-terracotta px-1 text-[9px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu */}
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="ml-1 md:hidden"
            >
              {menuOpen ? (
                <X size={23} strokeWidth={1.7} />
              ) : (
                <Menu size={23} strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="border-t border-linen bg-ivory px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={closeMenu}
                  className="text-sm font-medium text-espresso transition hover:text-terracotta"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                to="/login"
                onClick={closeMenu}
                className="flex items-center gap-2 border-t border-linen pt-4 text-sm font-medium text-espresso transition hover:text-terracotta"
              >
                <UserRound size={18} />
                My Account / Login
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}

export default Navbar
