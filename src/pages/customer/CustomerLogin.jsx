import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { useAuth } from '../../context/useAuth'

function CustomerLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, loading: authLoading, signIn } = useAuth()

  const redirectTo = location.state?.from || '/account'

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // If already logged in, send straight to Account (prevents stuck login screen)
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

    try {
      setLoading(true)
      await signIn(form.email.trim(), form.password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page-enter linen-texture flex min-h-[82vh] items-center justify-center bg-alabaster px-4 py-12 sm:px-6">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-linen bg-ivory shadow-[0_28px_60px_-34px_rgba(31,26,23,0.3)] md:grid-cols-2">
        {/* Editorial Left Panel */}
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
              Welcome Back
            </p>
            <h2 className="mt-4 font-heading text-5xl font-normal leading-[1.06]">
              Handmade <span className="italic text-terracotta">treasures,</span>{' '}
              just for you.
            </h2>
            <p className="mt-5 text-sm leading-7 text-linen/80">
              Sign in to access your bag, place orders securely, and follow
              every stitch of your delivery journey.
            </p>
          </div>

          <p className="relative text-[10px] uppercase tracking-[0.24em] text-linen/55">
            Handmade · Heartfelt · Timeless
          </p>
        </div>

        {/* Form */}
        <div className="px-6 py-10 sm:px-12 md:py-14">
          <Link
            to="/"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-taupe transition hover:text-terracotta"
          >
            ← Back to Store
          </Link>

          <div className="mb-8 mt-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-terracotta">
              Your Account
            </p>
            <h1 className="mt-2 font-heading text-4xl text-espresso">
              Welcome Back
            </h1>
            <p className="mt-2 text-sm text-taupe">
              Enter your details to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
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
                className="w-full rounded-xl border border-linen bg-alabaster px-4 py-3.5 text-sm text-espresso outline-none transition focus:border-espresso"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-linen bg-alabaster px-4 py-3.5 pr-12 text-sm text-espresso outline-none transition focus:border-espresso"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-taupe transition hover:text-espresso"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3.5 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-luxury flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-taupe">
            New to Kalon?{' '}
            <Link
              to="/signup"
              state={location.state}
              className="font-semibold text-terracotta hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}

export default CustomerLogin
