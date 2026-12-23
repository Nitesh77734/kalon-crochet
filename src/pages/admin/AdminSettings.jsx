
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../services/supabase'
import { useAuth } from '../../context/useAuth'
import { useStoreSettings } from '../../context/useStoreSettings'
import {
  UserRound,
  ShieldCheck,
  LogOut,
  LayoutDashboard,
  Mail,
  ArrowRight,
  Store,
  Save,
  LoaderCircle,
  Truck,
  Megaphone,
  RefreshCw,
  CheckCircle,
  Image as ImageIcon,
} from 'lucide-react'

function AdminSettings() {
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const { refreshSettings } = useStoreSettings()

  const [email, setEmail] = useState('')

  const [settings, setSettings] = useState({
    store_name: '',
    tagline: '',
    contact_email: '',
    contact_phone: '',
    store_address: '',
    currency: 'INR',
    announcement: '',
    shipping_fee: 0,
    free_shipping_threshold: 0,

    // Homepage Images
    hero_image_url: '',
    story_image_url: '',

    // Gallery Images
    gallery_image_1_url: '',
    gallery_image_2_url: '',
    gallery_image_3_url: '',
    gallery_image_4_url: '',

    // About Page Images
    about_hero_image_url: '',
    about_story_image_url: '',

    // Journal Page Images
    journal_featured_image_url: '',
    journal_story_1_image_url: '',
    journal_story_2_image_url: '',
    journal_story_3_image_url: '',
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    async function loadSettings() {
      const { data: userData } = await supabase.auth.getUser()
      setEmail(userData.user?.email || 'Admin Account')

      const { data, error } = await supabase
        .from('store_settings')
        .select('*')
        .eq('id', 1)
        .single()

      if (error) {
        setError('Unable to load store settings: ' + error.message)
      } else if (data) {
        setSettings((prev) => ({
          ...prev,
          ...data,
          shipping_fee: data.shipping_fee ?? 0,
          free_shipping_threshold: data.free_shipping_threshold ?? 0,
        }))
      }

      setLoading(false)
    }

    loadSettings()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }))

    setSuccess('')
  }

  async function handleSave(e) {
    e.preventDefault()

    if (saving) return

    setSaving(true)
    setError('')
    setSuccess('')

    const updateData = {
      ...settings,
      shipping_fee: Number(settings.shipping_fee),
      free_shipping_threshold: Number(settings.free_shipping_threshold),
      updated_at: new Date().toISOString(),
    }

    const { error } = await supabase
      .from('store_settings')
      .update(updateData)
      .eq('id', 1)

    if (error) {
      setError(error.message)
    } else {
      setSuccess('Store settings updated successfully!')
      refreshSettings()
    }

    setSaving(false)
  }

  async function handleLogout() {
    if (loggingOut) return

    setLoggingOut(true)
    setError('')

    try {
      await signOut()
      navigate('/admin/login', { replace: true })
    } catch (err) {
      setError(err.message || 'Unable to logout.')
      setLoggingOut(false)
    }
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#EAE2D8] bg-[#FFFDF9] px-4 py-3 text-sm text-espresso outline-none transition focus:border-[#A18B76]'

  const labelClass =
    'text-xs font-semibold uppercase tracking-wider text-[#968575]'

  const imageFields = [
    { name: 'hero_image_url', label: 'Home Hero Image' },
    { name: 'story_image_url', label: 'Home Our Story Image' },
    { name: 'gallery_image_1_url', label: 'Gallery Image 1' },
    { name: 'gallery_image_2_url', label: 'Gallery Image 2' },
    { name: 'gallery_image_3_url', label: 'Gallery Image 3' },
    { name: 'gallery_image_4_url', label: 'Gallery Image 4' },
    { name: 'about_hero_image_url', label: 'About Hero Image' },
    { name: 'about_story_image_url', label: 'About Story Image' },

    // Journal Images
    { name: 'journal_featured_image_url', label: 'Journal Featured Story Image' },
    { name: 'journal_story_1_image_url', label: 'Journal Story Image 1' },
    { name: 'journal_story_2_image_url', label: 'Journal Story Image 2' },
    { name: 'journal_story_3_image_url', label: 'Journal Story Image 3' },
  ]

  return (
    <div className="min-h-screen bg-alabaster p-5 md:p-8 lg:p-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A18B76]">
            Store Management
          </p>
          <h1 className="font-heading text-3xl text-espresso md:text-4xl">
            Settings
          </h1>
          <p className="mt-2 text-sm text-[#8A8179]">
            Manage your store information and preferences.
          </p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle size={18} />
            {success}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#EAE2D8] bg-white p-12 text-sm text-taupe">
            <LoaderCircle className="animate-spin" size={20} />
            Loading store settings...
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-7">

            {/* Store Information */}
            <section className="overflow-hidden rounded-3xl border border-[#EAE2D8] bg-white">
              <div className="flex items-center gap-3 border-b border-[#EEE8E0] p-6 md:p-8">
                <div className="rounded-xl bg-oat p-3 text-[#806C59]">
                  <Store size={22} />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-espresso">
                    Store Information
                  </h2>
                  <p className="mt-1 text-xs text-[#968B80]">
                    Basic details displayed on your website.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 p-6 md:grid-cols-2 md:p-8">
                <label className={labelClass}>
                  Store Name
                  <input
                    required
                    name="store_name"
                    value={settings.store_name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Kalon Crochet"
                  />
                </label>

                <label className={labelClass}>
                  Currency
                  <select
                    name="currency"
                    value={settings.currency}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="INR">INR - Indian Rupee</option>
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                  </select>
                </label>

                <label className={`${labelClass} md:col-span-2`}>
                  Store Tagline
                  <input
                    name="tagline"
                    value={settings.tagline}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Handcrafted with Love..."
                  />
                </label>

                <label className={labelClass}>
                  Contact Email
                  <input
                    type="email"
                    name="contact_email"
                    value={settings.contact_email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="hello@example.com"
                  />
                </label>

                <label className={labelClass}>
                  Contact Phone
                  <input
                    name="contact_phone"
                    value={settings.contact_phone}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter contact number"
                  />
                </label>

                <label className={`${labelClass} md:col-span-2`}>
                  Store Address
                  <textarea
                    name="store_address"
                    value={settings.store_address}
                    onChange={handleChange}
                    rows={3}
                    className={inputClass}
                    placeholder="Enter store address"
                  />
                </label>
              </div>
            </section>

            {/* Announcement */}
            <section className="rounded-3xl border border-[#EAE2D8] bg-white p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-oat p-3 text-[#806C59]">
                  <Megaphone size={22} />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-espresso">
                    Announcement Bar
                  </h2>
                  <p className="mt-1 text-xs text-[#968B80]">
                    Update your store announcement.
                  </p>
                </div>
              </div>

              <label className={labelClass}>
                Announcement Message
                <textarea
                  name="announcement"
                  value={settings.announcement}
                  onChange={handleChange}
                  rows={3}
                  className={inputClass}
                  placeholder="Example: Free shipping on orders above ₹2999"
                />
              </label>
            </section>

            {/* Shipping */}
            <section className="rounded-3xl border border-[#EAE2D8] bg-white p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-oat p-3 text-[#806C59]">
                  <Truck size={22} />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-espresso">
                    Shipping Settings
                  </h2>
                  <p className="mt-1 text-xs text-[#968B80]">
                    Manage delivery charges and free shipping.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className={labelClass}>
                  Shipping Fee
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    name="shipping_fee"
                    value={settings.shipping_fee}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  Free Shipping Threshold
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    name="free_shipping_threshold"
                    value={settings.free_shipping_threshold}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </label>
              </div>
            </section>

            {/* Website Images */}
            <section className="rounded-3xl border border-[#EAE2D8] bg-white p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-oat p-3 text-[#806C59]">
                  <ImageIcon size={22} />
                </div>
                <div>
                  <h2 className="font-heading text-xl text-espresso">
                    Website Images
                  </h2>
                  <p className="mt-1 text-xs text-[#968B80]">
                    Manage your storefront images using image URLs.
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {imageFields.map((field) => (
                  <div key={field.name}>
                    <label className={labelClass}>
                      {field.label}
                      <input
                        type="url"
                        name={field.name}
                        value={settings[field.name] || ''}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="https://example.com/image.jpg"
                      />
                    </label>

                    {settings[field.name] && (
                      <div className="mt-3 overflow-hidden rounded-xl border border-[#EAE2D8] bg-alabaster">
                        <img
                          src={settings[field.name]}
                          alt={field.label}
                          className="h-40 w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-6 text-[#968B80]">
                Paste a publicly accessible image URL. These URLs are saved in
                Supabase and used by the connected storefront components.
              </p>
            </section>

            {/* Save Button */}
            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#51463D] disabled:opacity-60 md:w-auto"
            >
              {saving ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}
              {saving ? 'Saving Settings...' : 'Save Changes'}
            </button>

          </form>
        )}

        {/* Admin Account */}
        <section className="mt-10 overflow-hidden rounded-3xl border border-[#EAE2D8] bg-white">
          <div className="border-b border-[#EEE8E0] p-6 md:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-oat text-[#806C59]">
                <UserRound size={26} />
              </div>
              <div>
                <h2 className="font-heading text-xl text-espresso">
                  Administrator Account
                </h2>
                <p className="mt-1 text-sm text-[#968B80]">
                  Your store management account.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-6 md:p-8">
            <div>
              <p className={labelClass}>Email Address</p>
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#EAE2D8] bg-alabaster p-4">
                <Mail size={18} className="text-[#A18B76]" />
                <span className="break-all text-sm text-espresso">
                  {email || 'Loading...'}
                </span>
              </div>
            </div>

            <div>
              <p className={labelClass}>Account Status</p>
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#E5EBDD] bg-[#F4F7F1] p-4">
                <ShieldCheck size={19} className="text-[#71846C]" />
                <span className="text-sm font-medium text-[#71846C]">
                  Administrator Account
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard */}
        <button
          type="button"
          onClick={() => navigate('/admin')}
          className="mt-6 flex w-full items-center justify-between rounded-2xl border border-[#EAE2D8] bg-white p-5 text-left transition hover:bg-[#F7F2EB]"
        >
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-oat p-3 text-[#806C59]">
              <LayoutDashboard size={21} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-espresso">
                Back to Dashboard
              </h3>
              <p className="mt-1 text-xs text-[#968B80]">
                Return to your store overview.
              </p>
            </div>
          </div>
          <ArrowRight size={19} className="text-[#A18B76]" />
        </button>

        {/* Logout */}
        <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-[#EBDDD7] bg-[#FFFDFC] p-6 md:flex-row md:items-center md:p-8">
          <div>
            <h3 className="font-heading text-xl text-espresso">
              Account Actions
            </h3>
            <p className="mt-2 text-sm text-[#8A8179]">
              Sign out securely from your administrator account.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#51463D] disabled:opacity-60"
          >
            {loggingOut ? (
              <RefreshCw size={17} className="animate-spin" />
            ) : (
              <LogOut size={17} />
            )}
            {loggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-[#A49A90]">
          Kalon Crochet · Admin Panel
        </p>

      </div>
    </div>
  )
}

export default AdminSettings
