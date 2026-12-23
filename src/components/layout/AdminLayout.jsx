
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Boxes,
  ChartNoAxesCombined,
  Settings,
  Store,
  LogOut,
  Menu,
  X,
  Sparkles,
  MessageCircle,
} from 'lucide-react'
import { supabase } from '../../services/supabase'

const navigation = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Products', path: '/admin/products', icon: Package },
  { label: 'Orders', path: '/admin/orders', icon: ShoppingBag },
  { label: 'Customers', path: '/admin/customers', icon: Users },
  { label: 'Messages', path: '/admin/messages', icon: MessageCircle },
  { label: 'Inventory', path: '/admin/products', icon: Boxes },
  { label: 'Analytics', path: '/admin/analytics', icon: ChartNoAxesCombined },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
]

function AdminLayout() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    if (loggingOut) return

    setLoggingOut(true)

    const { error } = await supabase.auth.signOut()

    if (error) {
      alert(error.message)
      setLoggingOut(false)
      return
    }

    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-espresso">

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between bg-espresso px-5 py-4 text-white lg:hidden">
        <h1 className="font-heading text-xl">
          Kalon <span className="text-[#C6A98B]">Crochet</span>
        </h1>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-lg p-2 hover:bg-white/10"
        >
          {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-65 flex-col bg-espresso text-white transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="border-b border-white/10 px-7 py-7">
          <h1 className="font-heading text-2xl">
            Kalon <span className="text-[#C6A98B]">Crochet</span>
          </h1>

          <p className="mt-2 text-[10px] uppercase tracking-[3px] text-[#B9A99A]">
            Store Administration
          </p>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#93877D]">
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
                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                      isActive
                        ? 'bg-[#C6A98B] font-semibold text-espresso'
                        : 'text-[#D7CCC1] hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto p-5">
          <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-[#C6A98B]">
              <Sparkles size={16} />
              <span className="text-xs font-medium">Kalon Workspace</span>
            </div>

            <p className="mt-2 text-xs leading-5 text-[#B9A99A]">
              Manage your handmade store from one place.
            </p>
          </div>

          <a
            href="/"
            className="mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#D7CCC1] hover:bg-white/10"
          >
            <Store size={18} />
            View Storefront
          </a>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#D7CCC1] transition hover:bg-red-400/10 hover:text-red-300 disabled:opacity-50"
          >
            <LogOut size={18} />
            {loggingOut ? 'Signing out...' : 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Right Content */}
      <main className="min-h-screen lg:ml-65">

        {/* Desktop Topbar */}
        <header className="hidden items-center justify-between border-b border-[#EAE3D9] bg-[#FDFBF8] px-8 py-5 lg:flex xl:px-10">
          <div>
            <p className="text-xs text-[#93877D]">
              Kalon Crochet / Workspace
            </p>

            <h2 className="mt-1 text-lg font-medium">
              Admin Panel
            </h2>
          </div>

          <span className="rounded-full border border-[#EAE3D9] bg-white px-4 py-2 text-xs text-[#74695F]">
            Store Administrator
          </span>
        </header>

        <div className="mx-auto max-w-375 px-5 py-7 sm:px-8 lg:px-10 lg:py-10">
          <Outlet />
        </div>

      </main>
    </div>
  )
}

export default AdminLayout
