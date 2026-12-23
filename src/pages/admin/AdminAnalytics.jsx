
import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../../services/supabase'
import {
  TrendingUp,
  IndianRupee,
  ShoppingBag,
  Clock3,
  RefreshCw,
  BarChart3,
  CheckCircle2,
  Package,
} from 'lucide-react'

function currency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(value || 0))
}

function AdminAnalytics() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchAnalytics() {
    setLoading(true)
    setError('')

    const { data, error } = await supabase
      .from('orders')
      .select('id, total, subtotal, shipping_fee, status, payment_status, created_at')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
      setOrders([])
    } else {
      setOrders(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let active = true

    supabase
      .from('orders')
      .select('id, total, subtotal, shipping_fee, status, payment_status, created_at')
      .order('created_at', { ascending: false })
      .then(({ data, error: fetchError }) => {
        if (!active) return
        if (fetchError) {
          setError(fetchError.message)
          setOrders([])
        } else {
          setOrders(data || [])
          setError('')
        }
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const stats = useMemo(() => {
    const paidOrders = orders.filter(
      (order) => order.payment_status === 'paid'
    )

    const pendingOrders = orders.filter(
      (order) => order.status === 'pending'
    )

    const deliveredOrders = orders.filter(
      (order) => order.status === 'delivered'
    )

    const cancelledOrders = orders.filter(
      (order) => order.status === 'cancelled'
    )

    const paidRevenue = paidOrders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0
    )

    const totalOrderValue = orders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0
    )

    const averageOrderValue = orders.length
      ? totalOrderValue / orders.length
      : 0

    return {
      totalOrders: orders.length,
      paidOrders: paidOrders.length,
      pendingOrders: pendingOrders.length,
      deliveredOrders: deliveredOrders.length,
      cancelledOrders: cancelledOrders.length,
      paidRevenue,
      totalOrderValue,
      averageOrderValue,
    }
  }, [orders])

  const monthlyData = useMemo(() => {
    const months = []

    for (let i = 5; i >= 0; i--) {
      const date = new Date()
      date.setDate(1)
      date.setMonth(date.getMonth() - i)

      months.push({
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: date.toLocaleDateString('en-IN', { month: 'short' }),
        revenue: 0,
        orders: 0,
      })
    }

    orders.forEach((order) => {
      const date = new Date(order.created_at)
      const key = `${date.getFullYear()}-${date.getMonth()}`
      const month = months.find((item) => item.key === key)

      if (month) {
        month.orders += 1

        if (order.payment_status === 'paid') {
          month.revenue += Number(order.total || 0)
        }
      }
    })

    return months
  }, [orders])

  const maxRevenue = Math.max(
    ...monthlyData.map((month) => month.revenue),
    1
  )

  const statusItems = [
    { label: 'Pending', value: stats.pendingOrders },
    {
      label: 'Delivered',
      value: stats.deliveredOrders,
    },
    {
      label: 'Cancelled',
      value: stats.cancelledOrders,
    },
    {
      label: 'Other statuses',
      value: Math.max(
        0,
        orders.length -
          stats.pendingOrders -
          stats.deliveredOrders -
          stats.cancelledOrders
      ),
    },
  ]

  const maxStatus = Math.max(
    ...statusItems.map((item) => item.value),
    1
  )

  return (
    <div className="min-h-screen bg-alabaster p-5 md:p-8 lg:p-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A18B76]">
              Business Insights
            </p>

            <h1 className="font-heading text-3xl text-espresso md:text-4xl">
              Analytics
            </h1>

            <p className="mt-2 text-sm text-[#8A8179]">
              Track your store performance and order activity.
            </p>
          </div>

          <button
            onClick={fetchAnalytics}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-full border border-linen bg-white px-5 py-3 text-sm font-medium text-[#51463D] transition hover:bg-oat disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh Data
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Could not load analytics: {error}
          </div>
        )}

        {/* Main Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-[#81766C]">Paid Revenue</p>
              <div className="rounded-xl bg-[#EAF0E8] p-3 text-[#71846C]">
                <IndianRupee size={19} />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-espresso">
              {currency(stats.paidRevenue)}
            </h2>
            <p className="mt-2 text-xs text-[#9A9086]">
              From orders marked as paid
            </p>
          </div>

          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-[#81766C]">Total Orders</p>
              <div className="rounded-xl bg-oat p-3 text-[#806C59]">
                <ShoppingBag size={19} />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-espresso">
              {stats.totalOrders}
            </h2>
            <p className="mt-2 text-xs text-[#9A9086]">
              All recorded orders
            </p>
          </div>

          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-[#81766C]">Average Order Value</p>
              <div className="rounded-xl bg-[#F7EDE7] p-3 text-[#B8795C]">
                <TrendingUp size={19} />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-espresso">
              {currency(stats.averageOrderValue)}
            </h2>
            <p className="mt-2 text-xs text-[#9A9086]">
              Average across all orders
            </p>
          </div>

          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-[#81766C]">Pending Orders</p>
              <div className="rounded-xl bg-[#FFF3DF] p-3 text-[#B18443]">
                <Clock3 size={19} />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-espresso">
              {stats.pendingOrders}
            </h2>
            <p className="mt-2 text-xs text-[#9A9086]">
              Waiting for processing
            </p>
          </div>

        </div>

        {/* Charts */}
        <div className="mb-8 grid gap-6 lg:grid-cols-3">

          {/* Revenue Chart */}
          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6 lg:col-span-2">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h2 className="font-heading text-xl text-espresso">
                  Revenue Overview
                </h2>
                <p className="mt-1 text-xs text-[#9A9086]">
                  Paid revenue for the last six months
                </p>
              </div>

              <div className="rounded-xl bg-[#EAF0E8] p-3 text-[#71846C]">
                <BarChart3 size={19} />
              </div>
            </div>

            <div className="flex h-56 items-end justify-between gap-3 border-b border-[#EEE8E0] pb-2">
              {monthlyData.map((month) => {
                const height =
                  month.revenue > 0
                    ? Math.max((month.revenue / maxRevenue) * 100, 5)
                    : 3

                return (
                  <div
                    key={month.key}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-[10px] text-[#93877C]">
                      {month.revenue > 0
                        ? currency(month.revenue)
                        : '₹0'}
                    </span>

                    <div className="flex h-full w-full items-end justify-center">
                      <div
                        style={{ height: `${height}%` }}
                        title={`${month.label}: ${currency(month.revenue)}`}
                        className="w-full max-w-12 rounded-t-lg bg-[#A8B39F] transition-all duration-500"
                      />
                    </div>

                    <span className="text-xs text-[#81766C]">
                      {month.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Order Status */}
          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <h2 className="font-heading text-xl text-espresso">
              Order Status
            </h2>
            <p className="mb-7 mt-1 text-xs text-[#9A9086]">
              Current order distribution
            </p>

            <div className="space-y-6">
              {statusItems.map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-[#766B61]">{item.label}</span>
                    <span className="font-semibold text-[#332D28]">
                      {item.value}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#F1ECE6]">
                    <div
                      style={{
                        width: `${(item.value / maxStatus) * 100}%`,
                      }}
                      className="h-full rounded-full bg-[#9BA88F] transition-all duration-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Additional Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">

          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <div className="mb-4 flex items-center gap-3">
              <CheckCircle2 className="text-[#819477]" size={20} />
              <h3 className="font-medium text-[#51463D]">
                Paid Orders
              </h3>
            </div>
            <p className="text-3xl font-semibold text-espresso">
              {stats.paidOrders}
            </p>
            <p className="mt-2 text-xs text-[#9A9086]">
              Orders with payment status marked paid
            </p>
          </div>

          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <div className="mb-4 flex items-center gap-3">
              <Package className="text-[#B8795C]" size={20} />
              <h3 className="font-medium text-[#51463D]">
                Delivered Orders
              </h3>
            </div>
            <p className="text-3xl font-semibold text-espresso">
              {stats.deliveredOrders}
            </p>
            <p className="mt-2 text-xs text-[#9A9086]">
              Orders marked as delivered
            </p>
          </div>

        </div>

        {/* Recent Orders */}
        <div className="overflow-hidden rounded-2xl border border-[#EAE2D8] bg-white">
          <div className="border-b border-[#EEE8E0] p-5">
            <h2 className="font-heading text-xl text-espresso">
              Recent Orders
            </h2>
            <p className="mt-1 text-xs text-[#9A9086]">
              Latest five recorded orders
            </p>
          </div>

          {loading ? (
            <div className="p-10 text-center text-sm text-[#8A8179]">
              Loading orders...
            </div>
          ) : orders.length === 0 ? (
            <div className="p-12 text-center">
              <ShoppingBag
                size={30}
                className="mx-auto mb-3 text-[#B4A797]"
              />
              <p className="font-medium text-[#51463D]">
                No order data available
              </p>
              <p className="mt-1 text-xs text-[#9A9086]">
                Analytics will update when customer orders are recorded.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-150 text-left">
                <thead className="bg-oat text-xs text-[#918579]">
                  <tr>
                    <th className="px-5 py-4 font-medium">Order ID</th>
                    <th className="px-5 py-4 font-medium">Date</th>
                    <th className="px-5 py-4 font-medium">Amount</th>
                    <th className="px-5 py-4 font-medium">Order Status</th>
                    <th className="px-5 py-4 font-medium">Payment</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0EBE5]">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id}>
                      <td className="px-5 py-4 text-xs font-medium text-[#51463D]">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#81766C]">
                        {new Date(order.created_at).toLocaleDateString('en-IN')}
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-[#332D28]">
                        {currency(order.total)}
                      </td>
                      <td className="px-5 py-4 text-xs capitalize text-[#81766C]">
                        {order.status}
                      </td>
                      <td className="px-5 py-4 text-xs capitalize text-[#81766C]">
                        {order.payment_status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="mt-5 text-xs text-[#A49A90]">
          Revenue includes only orders whose payment status is marked as paid.
          Other order values are shown separately from collected revenue.
        </p>

      </div>
    </div>
  )
}

export default AdminAnalytics
