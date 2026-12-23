
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

function CustomerSignup() {
  const navigate = useNavigate()
  const { signUp } = useAuth()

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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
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
        navigate('/account')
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
    <div className="min-h-screen bg-alabaster px-5 py-12">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-linen bg-ivory shadow-sm md:grid-cols-2">

        {/* Left Side */}
        <div className="hidden flex-col justify-between bg-espresso p-12 text-ivory md:flex">
          <div>
            <p className="font-heading text-3xl tracking-widest">
              KALON
            </p>
            <p className="mt-1 text-xs tracking-[0.4em] text-linen">
              CROCHET
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-[0.3em] text-terracotta">
              MADE WITH LOVE
            </p>
            <h2 className="font-heading text-4xl leading-tight">
              A little piece of handmade happiness.
            </h2>
            <p className="mt-5 text-sm leading-7 text-linen">
              Create your account and discover beautiful
              handcrafted crochet creations made with care.
            </p>
          </div>

          <p className="text-xs text-linen">
            Handmade. Heartfelt. Timeless.
          </p>
        </div>

        {/* Signup Form */}
        <div className="px-6 py-10 sm:px-12 md:py-14">
          <Link
            to="/"
            className="text-xs tracking-wider text-taupe hover:text-terracotta"
          >
            ← BACK TO STORE
          </Link>

          <div className="mb-8 mt-10">
            <p className="text-xs tracking-[0.25em] text-terracotta">
              JOIN OUR COMMUNITY
            </p>

            <h1 className="mt-3 font-heading text-3xl text-espresso">
              Create Account
            </h1>

            <p className="mt-3 text-sm text-taupe">
              Sign up to manage your orders and enjoy shopping.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm text-espresso">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-linen bg-alabaster px-4 py-3 text-sm outline-none focus:border-terracotta"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-espresso">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full rounded-lg border border-linen bg-alabaster px-4 py-3 text-sm outline-none focus:border-terracotta"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-espresso">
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
                  required
                  className="w-full rounded-lg border border-linen bg-alabaster px-4 py-3 pr-12 text-sm outline-none focus:border-terracotta"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-taupe"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-espresso">
                Confirm Password
              </label>

              <input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                required
                className="w-full rounded-lg border border-linen bg-alabaster px-4 py-3 text-sm outline-none focus:border-terracotta"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-espresso px-5 py-3.5 text-sm text-ivory transition hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-taupe">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-terracotta hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default CustomerSignup
