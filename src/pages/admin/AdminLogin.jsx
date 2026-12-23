import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, LoaderCircle, LockKeyhole, Mail } from 'lucide-react'
import { supabase } from '../../services/supabase'
import { useAuth } from '../../context/useAuth'

function AdminLogin() {
  const navigate = useNavigate()
  const { signOut } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      const { error: loginError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (loginError) throw loginError

      const { data: isAdmin, error: adminError } =
        await supabase.rpc('is_admin')

      if (adminError) throw adminError

      if (!isAdmin) {
        await signOut()
        throw new Error('This account does not have administrator privileges.')
      }

      navigate('/admin', { replace: true })
    } catch (err) {
      console.error('Admin login error:', err)
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="linen-texture flex min-h-screen items-center justify-center bg-alabaster px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-linen bg-ivory p-8 shadow-[0_24px_50px_-30px_rgba(31,26,23,0.3)] sm:p-10">
        <div className="mb-8 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracotta">
            Kalon Crochet
          </p>
          <h1 className="mt-3 font-heading text-4xl text-espresso">
            Admin Console
          </h1>
          <p className="mt-2 text-sm text-taupe">
            Sign in with your administrator credentials.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
              Email Address
            </label>
            <div className="flex items-center rounded-xl border border-linen bg-alabaster px-4 transition focus-within:border-espresso">
              <Mail size={16} className="text-taupe" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                autoComplete="email"
                required
                className="w-full bg-transparent px-3 py-3.5 text-sm text-espresso outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
              Password
            </label>
            <div className="flex items-center rounded-xl border border-linen bg-alabaster px-4 transition focus-within:border-espresso">
              <LockKeyhole size={16} className="text-taupe" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full bg-transparent px-3 py-3.5 text-sm text-espresso outline-none"
              />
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
            className="btn-luxury flex w-full items-center justify-center gap-2 rounded-full bg-espresso py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-terracotta disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={15} className="animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                Sign In to Dashboard
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>

        <div className="mt-7 flex items-center justify-between border-t border-linen pt-5 text-xs text-taupe">
          <span>Authorized access only</span>
          <Link to="/" className="font-semibold text-espresso hover:text-terracotta">
            Back to Store →
          </Link>
        </div>
      </div>
    </main>
  )
}

export default AdminLogin
