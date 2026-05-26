import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [rol, setRol] = useState(null)
  const [negocio_id, setNegocioId] = useState(null)
  const [loading, setLoading] = useState(true)

  async function loadUserProfile(authUser) {
    if (!authUser) {
      setUser(null)
      setRol(null)
      setNegocioId(null)
      setLoading(false)
      return
    }
    const { data } = await supabase
      .from('usuarios')
      .select('rol, negocio_id')
      .eq('id', authUser.id)
      .single()

    setUser(authUser)
    setRol(data?.rol ?? null)
    setNegocioId(data?.negocio_id ?? null)
    setLoading(false)
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      loadUserProfile(session?.user ?? null)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      loadUserProfile(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={{ user, rol, negocio_id, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
