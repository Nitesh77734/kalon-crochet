import { useEffect, useRef, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'
import { supabase } from '../../services/supabase'

function AdminRoute({ children }) {
  const [status, setStatus] = useState('loading')
  const checkIdRef = useRef(0)

  useEffect(() => {
    let active = true

    const checkAdmin = async (session) => {
      const requestId = ++checkIdRef.current

      if (!session) {
        if (active && requestId === checkIdRef.current) {
          setStatus('unauthorized')
        }
        return
      }

      try {
        const { data, error } = await supabase.rpc('is_admin')

        if (!active || requestId !== checkIdRef.current) return

        if (error || !data) {
          setStatus('unauthorized')
          return
        }

        setStatus('authorized')
      } catch {
        if (active && requestId === checkIdRef.current) {
          setStatus('unauthorized')
        }
      }
    }

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return
        if (error) {
          setStatus('unauthorized')
          return
        }
        checkAdmin(data.session)
      })
      .catch(() => {
        if (active) setStatus('unauthorized')
      })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        if (active) setStatus('unauthorized')
        return
      }

      // Re-verify silently in background without unmounting active admin forms
      if (
        event === 'SIGNED_IN' ||
        event === 'TOKEN_REFRESHED' ||
        event === 'USER_UPDATED'
      ) {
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
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-alabaster">
        <LoaderCircle size={26} className="animate-spin text-terracotta" />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-taupe">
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
