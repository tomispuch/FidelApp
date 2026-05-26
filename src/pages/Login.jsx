import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { rol } = useAuth()

  // Si ya está logueado, redirigir
  if (rol === 'admin') { navigate('/admin', { replace: true }); return null }
  if (rol === 'duenio') { navigate('/dashboard', { replace: true }); return null }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
    if (authError) {
      setError('Email o contraseña incorrectos.')
      setLoading(false)
      return
    }

    // AuthContext se actualiza y el ProtectedRoute redirige
    setLoading(false)
  }

  return (
    <div
      className="min-h-screen bg-dark flex flex-col items-center justify-center px-6"
      style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(250,19,58,0.06) 0%, #070708 60%)' }}
    >
      <div className="w-full max-w-sm flex flex-col items-center gap-8">
        <img src="/assets/fidelapp-logo-icono.png" alt="FidelApp" className="h-14 w-auto object-contain" />

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-brand-gray/50 text-xs font-semibold uppercase tracking-wider">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-dark2 border border-white/10 focus:border-primary/50 text-white placeholder-brand-gray/20 rounded-xl px-4 py-3.5 text-sm outline-none transition-colors duration-200"
              placeholder="tu@email.com"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-brand-gray/50 text-xs font-semibold uppercase tracking-wider">Contraseña</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-dark2 border border-white/10 focus:border-primary/50 text-white placeholder-brand-gray/20 rounded-xl px-4 py-3.5 text-sm outline-none transition-colors duration-200"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-400 text-sm font-medium">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-red-600 disabled:opacity-60 text-white font-bold py-4 rounded-xl text-base mt-2 transition-all duration-200 hover:shadow-lg hover:shadow-primary/30"
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
      </div>

      <footer className="absolute bottom-6 flex items-center gap-2">
        <img src="/assets/trs-logo-negro.png" alt="TRS" className="h-5 w-auto object-contain" />
        <span className="text-brand-gray/30 text-xs">Desarrollado por TRS Automatizaciones</span>
      </footer>
    </div>
  )
}
