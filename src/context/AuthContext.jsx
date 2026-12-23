import { useEffect, useRef, useState } from 'react'
import { supabase } from '../services/supabase'
import { AuthContext } from './useAuth'

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const eventReceivedRef = useRef(false)

  useEffect(() => {
    let mounted = true

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!mounted) return

      eventReceivedRef.current = true

      if (event === 'SIGNED_OUT') {
        setSession(null)
        setUser(null)
        setLoading(false)
        return
      }

      if (nextSession?.user) {
        setSession(nextSession)
        setUser(nextSession.user)
      } else if (event === 'INITIAL_SESSION') {
        setSession(null)
        setUser(null)
      }

      setLoading(false)
    })

    const initializeSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession()

        if (!mounted) return

        // Never overwrite a newer auth event with an older getSession response
        if (!eventReceivedRef.current) {
          if (!error) {
            setSession(data.session ?? null)
            setUser(data.session?.user ?? null)
          } else {
            console.error('Session initialization error:', error.message)
          }
          setLoading(false)
        }
      } catch (err) {
        if (mounted && !eventReceivedRef.current) {
          console.error('Session recovery error:', err)
          setLoading(false)
        }
      }
    }

    initializeSession()

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const signUp = async (name, email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    })

    if (error) throw error

    // Immediately sync state if a session was created (prevents redirect bounce)
    if (data.session?.user) {
      eventReceivedRef.current = true
      setSession(data.session)
      setUser(data.session.user)
      setLoading(false)
    }

    return data
  }

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    // Immediately sync session & user so navigating to /account never bounces back to /login
    if (data.session?.user) {
      eventReceivedRef.current = true
      setSession(data.session)
      setUser(data.session.user)
      setLoading(false)
    }

    return data
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) throw error

    setSession(null)
    setUser(null)
  }

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
