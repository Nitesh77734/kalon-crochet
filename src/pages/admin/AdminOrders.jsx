
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  RefreshCw,
  Search,
  ShoppingBag,
  Eye,
  X,
  Package,
  User,
  MapPin,
  CreditCard,
  CalendarDays,
} from 'lucide-react'
import { supabase } from '../../services/supabase'

const orderStatuses = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
]

const paymentStatuses = [
  'pending',
  'paid',
  'failed',
  'refunded',
]

function formatDate(date) {
  return new Date(date).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatPrice(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`
}

function StatusBadge({ status }) {
  const styles = {
    pending: 'bg-amber-50 text-amber-700',
    confirmed: 'bg-blue-50 text-blue-700',
    processing: 'bg-purple-50 text-purple-700',
    shipped: 'bg-indigo-50 text-indigo-700',
    delivered: 'bg-green-50 text-green-700',
    cancelled: 'bg-red-50 text-red-700',
    paid: 'bg-green-50 text-green-700',
    failed: 'bg-red-50 text-red-700',
    refunded: 'bg-orange-50 text-orange-700',
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${
        styles[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status || 'unknown'}
    </span>
  )
}

function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [search, setSearch] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [updatingId, setUpdatingId] = useState(null)
  const [error, setError] = useState('')

  const fetchOrders = async (refresh = false) => {
    if (refresh) setRefreshing(true)
    else setLoading(true)

    setError('')

    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setOrders(data || [])
    }

    setLoading(false)
    setRefreshing(false)
  }

  useEffect(() => {
    let active = true

    supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error: fetchError }) => {
        if (!active) return
        if (fetchError) {
          setError(fetchError.message)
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

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return orders

    return orders.filter((order) => {
      return (
        order.customer_name?.toLowerCase().includes(query) ||
        order.email?.toLowerCase().includes(query) ||
        order.phone?.toLowerCase().includes(query) ||
        order.id?.toLowerCase().includes(query)
      )
    })
  }, [orders, search])

  const updateOrderField = async (orderId, field, value) => {
    const allowedFields = ['status', 'payment_status']

    if (!allowedFields.includes(field)) return

    setUpdatingId(orderId)
    setError('')

    const { data, error } = await supabase
      .from('orders')
      .update({
        [field]: value,
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId)
      .select()
      .single()

    if (error) {
      setError(error.message)
    } else {
      setOrders((previous) =>
        previous.map((order) =>
          order.id === orderId ? data : order
        )
      )

      setSelectedOrder((previous) =>
        previous?.id === orderId ? data : previous
      )
    }

    setUpdatingId(null)
  }

  const stats = {
    total: orders.length,
    pending: orders.filter((order) => order.status === 'pending').length,
    processing: orders.filter((order) =>
      ['confirmed', 'processing', 'shipped'].includes(order.status)
    ).length,
    delivered: orders.filter((order) => order.status === 'delivered').length,
  }

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-espresso">

      {/* Header */}
      <header className="border-b border-[#EAE3D9] bg-white px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-362.5 items-center justify-between gap-4">
          <div>
            <Link
              to="/admin"
              className="mb-3 inline-flex items-center gap-2 text-xs text-[#82786F] hover:text-espresso"
            >
              <ArrowLeft size={14} />
              Back to Dashboard
            </Link>

            <h1 className="font-heading text-3xl">Orders</h1>
            <p className="mt-1 text-sm text-[#82786F]">
              Manage and track your customer orders.
            </p>
          </div>

          <button
            onClick={() => fetchOrders(true)}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-full border border-[#DDD3C7] bg-white px-4 py-2.5 text-sm hover:bg-[#F8F6F2] disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={refreshing ? 'animate-spin' : ''}
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-362.5 space-y-7 px-5 py-8 sm:px-8">

        {/* Stats */}
        <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {[
            { label: 'Total Orders', value: stats.total },
            { label: 'Pending Orders', value: stats.pending },
            { label: 'In Progress', value: stats.processing },
            { label: 'Delivered', value: stats.delivered },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#EAE3D9] bg-white p-5"
            >
              <p className="text-sm text-[#82786F]">{stat.label}</p>
              <h2 className="mt-3 text-3xl font-semibold">
                {loading ? '...' : stat.value}
              </h2>
            </div>
          ))}
        </section>

        {/* Orders table */}
        <section className="overflow-hidden rounded-2xl border border-[#EAE3D9] bg-white">

          <div className="flex flex-col justify-between gap-4 border-b border-[#EEE8E0] p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-xl">All Orders</h2>
              <p className="mt-1 text-xs text-[#93877D]">
                {filteredOrders.length} orders found
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#93877D]"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search order or customer..."
                className="w-full rounded-xl border border-[#EAE3D9] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#A1846D]"
              />
            </div>
          </div>

          {error && (
            <div className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {loading ? (
            <div className="p-12 text-center text-sm text-[#82786F]">
              Loading orders...
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <ShoppingBag
                size={36}
                className="mx-auto text-[#B8AA9C]"
              />
              <h3 className="mt-4 font-medium">
                {search ? 'No matching orders' : 'No orders yet'}
              </h3>
              <p className="mt-2 text-sm text-[#93877D]">
                {search
                  ? 'Try another customer name, email or order ID.'
                  : 'Customer orders will appear here after checkout is connected.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-212.5 text-left">
                <thead className="bg-[#FAF8F5] text-xs uppercase tracking-wider text-[#82786F]">
                  <tr>
                    <th className="px-5 py-4">Order ID</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Total</th>
                    <th className="px-5 py-4">Order Status</th>
                    <th className="px-5 py-4">Payment</th>
                    <th className="px-5 py-4">Details</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0ECE6]">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#FDFBF8]">
                      <td className="px-5 py-4 text-sm font-medium">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium">
                          {order.customer_name}
                        </p>
                        <p className="mt-1 text-xs text-[#93877D]">
                          {order.email}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-xs text-[#82786F]">
                        {formatDate(order.created_at)}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold">
                        {formatPrice(order.total)}
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={order.status}
                          disabled={updatingId === order.id}
                          onChange={(event) =>
                            updateOrderField(
                              order.id,
                              'status',
                              event.target.value
                            )
                          }
                          className="max-w-36.25 rounded-lg border border-[#EAE3D9] bg-white px-2 py-2 text-xs capitalize outline-none"
                        >
                          {orderStatuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={order.payment_status} />
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="rounded-lg bg-[#F1E8DD] p-2 text-[#795D49] hover:bg-[#E9DFD2]"
                          aria-label="View order details"
                        >
                          <Eye size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">

            <div className="sticky top-0 flex items-center justify-between border-b border-[#EEE8E0] bg-white p-5">
              <div>
                <p className="text-xs text-[#93877D]">Order details</p>
                <h2 className="mt-1 font-heading text-xl">
                  #{selectedOrder.id.slice(0, 8).toUpperCase()}
                </h2>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-full p-2 hover:bg-[#F4EFE8]"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-5">

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <div className="mb-2 flex items-center gap-2 text-[#795D49]">
                    <User size={16} />
                    <span className="text-xs font-semibold">Customer</span>
                  </div>
                  <p className="text-sm font-medium">
                    {selectedOrder.customer_name}
                  </p>
                  <p className="mt-1 break-all text-xs text-[#82786F]">
                    {selectedOrder.email}
                  </p>
                  <p className="mt-1 text-xs text-[#82786F]">
                    {selectedOrder.phone}
                  </p>
                </div>

                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <div className="mb-2 flex items-center gap-2 text-[#795D49]">
                    <MapPin size={16} />
                    <span className="text-xs font-semibold">Delivery Address</span>
                  </div>
                  <p className="text-xs leading-6 text-[#82786F]">
                    {selectedOrder.address_line}, {selectedOrder.city},
                    {' '}{selectedOrder.state}, {selectedOrder.postal_code},
                    {' '}{selectedOrder.country}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Package size={17} /> Ordered Items
                </h3>

                <div className="space-y-3">
                  {(Array.isArray(selectedOrder.items)
                    ? selectedOrder.items
                    : []
                  ).map((item, index) => (
                    <div
                      key={item.id || index}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#EEE8E0] p-4"
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {item.name || item.title || 'Product'}
                        </p>
                        <p className="mt-1 text-xs text-[#93877D]">
                          Quantity: {item.quantity || 1}
                        </p>
                      </div>
                      <p className="text-sm font-semibold">
                        {formatPrice(
                          Number(item.price || 0) *
                          Number(item.quantity || 1)
                        )}
                      </p>
                    </div>
                  ))}

                  {(!Array.isArray(selectedOrder.items) ||
                    selectedOrder.items.length === 0) && (
                    <p className="text-sm text-[#93877D]">
                      No item details available.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-[#FAF8F5] p-4">
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-[#82786F]">Subtotal</span>
                  <span>{formatPrice(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-[#82786F]">Shipping</span>
                  <span>{formatPrice(selectedOrder.shipping_fee)}</span>
                </div>
                <div className="mt-2 flex justify-between border-t border-[#EAE3D9] pt-3 font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(selectedOrder.total)}</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-medium">
                    Order Status
                  </label>
                  <select
                    value={selectedOrder.status}
                    disabled={updatingId === selectedOrder.id}
                    onChange={(event) =>
                      updateOrderField(
                        selectedOrder.id,
                        'status',
                        event.target.value
                      )
                    }
                    className="w-full rounded-xl border border-[#EAE3D9] bg-white p-3 text-sm capitalize outline-none"
                  >
                    {orderStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium">
                    Payment Status
                  </label>
                  <select
                    value={selectedOrder.payment_status}
                    disabled={updatingId === selectedOrder.id}
                    onChange={(event) =>
                      updateOrderField(
                        selectedOrder.id,
                        'payment_status',
                        event.target.value
                      )
                    }
                    className="w-full rounded-xl border border-[#EAE3D9] bg-white p-3 text-sm capitalize outline-none"
                  >
                    {paymentStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#93877D]">
                <CalendarDays size={14} />
                {formatDate(selectedOrder.created_at)}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#93877D]">
                <CreditCard size={14} />
                Payment method: {selectedOrder.payment_method}
              </div>

              {selectedOrder.notes && (
                <p className="rounded-xl bg-[#FAF8F5] p-4 text-sm text-[#82786F]">
                  Notes: {selectedOrder.notes}
                </p>
              )}

              {updatingId === selectedOrder.id && (
                <p className="text-xs text-[#795D49]">
                  Updating order...
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminOrders
