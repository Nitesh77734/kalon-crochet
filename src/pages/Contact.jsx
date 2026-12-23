import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  CheckCircle,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react'
import { supabase } from '../services/supabase'
import { useStoreSettings } from '../context/useStoreSettings'
import { Reveal } from '../components/common/Motion'

function Contact() {
  const { settings } = useStoreSettings()

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (form.name.trim().length < 2) {
      setError('Please enter your name.')
      return
    }

    if (form.message.trim().length < 10) {
      setError('Please write a message of at least 10 characters.')
      return
    }

    setLoading(true)

    try {
      const { error: submitError } = await supabase
        .from('contact_messages')
        .insert([
          {
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          },
        ])

      if (submitError) throw submitError

      setSuccess(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error('Contact form error:', err)
      setError('Your message could not be sent. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page-enter min-h-screen bg-alabaster">
      {/* Header */}
      <section className="linen-texture px-4 pb-12 pt-14 sm:px-6 md:pb-16 md:pt-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
            <Sparkles size={12} />
            We&apos;d Love to Hear From You
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-5xl font-normal leading-[1.04] text-espresso sm:text-6xl md:text-7xl">
            Let&apos;s Start a{' '}
            <span className="italic text-terracotta">Conversation.</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-8 text-taupe">
            Questions about an order, custom colour requests, or simply want to
            say hello? Drop us a warm note below.
          </p>
        </div>
      </section>

      {/* Split Card */}
      <section className="px-4 pb-20 sm:px-6 lg:px-10">
        <Reveal className="mx-auto grid max-w-7xl overflow-hidden rounded-sm border border-linen bg-ivory shadow-[0_24px_60px_-34px_rgba(31,26,23,0.3)] md:grid-cols-5">
          {/* Dark Studio Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-espresso p-8 text-ivory md:col-span-2 md:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full border border-ivory/10" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-ivory/10" />

            <div className="relative">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brass">
                Contact Information
              </p>
              <h2 className="mt-4 font-heading text-4xl leading-tight">
                We&apos;d love to connect.
              </h2>
              <p className="mt-4 text-sm leading-7 text-linen/75">
                Every message is read personally by our little team. We usually
                reply within 24 hours.
              </p>
            </div>

            <div className="relative mt-12 space-y-7">
              {settings.contact_email && (
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="flex items-start gap-4 transition hover:text-brass"
                >
                  <Mail size={19} strokeWidth={1.5} className="mt-0.5 text-brass" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-linen/50">
                      Email Us
                    </p>
                    <p className="mt-1 break-all text-sm">{settings.contact_email}</p>
                  </div>
                </a>
              )}

              {settings.contact_phone && (
                <a
                  href={`tel:${settings.contact_phone}`}
                  className="flex items-start gap-4 transition hover:text-brass"
                >
                  <Phone size={19} strokeWidth={1.5} className="mt-0.5 text-brass" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-linen/50">
                      Call Us
                    </p>
                    <p className="mt-1 text-sm">{settings.contact_phone}</p>
                  </div>
                </a>
              )}

              {settings.store_address && (
                <div className="flex items-start gap-4">
                  <MapPin size={19} strokeWidth={1.5} className="mt-0.5 text-brass" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-linen/50">
                      Find Us
                    </p>
                    <p className="mt-1 text-sm leading-6">{settings.store_address}</p>
                  </div>
                </div>
              )}
            </div>

            <p className="relative mt-14 border-t border-ivory/15 pt-5 font-heading text-xl italic text-linen/75">
              Made with patience. Shared with love.
            </p>
          </div>

          {/* Form */}
          <div className="p-7 sm:p-10 md:col-span-3 md:p-14">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-terracotta">
              Send a Note
            </p>
            <h2 className="mt-3 font-heading text-4xl text-espresso">
              Get in Touch.
            </h2>

            <form onSubmit={handleSubmit} className="mt-9 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Enter your name"
                    className="mt-2 w-full border-b border-linen bg-transparent py-3 text-sm text-espresso outline-none transition placeholder:text-taupe/55 focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    maxLength={255}
                    placeholder="your@email.com"
                    className="mt-2 w-full border-b border-linen bg-transparent py-3 text-sm text-espresso outline-none transition placeholder:text-taupe/55 focus:border-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  minLength={2}
                  maxLength={150}
                  placeholder="What is this regarding?"
                  className="mt-2 w-full border-b border-linen bg-transparent py-3 text-sm text-espresso outline-none transition placeholder:text-taupe/55 focus:border-terracotta"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-taupe">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="mt-2 w-full resize-none border-b border-linen bg-transparent py-3 text-sm leading-7 text-espresso outline-none transition placeholder:text-taupe/55 focus:border-terracotta"
                />
              </div>

              {error && (
                <p role="alert" className="rounded-lg bg-red-50 p-4 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              {success && (
                <div role="status" className="flex items-center gap-2.5 rounded-lg bg-sage/12 p-4 text-xs font-medium text-sage">
                  <CheckCircle size={17} />
                  Your message has been sent successfully!
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-luxury inline-flex items-center gap-3 rounded-full bg-espresso px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta disabled:opacity-60"
              >
                {loading ? (
                  <>
                    Sending...
                    <LoaderCircle size={16} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={15} />
                  </>
                )}
              </button>
            </form>
          </div>
        </Reveal>
      </section>

      <section className="px-5 pb-20 text-center">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 border-b border-terracotta pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-espresso hover:text-terracotta"
        >
          Explore Our Collection
          <ArrowUpRight size={15} />
        </Link>
      </section>
    </main>
  )
}

export default Contact
