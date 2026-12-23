import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  Menu,
  ShoppingBag,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react'

import { useAuth } from '../../context/useAuth'
import { useCart } from '../../context/useCart'
import { useStoreSettings } from '../../context/useStoreSettings'
import { useIsScrolled, useScrollProgressRef } from '../../hooks/useScrollEffects'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { user } = useAuth()
  const { cartCount } = useCart()
  const { settings } = useStoreSettings()
  const scrolled = useIsScrolled(28)
  const progressRef = useScrollProgressRef()

  const rawName = (settings.store_name || 'KALON').trim()
  const displayBrand = rawName.replace(/\s*crochet\s*$/i, '').trim() || 'KALON'
  const userInitial = (
    user?.user_metadata?.full_name ||
    user?.email ||
    ''
  )
    .trim()
    .charAt(0)
    .toUpperCase()

  const navLinks = [
    { name: 'Home', href: '/', end: true },
    { name: 'Shop', href: '/shop' },
    { name: 'Our Story', href: '/about' },
    { name: 'Journal', href: '/journal' },
    { name: 'Contact', href: '/contact' },
  ]

  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const accountHref = user ? '/account' : '/login'

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-espresso px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/90 sm:text-[11px]">
        <span className="inline-flex items-center justify-center gap-2">
          <Sparkles size={11} className="text-brass" />
          <span>{settings.announcement}</span>
          <Sparkles size={11} className="hidden text-brass sm:inline" />
        </span>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-linen/90 bg-alabaster/92 shadow-[0_10px_30px_-20px_rgba(31,26,23,0.28)] backdrop-blur-lg'
            : 'border-linen/60 bg-alabaster/95 backdrop-blur-md'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-10 ${
            scrolled ? 'py-3' : 'py-4'
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex shrink-0 flex-col leading-none"
          >
            <span className="font-heading text-2xl font-semibold tracking-[0.16em] text-espresso transition-colors group-hover:text-terracotta sm:text-[28px]">
              {displayBrand.toUpperCase()}
            </span>
            <span className="mt-1 text-center text-[8px] font-semibold uppercase tracking-[0.48em] text-taupe sm:text-[9px]">
              CROCHET
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                end={link.end}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-terracotta after:transition-all after:duration-300 ${
                    isActive
                      ? 'text-espresso after:w-full'
                      : 'text-taupe after:w-0 hover:text-espresso hover:after:w-full'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <Link
              to={accountHref}
              aria-label={user ? 'My Account' : 'Sign In'}
              title={user ? 'My Account' : 'Sign In'}
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-espresso transition hover:border-linen hover:bg-ivory hover:text-terracotta"
            >
              {user && userInitial ? (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-espresso text-[11px] font-semibold text-ivory transition group-hover:bg-terracotta">
                  {userInitial}
                </span>
              ) : (
                <UserRound size={19} strokeWidth={1.65} />
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping bag, ${cartCount} items`}
              className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-espresso transition hover:border-linen hover:bg-ivory hover:text-terracotta"
            >
              <ShoppingBag size={19} strokeWidth={1.65} />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="animate-badge-pop absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-bold text-ivory shadow-sm"
                >
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-linen bg-ivory text-espresso transition hover:border-espresso md:hidden"
            >
              <Menu size={19} strokeWidth={1.7} />
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress */}
        <div className="h-[2px] w-full overflow-hidden bg-transparent">
          <div
            ref={progressRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-gradient-to-r from-brass via-terracotta to-espresso transition-none"
          />
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-[999] transition-opacity duration-300 md:hidden ${
          menuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={closeMenu}
          aria-label="Close navigation menu"
          className="absolute inset-0 bg-espresso/55 backdrop-blur-sm"
        />

        <aside
          className={`absolute inset-y-0 right-0 flex w-[84%] max-w-sm flex-col bg-alabaster shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-linen px-6 py-5">
            <div className="flex flex-col leading-none">
              <span className="font-heading text-2xl font-semibold tracking-[0.14em] text-espresso">
                {displayBrand.toUpperCase()}
              </span>
              <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.42em] text-taupe">
                ATELIER
              </span>
            </div>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-linen bg-ivory text-espresso"
            >
              <X size={19} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-8">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
              Explore
            </p>

            <div className="flex flex-col divide-y divide-linen/70">
              {navLinks.map((link, index) => {
                const isActive = link.end
                  ? pathname === link.href
                  : pathname.startsWith(link.href)

                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={closeMenu}
                    style={{
                      transitionDelay: menuOpen ? `${index * 45}ms` : '0ms',
                    }}
                    className={`flex items-center justify-between py-4 font-heading text-3xl transition-all duration-500 ${
                      menuOpen
                        ? 'translate-x-0 opacity-100'
                        : 'translate-x-6 opacity-0'
                    } ${isActive ? 'italic text-terracotta' : 'text-espresso'}`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight size={18} className="text-brass" />
                  </Link>
                )
              })}
            </div>
          </nav>

          <div className="space-y-3 border-t border-linen bg-oat/55 p-6">
            <Link
              to={accountHref}
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-espresso px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition hover:bg-terracotta"
            >
              <UserRound size={16} />
              {user ? 'My Account' : 'Sign In / Create Account'}
            </Link>

            <Link
              to="/cart"
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2.5 rounded-full border border-espresso/20 bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-espresso"
            >
              <ShoppingBag size={15} />
              Shopping Bag ({cartCount})
            </Link>
          </div>
        </aside>
      </div>
    </>
  )
}

export default Navbar
