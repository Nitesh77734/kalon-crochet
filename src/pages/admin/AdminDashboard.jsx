
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Package,
  ShoppingBag,
  Boxes,
  PackageCheck,
  Plus,
  RefreshCw,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Users,
  ChartNoAxesCombined,
} from 'lucide-react'
import { supabase } from '../../services/supabase'

function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-[#EAE3D9] bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[#82786F]">{title}</p>
          <h3 className="mt-3 text-3xl font-semibold text-espresso">
            {value}
          </h3>
        </div>

        <div className="rounded-xl bg-[#F4EFE8] p-3 text-[#795D49]">
          <Icon size={21} />
        </div>
      </div>

      <p className="mt-4 text-xs text-[#93877D]">{subtitle}</p>
    </div>
  )
}

const managementCards = [
  {
    title: 'Products',
    description: 'Add, edit and manage your crochet products.',
    path: '/admin/products',
    icon: Package,
    color: 'bg-[#F1E8DD] text-[#795D49]',
  },
  {
    title: 'Orders',
    description: 'Manage customer orders and delivery progress.',
    path: '/admin/orders',
    icon: ShoppingBag,
    color: 'bg-[#E9EAF2] text-[#656B91]',
  },
  {
    title: 'Customers',
    description: 'View customer records and order history.',
    path: '/admin/customers',
    icon: Users,
    color: 'bg-[#E9EDE5] text-[#66765F]',
  },
  {
    title: 'Analytics',
    description: 'Understand sales and store performance.',
    path: '/admin/analytics',
    icon: ChartNoAxesCombined,
    color: 'bg-[#F0E9F3] text-[#84638F]',
  },
]

