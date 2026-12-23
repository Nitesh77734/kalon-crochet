
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  LoaderCircle,
} from 'lucide-react'
import { supabase } from '../services/supabase'

function Contact() {
  const [settings, setSettings] = useState({
    contact_email: '',
    contact_phone: '',
    store_address: '',
  })

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadSettings() {
      const { data, error } = await supabase
        .from('store_settings')
        .select('contact_email, contact_phone, store_address')
        .eq('id', 1)
        .single()

      if (!error && data) {
        setSettings({
          contact_email: data.contact_email || '',
          contact_phone: data.contact_phone || '',
          store_address: data.store_address || '',
        })
      }
    }

    loadSettings()
  }, [])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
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

      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    } catch (err) {
      console.error('Contact form error:', err)
      setError('Your message could not be sent. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-alabaster">

      {/* Hero */}
      <section className="px-5 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
            We'd Love to Hear From You
          </p>

          <h1 className="mt-5 max-w-4xl font-heading text-5xl leading-tight text-espresso md:text-7xl">
            Let's Start a
            <br />
            <span className="italic text-terracotta">
              Conversation.
            </span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-taupe/30 pt-7 md:flex-row md:items-end">
            <p className="max-w-lg text-sm leading-8 text-taupe">
              Have a question about our handmade creations, an order or
              simply want to say hello? We are always happy to hear from you.
            </p>

            <span className="text-xs uppercase tracking-[0.2em] text-taupe">
              Your little note means a lot.
            </span>
          </div>
        </div>
      </section>

      {/* Contact Layout */}
      <section className="px-5 pb-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden bg-oat md:grid-cols-5">

          {/* Left Information */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-espresso p-8 text-alabaster md:col-span-2 md:p-12">

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

            <div className="relative">
              <p className="text-[10px] uppercase tracking-[0.3em] text-terracotta">
                Contact Information
              </p>

              <h2 className="mt-6 font-heading text-4xl leading-tight md:text-5xl">
                We'd love to connect with you.
              </h2>

              <p className="mt-5 text-sm leading-8 text-linen/70">
                Whether you need help or have an idea to share, drop us
                a message. Let's make something beautiful together.
              </p>
            </div>

            <div className="relative mt-16 space-y-9">

              {settings.contact_email && (
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="flex items-start gap-5 transition hover:text-terracotta"
                >
                  <Mail size={21} strokeWidth={1.5} />

                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-linen/50">
                      Email Us
                    </p>
                    <p className="mt-2 break-all text-sm">
                      {settings.contact_email}
                    </p>
                  </div>
                </a>
              )}

              {settings.contact_phone && (
                <a
                  href={`tel:${settings.contact_phone}`}
                  className="flex items-start gap-5 transition hover:text-terracotta"
                >
                  <Phone size={21} strokeWidth={1.5} />

                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-linen/50">
                      Call Us
                    </p>
                    <p className="mt-2 text-sm">
                      {settings.contact_phone}
                    </p>
                  </div>
                </a>
              )}

              {settings.store_address && (
                <div className="flex items-start gap-5">
                  <MapPin size={21} strokeWidth={1.5} />

                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-linen/50">
                      Find Us
                    </p>
                    <p className="mt-2 text-sm leading-7">
                      {settings.store_address}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <p className="relative mt-16 border-t border-white/15 pt-6 font-heading text-xl italic text-linen/70">
              Made with patience. Shared with love.
            </p>
          </div>

          {/* Right Contact Form */}
          <div className="p-7 md:col-span-3 md:p-14 lg:p-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-terracotta">
                Send Us a Message
              </p>

              <h2 className="mt-4 font-heading text-4xl text-espresso md:text-5xl">
                Get in Touch.
              </h2>

              <p className="mt-4 text-sm leading-7 text-taupe">
                Fill in the details below and we'll be happy to hear from you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-7">

              <div className="grid gap-7 md:grid-cols-2">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-taupe">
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
                    className="mt-3 w-full border-b border-taupe/40 bg-transparent py-3 text-sm text-espresso outline-none placeholder:text-taupe/60 focus:border-terracotta"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-taupe">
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
                    className="mt-3 w-full border-b border-taupe/40 bg-transparent py-3 text-sm text-espresso outline-none placeholder:text-taupe/60 focus:border-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-taupe">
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
                  className="mt-3 w-full border-b border-taupe/40 bg-transparent py-3 text-sm text-espresso outline-none placeholder:text-taupe/60 focus:border-terracotta"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-taupe">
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
                  className="mt-3 w-full resize-none border-b border-taupe/40 bg-transparent py-3 text-sm leading-7 text-espresso outline-none placeholder:text-taupe/60 focus:border-terracotta"
                />
              </div>

              {error && (
                <p role="alert" className="bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </p>
              )}

              {success && (
                <div role="status" className="flex items-center gap-3 bg-green-50 p-4 text-sm text-green-800">
                  <CheckCircle size={19} />
                  Your message has been sent successfully!
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-4 bg-espresso px-8 py-4 text-xs uppercase tracking-[0.15em] text-alabaster transition hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    Sending...
                    <LoaderCircle size={17} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="px-5 pb-24 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-terracotta">
          A Little Note
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-heading text-4xl leading-tight text-espresso md:text-5xl">
          Every Beautiful Thing Starts with a Conversation.
        </h2>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-3 border-b border-terracotta pb-2 text-xs uppercase tracking-widest text-espresso transition hover:text-terracotta"
        >
          Explore Our Collection
          <ArrowUpRight size={17} />
        </Link>
      </section>
    </main>
  )
}

export default Contact
