
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../../services/supabase'

function AdminRoute({ children }) {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true

    const checkAdmin = async (session) => {
      if (!session) {
        if (active) setStatus('unauthorized')
        return
      }

      const { data, error } = await supabase.rpc('is_admin')

      if (!active) return

      if (error || !data) {
        setStatus('unauthorized')
        return
      }

      setStatus('authorized')
    }

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        if (active) setStatus('unauthorized')
        return
      }

      checkAdmin(data.session)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        if (active) setStatus('unauthorized')
        return
      }

      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        checkAdmin(session)
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-alabaster flex items-center justify-center">
        <p className="text-taupe text-sm">
          Verifying admin access...
        </p>
      </div>
    )
  }

  if (status === 'unauthorized') {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

export default AdminRoute