function AdminDashboard() {
  const [products, setProducts] = useState([])
  const [orderCount, setOrderCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  async function fetchDashboardData(isRefresh = false) {
    if (isRefresh) setRefreshing(true)
    else setLoading(true)

    const [productResult, orderResult] = await Promise.all([
      supabase
        .from('products')
        .select('id, name, category, price, stock, is_active, created_at')
        .order('created_at', { ascending: false }),

      supabase
        .from('orders')
        .select('id', { count: 'exact', head: true }),
    ])

    if (!productResult.error) {
      setProducts(productResult.data || [])
    } else {
      console.error(productResult.error.message)
    }

    if (!orderResult.error) {
      setOrderCount(orderResult.count || 0)
    } else {
      console.error(orderResult.error.message)
    }

    setLoading(false)
    setRefreshing(false)
  }

  useEffect(() => {
    let active = true

    Promise.all([
      supabase
        .from('products')
        .select('id, name, category, price, stock, is_active, created_at')
        .order('created_at', { ascending: false }),

      supabase
        .from('orders')
        .select('id', { count: 'exact', head: true }),
    ]).then(([productResult, orderResult]) => {
      if (!active) return

      if (!productResult.error) {
        setProducts(productResult.data || [])
      } else {
        console.error(productResult.error.message)
      }

      if (!orderResult.error) {
        setOrderCount(orderResult.count || 0)
      } else {
        console.error(orderResult.error.message)
      }

      setLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  const totalProducts = products.length
  const activeProducts = products.filter((p) => p.is_active).length

  const lowStockProducts = products.filter(
    (p) => p.is_active && Number(p.stock) <= 5
  )

  const inventoryUnits = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  )

  function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="space-y-8">

      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[3px] text-[#A1846D]">
            Store Overview
          </p>

          <h1 className="mt-3 font-heading text-3xl text-espresso sm:text-4xl">
            Welcome to your workspace.
          </h1>

          <p className="mt-2 text-sm text-[#82786F]">
            Here's what's happening with your store today.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => fetchDashboardData(true)}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-full border border-[#DDD3C7] bg-white px-5 py-3 text-sm hover:bg-[#F3EEE7] disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={refreshing ? 'animate-spin' : ''}
            />
            Refresh
          </button>

          <Link
            to="/admin/products"
            className="flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm text-white hover:bg-[#59473A]"
          >
            <Plus size={17} />
            Manage Products
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-xl text-espresso">
            Store Performance
          </h2>

          <span className="text-xs text-[#93877D]">
            Live database data
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Products"
            value={loading ? '...' : totalProducts}
            subtitle="Products in your catalogue"
            icon={Package}
          />

          <StatCard
            title="Active Products"
            value={loading ? '...' : activeProducts}
            subtitle="Visible on your storefront"
            icon={PackageCheck}
          />

          <StatCard
            title="Total Orders"
            value={loading ? '...' : orderCount}
            subtitle="Orders recorded in database"
            icon={ShoppingBag}
          />

          <StatCard
            title="Inventory Units"
            value={loading ? '...' : inventoryUnits}
            subtitle={`${lowStockProducts.length} active low-stock products`}
            icon={Boxes}
          />
        </div>
      </section>

      {/* Management */}
      <section>
        <h2 className="font-heading text-2xl text-espresso">
          Manage Your Store
        </h2>

        <p className="mt-1 text-sm text-[#82786F]">
          Everything you need to run Kalon Crochet.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {managementCards.map((item) => {
            const Icon = item.icon

            return (
              <Link
                key={item.title}
                to={item.path}
                className="group rounded-2xl border border-[#EAE3D9] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-[#A99A8D]"
                  />
                </div>

                <h3 className="mt-5 font-semibold text-espresso">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#82786F]">
                  {item.description}
                </p>

                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#795D49]">
                  Open section
                  <ArrowRight size={15} />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Recent Products and Inventory */}
      <section className="grid gap-6 xl:grid-cols-2">

        {/* Recent Products */}
        <div className="overflow-hidden rounded-2xl border border-[#EAE3D9] bg-white">
          <div className="flex items-center justify-between border-b border-[#EEE8E0] px-6 py-5">
            <div>
              <h2 className="font-heading text-xl text-espresso">
                Recent Products
              </h2>
              <p className="mt-1 text-xs text-[#93877D]">
                Latest products added to your store
              </p>
            </div>

            <Link
              to="/admin/products"
              className="text-xs font-medium text-[#795D49] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="divide-y divide-[#F0ECE6]">
            {loading ? (
              <p className="p-6 text-sm text-[#82786F]">
                Loading products...
              </p>
            ) : products.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <Package size={30} className="mx-auto text-[#B8AA9C]" />

                <p className="mt-3 text-sm font-medium">
                  No products yet
                </p>

                <p className="mt-1 text-xs text-[#93877D]">
                  Add your first crochet product to get started.
                </p>

                <Link
                  to="/admin/products"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2 text-xs text-white"
                >
                  <Plus size={14} />
                  Add Product
                </Link>
              </div>
            ) : (
              products.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 px-6 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {product.name}
                    </p>

                    <p className="mt-1 text-xs text-[#93877D]">
                      {product.category} · {formatDate(product.created_at)}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-sm font-medium">
                      ₹{Number(product.price).toLocaleString('en-IN')}
                    </p>

                    <span className={`text-[10px] ${
                      product.is_active
                        ? 'text-[#64805D]'
                        : 'text-[#A27A68]'
                    }`}>
                      {product.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Inventory Alerts */}
        <div className="overflow-hidden rounded-2xl border border-[#EAE3D9] bg-white">
          <div className="border-b border-[#EEE8E0] px-6 py-5">
            <h2 className="font-heading text-xl text-espresso">
              Inventory Alerts
            </h2>

            <p className="mt-1 text-xs text-[#93877D]">
              Products that may need restocking
            </p>
          </div>

          {loading ? (
            <p className="p-6 text-sm text-[#82786F]">
              Checking inventory...
            </p>
          ) : lowStockProducts.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <PackageCheck
                size={30}
                className="mx-auto text-[#829278]"
              />

              <p className="mt-3 text-sm font-medium">
                No low-stock alerts
              </p>

              <p className="mt-1 text-xs text-[#93877D]">
                No active products currently have 5 or fewer units.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#F0ECE6]">
              {lowStockProducts.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 px-6 py-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-lg bg-[#F8EEE7] p-2 text-[#B47B58]">
                      <AlertTriangle size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {product.name}
                      </p>

                      <p className="text-xs text-[#93877D]">
                        {product.category}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-sm font-semibold text-[#B47B58]">
                    {product.stock} left
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-[#EEE8E0] px-6 py-4">
            <Link
              to="/admin/products"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#795D49] hover:underline"
            >
              Update stock
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E5DDD2] py-6 text-xs text-[#93877D]">
        © {new Date().getFullYear()} Kalon Crochet. Admin Workspace.
      </footer>

    </div>
  )
}

export default AdminDashboard
