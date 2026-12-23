
import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../../services/supabase'
import {
  Search,
  Users,
  ShoppingBag,
  IndianRupee,
  MapPin,
  Mail,
  Phone,
  CalendarDays,
  RefreshCw,
} from 'lucide-react'

function formatDate(date) {
  if (!date) return '—'

  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount || 0))
}

function AdminCustomers() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  async function fetchCustomers() {
    setLoading(true)
    setError('')

    const { data, error } = await supabase
      .from('orders')
      .select(`
        id,
        customer_name,
        email,
        phone,
        address_line,
        city,
        state,
        postal_code,
        country,
        total,
        created_at,
        status
      `)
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
      .select(`
        id,
        customer_name,
        email,
        phone,
        address_line,
        city,
        state,
        postal_code,
        country,
        total,
        created_at,
        status
      `)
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

  const customers = useMemo(() => {
    const customerMap = new Map()

    orders.forEach((order) => {
      const email = order.email?.trim().toLowerCase()
      const phone = order.phone?.replace(/\D/g, '')
      const key = email || phone || order.id

      if (!customerMap.has(key)) {
        customerMap.set(key, {
          id: key,
          name: order.customer_name || 'Unknown Customer',
          email: order.email || '—',
          phone: order.phone || '—',
          address: order.address_line || '',
          city: order.city || '',
          state: order.state || '',
          postalCode: order.postal_code || '',
          country: order.country || 'India',
          totalOrders: 0,
          totalValue: 0,
          lastOrder: order.created_at,
        })
      }

      const customer = customerMap.get(key)

      customer.totalOrders += 1
      customer.totalValue += Number(order.total || 0)

      if (
        order.created_at &&
        (!customer.lastOrder ||
          new Date(order.created_at) > new Date(customer.lastOrder))
      ) {
        customer.lastOrder = order.created_at
      }
    })

    return Array.from(customerMap.values())
  }, [orders])

  const filteredCustomers = customers.filter((customer) => {
    const query = search.toLowerCase()

    return (
      customer.name.toLowerCase().includes(query) ||
      customer.email.toLowerCase().includes(query) ||
      customer.phone.toLowerCase().includes(query) ||
      customer.city.toLowerCase().includes(query)
    )
  })

  const totalOrderValue = customers.reduce(
    (sum, customer) => sum + customer.totalValue,
    0
  )

  return (
    <div className="min-h-screen bg-oat p-5 md:p-8 lg:p-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A18B76]">
              Store Management
            </p>
            <h1 className="font-heading text-3xl text-espresso md:text-4xl">
              Customers
            </h1>
            <p className="mt-2 text-sm text-[#8A8179]">
              Manage and understand your customer records.
            </p>
          </div>

          <button
            onClick={fetchCustomers}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-full border border-linen bg-white px-5 py-3 text-sm font-medium text-[#51463D] transition hover:bg-oat disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm text-[#81766C]">Total Customers</span>
              <div className="rounded-xl bg-oat p-3 text-[#806C59]">
                <Users size={19} />
              </div>
            </div>
            <h2 className="text-3xl font-semibold text-espresso">
              {customers.length}
            </h2>
            <p className="mt-2 text-xs text-[#A49A90]">
              Unique customers from orders
            </p>
          </div>

          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm text-[#81766C]">Total Orders</span>
              <div className="rounded-xl bg-[#EAF0E8] p-3 text-[#71846C]">
                <ShoppingBag size={19} />
              </div>
            </div>
            <h2 className="text-3xl font-semibold text-espresso">
              {orders.length}
            </h2>
            <p className="mt-2 text-xs text-[#A49A90]">
              Orders received by the store
            </p>
          </div>

          <div className="rounded-2xl border border-[#EAE2D8] bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm text-[#81766C]">Order Value</span>
              <div className="rounded-xl bg-[#F7EDE7] p-3 text-[#B8795C]">
                <IndianRupee size={19} />
              </div>
            </div>
            <h2 className="text-3xl font-semibold text-espresso">
              {formatPrice(totalOrderValue)}
            </h2>
            <p className="mt-2 text-xs text-[#A49A90]">
              Combined value of recorded orders
            </p>
          </div>

        </div>

        {/* Customer List */}
        <div className="overflow-hidden rounded-2xl border border-[#EAE2D8] bg-white">

          <div className="flex flex-col justify-between gap-4 border-b border-[#EEE8E0] p-5 md:flex-row md:items-center">
            <div>
              <h2 className="font-heading text-xl text-espresso">
                Customer Directory
              </h2>
              <p className="mt-1 text-xs text-[#9A9086]">
                {filteredCustomers.length} customers found
              </p>
            </div>

            <div className="relative w-full md:max-w-xs">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49A90]"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, phone..."
                className="w-full rounded-full border border-[#E8E0D6] bg-oat py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#A18B76]"
              />
            </div>
          </div>

          {error && (
            <div className="m-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              Could not load customers: {error}
            </div>
          )}

          {loading ? (
            <div className="p-16 text-center text-sm text-[#8A8179]">
              Loading customers...
            </div>
          ) : filteredCustomers.length === 0 ? (
            <div className="px-5 py-20 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-oat text-[#8B7865]">
                <Users size={27} />
              </div>
              <h3 className="font-heading text-xl text-espresso">
                {search ? 'No customers found' : 'No customers yet'}
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-[#968C82]">
                {search
                  ? 'Try searching with another name, email or phone number.'
                  : 'Customer records will automatically appear here when customers place orders.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#F0EBE5]">
              {filteredCustomers.map((customer) => (
                <div
                  key={customer.id}
                  className="grid gap-5 p-5 transition hover:bg-[#FDFBF8] md:grid-cols-[1.5fr_1fr_0.8fr] md:items-center"
                >
                  {/* Customer Details */}
                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-oat font-heading text-lg text-[#806C59]">
                        {customer.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#332D28]">
                          {customer.name}
                        </h3>
                        <p className="text-xs text-[#A0978E]">
                          Customer
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-[#81776E]">
                      <p className="flex items-center gap-2">
                        <Mail size={14} />
                        {customer.email}
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone size={14} />
                        {customer.phone}
                      </p>
                      <p className="flex items-start gap-2">
                        <MapPin size={14} className="mt-0.5 shrink-0" />
                        {[
                          customer.address,
                          customer.city,
                          customer.state,
                          customer.postalCode,
                          customer.country,
                        ]
                          .filter(Boolean)
                          .join(', ') || 'Address not available'}
                      </p>
                    </div>
                  </div>

                  {/* Order Information */}
                  <div className="grid grid-cols-2 gap-4 md:block md:space-y-4">
                    <div>
                      <p className="mb-1 text-xs text-[#A0978E]">
                        Total Orders
                      </p>
                      <p className="flex items-center gap-2 font-semibold text-[#40372F]">
                        <ShoppingBag size={15} className="text-[#A18B76]" />
                        {customer.totalOrders}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs text-[#A0978E]">
                        Combined Order Value
                      </p>
                      <p className="font-semibold text-[#40372F]">
                        {formatPrice(customer.totalValue)}
                      </p>
                    </div>
                  </div>

                  {/* Last Order */}
                  <div className="md:text-right">
                    <p className="mb-2 text-xs text-[#A0978E]">
                      Last Order
                    </p>
                    <p className="flex items-center gap-2 text-sm text-[#62574D] md:justify-end">
                      <CalendarDays size={15} className="text-[#A18B76]" />
                      {formatDate(customer.lastOrder)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        <p className="mt-5 text-xs text-[#A49A90]">
          Customer information is visible only inside the protected admin area.
        </p>

      </div>
    </div>
  )
}

export default AdminCustomers
