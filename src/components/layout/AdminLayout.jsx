import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  ChartNoAxesCombined,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Package,
  Settings,
  ShoppingBag,
  Sparkles,
  Store,
  Users,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/useAuth'

const navigation = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Products', path: '/admin/products', icon: Package },
  { label: 'Orders', path: '/admin/orders', icon: ShoppingBag },
  { label: 'Customers', path: '/admin/customers', icon: Users },
  { label: 'Messages', path: '/admin/messages', icon: MessageCircle },
  { label: 'Analytics', path: '/admin/analytics', icon: ChartNoAxesCombined },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
]

function AdminLayout() {
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    if (loggingOut) return
    setLoggingOut(true)

    try {
      await signOut()
      navigate('/admin/login', { replace: true })
    } catch (err) {
      alert(err.message || 'Unable to sign out.')
      setLoggingOut(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-espresso">
      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between bg-espresso px-5 py-4 text-ivory lg:hidden">
        <h1 className="font-heading text-2xl">
          Kalon <span className="italic text-brass">Crochet</span>
        </h1>

        <button
          type="button"
          onClick={() => setSidebarOpen((o) => !o)}
          className="rounded-lg p-2 hover:bg-ivory/10"
          aria-label="Toggle admin sidebar"
        >
          {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[1px] lg:hidden"
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-espresso text-ivory transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="border-b border-ivory/10 px-7 py-7">
          <h1 className="font-heading text-3xl leading-none">
            Kalon <span className="italic text-brass">Crochet</span>
          </h1>
          <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-linen/60">
            Store Administration
          </p>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-linen/45">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition ${
                      isActive
                        ? 'bg-brass font-semibold text-espresso shadow-sm'
                        : 'text-linen/80 hover:bg-ivory/10 hover:text-ivory'
                    }`
                  }
                >
                  <Icon size={17} />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="mb-4 rounded-2xl border border-ivory/10 bg-ivory/5 p-4">
            <div className="flex items-center gap-2 text-brass">
              <Sparkles size={15} />
              <span className="text-xs font-medium">Kalon Atelier</span>
            </div>
            <p className="mt-1.5 text-xs leading-5 text-linen/60">
              Manage your handmade store from one calm workspace.
            </p>
          </div>

          <Link
            to="/"
            className="mb-1.5 flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-linen/80 transition hover:bg-ivory/10 hover:text-ivory"
          >
            <Store size={17} />
            View Storefront
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-linen/80 transition hover:bg-red-400/15 hover:text-red-300 disabled:opacity-50"
          >
            <LogOut size={17} />
            {loggingOut ? 'Signing out...' : 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:ml-64">
        <header className="hidden items-center justify-between border-b border-linen/80 bg-ivory/90 px-8 py-4 backdrop-blur-sm lg:flex xl:px-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-taupe">
              Kalon Crochet / Workspace
            </p>
            <h2 className="mt-0.5 text-base font-semibold text-espresso">
              Admin Panel
            </h2>
          </div>

          <span className="rounded-full border border-linen bg-alabaster px-4 py-1.5 text-[11px] font-medium text-cocoa">
            Store Administrator
          </span>
        </header>

        <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 lg:px-10 lg:py-9">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout
