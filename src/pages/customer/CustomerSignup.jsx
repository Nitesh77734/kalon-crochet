import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { useAuth } from '../../context/useAuth'

function CustomerSignup() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, loading: authLoading, signUp } = useAuth()

  const redirectTo = location.state?.from || '/account'

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  if (!authLoading && user && !loading) {
    return <Navigate to={redirectTo} replace />
  }

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.name.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setLoading(true)
      const data = await signUp(
        form.name.trim(),
        form.email.trim(),
        form.password
      )

      if (data.session) {
        navigate(redirectTo, { replace: true })
      } else {
        setSuccess(
          'Account created! Please check your email and verify your account before logging in.'
        )
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page-enter linen-texture flex min-h-[82vh] items-center justify-center bg-alabaster px-4 py-12 sm:px-6">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-linen bg-ivory shadow-[0_28px_60px_-34px_rgba(31,26,23,0.3)] md:grid-cols-2">
        {/* Left Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-espresso p-12 text-ivory md:flex">
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-ivory/10" />

          <div className="relative">
            <p className="font-heading text-3xl tracking-[0.16em]">KALON</p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.42em] text-brass">
              CROCHET
            </p>
          </div>

          <div className="relative">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brass">
              Made With Love
            </p>
            <h2 className="mt-4 font-heading text-5xl font-normal leading-[1.06]">
              A little piece of{' '}
              <span className="italic text-terracotta">handmade</span> joy.
            </h2>
            <p className="mt-5 text-sm leading-7 text-linen/80">
              Create your account to save items to your bag, checkout faster,
              and track every order in one place.
            </p>
          </div>

          <p className="relative text-[10px] uppercase tracking-[0.24em] text-linen/55">
            Handmade · Heartfelt · Timeless
          </p>
        </div>

        {/* Form */}
        <div className="px-6 py-10 sm:px-12 md:py-12">
          <Link
            to="/"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-taupe transition hover:text-terracotta"
          >
            ← Back to Store
          </Link>

          <div className="mb-7 mt-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-terracotta">
              Join Our Community
            </p>
            <h1 className="mt-2 font-heading text-4xl text-espresso">
              Create Account
            </h1>
            <p className="mt-2 text-sm text-taupe">
              Sign up to start shopping Kalon Crochet.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className="w-full rounded-xl border border-linen bg-alabaster px-4 py-3 text-sm text-espresso outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-linen bg-alabaster px-4 py-3 text-sm text-espresso outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 8 characters"
                  minLength={8}
                  autoComplete="new-password"
                  required
                  className="w-full rounded-xl border border-linen bg-alabaster px-4 py-3 pr-12 text-sm text-espresso outline-none focus:border-espresso"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-taupe"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
                Confirm Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
                className="w-full rounded-xl border border-linen bg-alabaster px-4 py-3 text-sm text-espresso outline-none focus:border-espresso"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            {success && (
              <p role="status" className="rounded-xl bg-sage/12 p-3 text-xs font-medium text-sage">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-luxury mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-taupe">
            Already have an account?{' '}
            <Link
              to="/login"
              state={location.state}
              className="font-semibold text-terracotta hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}

export default CustomerSignup
