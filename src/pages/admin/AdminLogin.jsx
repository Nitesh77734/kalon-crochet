
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../services/supabase'
import { LockKeyhole, Mail } from 'lucide-react'

function AdminLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      // Step 1: Login with Supabase
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        })

      if (loginError) throw loginError

      // Step 2: Verify admin authorization
      const { data: isAdmin, error: adminError } =
        await supabase.rpc('is_admin')

      if (adminError) throw adminError

      // Step 3: Reject unauthorized users
      if (!isAdmin) {
        await supabase.auth.signOut()
        throw new Error('You are not authorized as an admin.')
      }

      // Step 4: Open admin dashboard
      navigate('/admin')
    } catch (err) {
      console.error('Admin login error:', err)
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-alabaster flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md bg-ivory border border-linen rounded-2xl p-8 md:p-10 shadow-sm">

        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-terracotta mb-4">
            KALON CROCHET
          </p>

          <h1 className="font-heading text-3xl text-espresso mb-2">
            Admin Login
          </h1>

          <p className="text-sm text-taupe">
            Sign in to manage your store.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block text-sm text-espresso mb-2">
              Email Address
            </label>

            <div className="flex items-center border border-linen rounded-lg px-4">
              <Mail size={18} className="text-taupe" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
                className="w-full bg-transparent outline-none px-3 py-3 text-sm text-espresso"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-espresso mb-2">
              Password
            </label>

            <div className="flex items-center border border-linen rounded-lg px-4">
              <LockKeyhole size={18} className="text-taupe" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full bg-transparent outline-none px-3 py-3 text-sm text-espresso"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-espresso text-white py-3.5 rounded-lg text-sm hover:bg-taupe transition disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>

        </form>

        <p className="text-center text-xs text-taupe mt-7">
          Authorized access only
        </p>

      </div>
    </main>
  )
}

export default AdminLogin
