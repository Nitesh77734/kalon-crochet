
import { useEffect, useMemo, useState } from 'react'
import {
  MessageCircle,
  Mail,
  Search,
  RefreshCw,
  Clock,
  CheckCircle,
  Inbox,
  X,
  UserRound,
  CalendarDays,
  LoaderCircle,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react'

import { supabase } from '../../services/supabase'

function AdminMessages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [updating, setUpdating] = useState(false)

  const fetchMessages = async () => {
    setLoading(true)
    setError('')

    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
      setMessages([])
    } else {
      setMessages(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    let active = true

    supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error: fetchError }) => {
        if (!active) return
        if (fetchError) {
          setError(fetchError.message)
          setMessages([])
        } else {
          setMessages(data || [])
          setError('')
        }
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const stats = useMemo(() => ({
    total: messages.length,
    new: messages.filter((item) => item.status === 'new').length,
    read: messages.filter((item) => item.status === 'read').length,
    replied: messages.filter((item) => item.status === 'replied').length,
  }), [messages])

  const filteredMessages = useMemo(() => {
    const query = search.toLowerCase().trim()

    return messages.filter((message) => {
      const matchesFilter =
        activeFilter === 'all' || message.status === activeFilter

      const matchesSearch =
        !query ||
        message.name?.toLowerCase().includes(query) ||
        message.email?.toLowerCase().includes(query) ||
        message.subject?.toLowerCase().includes(query) ||
        message.message?.toLowerCase().includes(query)

      return matchesFilter && matchesSearch
    })
  }, [messages, search, activeFilter])

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const updateStatus = async (message, newStatus) => {
    if (!message || message.status === newStatus) return

    setUpdating(true)
    setError('')

    const { data, error } = await supabase
      .from('contact_messages')
      .update({ status: newStatus })
      .eq('id', message.id)
      .select()
      .single()

    if (error) {
      setError(error.message)
    } else {
      setMessages((previous) =>
        previous.map((item) =>
          item.id === message.id ? data : item
        )
      )

      setSelectedMessage(data)
    }

    setUpdating(false)
  }

  const statusStyle = (status) => {
    switch (status) {
      case 'new':
        return 'bg-[#FDF0E8] text-[#B66B42]'
      case 'read':
        return 'bg-[#EEF1E8] text-[#687A52]'
      case 'replied':
        return 'bg-[#EAF0F5] text-[#59758C]'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  const statCards = [
    {
      label: 'Total Messages',
      value: stats.total,
      icon: Inbox,
      color: 'bg-[#F3EEE7] text-[#8C7159]',
    },
    {
      label: 'New Messages',
      value: stats.new,
      icon: MessageCircle,
      color: 'bg-[#FDF0E8] text-[#B66B42]',
    },
    {
      label: 'Read Messages',
      value: stats.read,
      icon: Mail,
      color: 'bg-[#EEF1E8] text-[#687A52]',
    },
    {
      label: 'Replied',
      value: stats.replied,
      icon: CheckCircle,
      color: 'bg-[#EAF0F5] text-[#59758C]',
    },
  ]

  return (
    <div className="min-h-screen bg-[#F8F6F2] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto max-w-350">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-[#A58D75]">
              COMMUNICATION
            </p>

            <h1 className="text-2xl font-semibold tracking-tight text-[#382D25] md:text-3xl">
              Customer Messages
            </h1>

            <p className="mt-2 text-sm text-[#8B8178]">
              Manage and respond to customer enquiries.
            </p>
          </div>

          <button
            onClick={fetchMessages}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#EAE3D9] bg-white px-5 py-3 text-sm font-medium text-[#514337] transition hover:bg-[#F5F0E9] disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh Messages
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-[#EAE3D9] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#8B8178]">
                      {item.label}
                    </p>

                    <h2 className="mt-3 text-3xl font-semibold text-[#382D25]">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon size={21} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Messages Section */}
        <div className="overflow-hidden rounded-2xl border border-[#EAE3D9] bg-white">

          <div className="border-b border-[#EEE8DF] p-5 md:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

              <div>
                <h2 className="text-lg font-semibold text-[#382D25]">
                  Inbox
                </h2>

                <p className="mt-1 text-sm text-[#968A7F]">
                  {filteredMessages.length} messages found
                </p>
              </div>

              <div className="relative w-full lg:max-w-sm">
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A89B8E]"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search messages..."
                  className="w-full rounded-xl border border-[#EAE3D9] bg-[#FCFBF9] py-3 pl-11 pr-4 text-sm text-[#514337] outline-none transition placeholder:text-[#B5AAA0] focus:border-[#A58D75]"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: 'All Messages', value: 'all' },
                { label: 'New', value: 'new' },
                { label: 'Read', value: 'read' },
                { label: 'Replied', value: 'replied' },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    activeFilter === filter.value
                      ? 'bg-[#49382D] text-white'
                      : 'bg-[#F5F1EB] text-[#77695D] hover:bg-[#ECE5DA]'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Message List */}
          {loading ? (
            <div className="flex min-h-70 items-center justify-center gap-3 text-sm text-[#968A7F]">
              <LoaderCircle size={20} className="animate-spin" />
              Loading messages...
            </div>
          ) : filteredMessages.length === 0 ? (
            <div className="flex min-h-75 flex-col items-center justify-center px-5 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F1EB] text-[#9A8774]">
                <MessageCircle size={27} />
              </div>

              <h3 className="text-lg font-semibold text-[#49382D]">
                No messages found
              </h3>

              <p className="mt-2 max-w-sm text-sm text-[#968A7F]">
                Customer enquiries will appear here when someone submits the contact form.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#F0EBE4]">
              {filteredMessages.map((message) => (
                <button
                  key={message.id}
                  onClick={() => setSelectedMessage(message)}
                  className="group flex w-full flex-col gap-4 px-5 py-5 text-left transition hover:bg-[#FCFAF7] md:flex-row md:items-center md:justify-between md:px-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3EEE7] text-[#92785F]">
                      <UserRound size={20} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-[#49382D]">
                          {message.name}
                        </h3>

                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${statusStyle(message.status)}`}>
                          {message.status || 'new'}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#988B80]">
                        {message.email}
                      </p>

                      <p className="mt-3 truncate text-sm font-medium text-[#57483C]">
                        {message.subject}
                      </p>

                      <p className="mt-1 line-clamp-2 text-sm text-[#988B80]">
                        {message.message}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-4 md:flex-col md:items-end">
                    <span className="flex items-center gap-1.5 text-xs text-[#A1968C]">
                      <Clock size={13} />
                      {formatDate(message.created_at)}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9A8066] transition group-hover:text-[#49382D]">
                      View Details
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="mt-5 text-center text-xs text-[#A69B90]">
          Kalon Crochet · Customer Communication
        </p>
      </div>

      {/* Message Details Modal */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211A15]/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#EEE8DF] px-6 py-5">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A58D75]">
                  CUSTOMER ENQUIRY
                </p>

                <h2 className="mt-1 text-xl font-semibold text-[#382D25]">
                  Message Details
                </h2>
              </div>

              <button
                onClick={() => setSelectedMessage(null)}
                className="rounded-full bg-[#F5F1EB] p-2 text-[#77695D] transition hover:bg-[#EAE3D9]"
              >
                <X size={19} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-6">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${statusStyle(selectedMessage.status)}`}>
                  {selectedMessage.status || 'new'}
                </span>

                <span className="flex items-center gap-2 text-xs text-[#968A7F]">
                  <CalendarDays size={14} />
                  {formatDate(selectedMessage.created_at)}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <p className="mb-2 text-xs text-[#A09285]">
                    Customer Name
                  </p>

                  <div className="flex items-center gap-2 text-sm font-medium text-[#49382D]">
                    <UserRound size={16} />
                    {selectedMessage.name}
                  </div>
                </div>

                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <p className="mb-2 text-xs text-[#A09285]">
                    Email Address
                  </p>

                  <div className="flex min-w-0 items-center gap-2 text-sm font-medium text-[#49382D]">
                    <Mail size={16} className="shrink-0" />
                    <span className="break-all">
                      {selectedMessage.email}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium tracking-wide text-[#A09285]">
                  SUBJECT
                </p>

                <h3 className="text-base font-semibold text-[#49382D]">
                  {selectedMessage.subject}
                </h3>
              </div>

              <div>
                <p className="mb-3 text-xs font-medium tracking-wide text-[#A09285]">
                  MESSAGE
                </p>

                <div className="whitespace-pre-wrap rounded-xl border border-[#EEE8DF] bg-[#FCFBF9] p-5 text-sm leading-7 text-[#65584D]">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Status Update */}
              <div className="border-t border-[#EEE8DF] pt-5">
                <label className="mb-3 block text-sm font-semibold text-[#49382D]">
                  Update Message Status
                </label>

                <select
                  value={selectedMessage.status || 'new'}
                  onChange={(e) =>
                    updateStatus(selectedMessage, e.target.value)
                  }
                  disabled={updating}
                  className="w-full rounded-xl border border-[#EAE3D9] bg-[#FCFBF9] px-4 py-3 text-sm text-[#57483C] outline-none focus:border-[#A58D75] disabled:opacity-60"
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>

                {updating && (
                  <p className="mt-2 flex items-center gap-2 text-xs text-[#968A7F]">
                    <LoaderCircle size={14} className="animate-spin" />
                    Updating status...
                  </p>
                )}
              </div>

              {/* Reply */}
              <a
                href={`mailto:${encodeURIComponent(selectedMessage.email)}?subject=${encodeURIComponent(`Re: ${selectedMessage.subject}`)}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#49382D] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#604B3C]"
              >
                <Mail size={17} />
                Reply via Email
                <ArrowUpRight size={15} />
              </a>

            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminMessages
