import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { supabaseAdmin } from '../../lib/supabaseAdmin'
import { webhookOnboarding } from '../../lib/webhooks'
import AppLayout from '../../components/AppLayout'

function genPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
  return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

export default function AdminCrearNegocio() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ nombre: '', email_duenio: '', plan: 'starter', link_google_reviews: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [passwordTemporal, setPasswordTemporal] = useState(null)

  const inputClass =
    'w-full bg-dark border border-white/10 focus:border-primary/50 text-white placeholder-brand-gray/25 rounded-xl px-4 py-3.5 text-sm outline-none transition-colors duration-200'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    // 1. Insertar negocio
    const { data: negocioData, error: negErr } = await supabase
      .from('negocios')
      .insert({
        nombre: form.nombre,
        email_duenio: form.email_duenio,
        plan: form.plan,
        link_google_reviews: form.link_google_reviews,
      })
      .select('id')
      .single()

    if (negErr) {
      setError('Error al crear el negocio: ' + negErr.message)
      setLoading(false)
      return
    }

    const negocio_id = negocioData.id
    const password_temporal = genPassword()

    // 2. Crear usuario en Auth
    const { data: authData, error: authErr } = await supabaseAdmin.auth.admin.createUser({
      email: form.email_duenio,
      password: password_temporal,
      email_confirm: true,
    })

    if (authErr) {
      setError('Error al crear usuario: ' + authErr.message)
      setLoading(false)
      return
    }

    // 3. Insertar en usuarios
    await supabase.from('usuarios').insert({
      id: authData.user.id,
      negocio_id,
      rol: 'duenio',
    })

    // 4. Webhook fire-and-forget
    webhookOnboarding({
      negocio_id,
      email_duenio: form.email_duenio,
      nombre_negocio: form.nombre,
      password_temporal,
    })

    setPasswordTemporal(password_temporal)
    setLoading(false)
  }

  return (
    <AppLayout>
      <div className="max-w-xl">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/admin')}
            className="text-brand-gray/40 hover:text-brand-gray text-sm transition-colors duration-200"
          >
            ← Volver
          </button>
          <h1 className="font-display font-bold text-3xl text-white">Nuevo negocio</h1>
        </div>

        {passwordTemporal ? (
          <div className="bg-dark2 border border-green-500/20 rounded-2xl p-8 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full" />
              <h2 className="font-display font-bold text-xl text-white">Negocio creado con éxito</h2>
            </div>
            <p className="text-brand-gray/55 text-sm">Anotá la contraseña temporal antes de salir:</p>
            <div className="bg-dark border border-primary/20 rounded-xl p-4 text-center">
              <p className="text-xs text-brand-gray/40 uppercase tracking-widest mb-1">Contraseña temporal</p>
              <p className="font-display font-extrabold text-3xl text-primary tracking-widest">{passwordTemporal}</p>
            </div>
            <p className="text-brand-gray/40 text-xs">Esta contraseña no se vuelve a mostrar. El dueño puede cambiarla desde su dashboard.</p>
            <button
              onClick={() => navigate('/admin')}
              className="bg-primary hover:bg-red-600 text-white font-semibold py-3 rounded-xl text-sm transition-all duration-200 mt-2"
            >
              Volver a negocios
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-brand-gray/50 text-xs font-semibold uppercase tracking-wider">Nombre del negocio</label>
              <input
                required
                type="text"
                placeholder="Ej: La Pizzería de Don Pedro"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-brand-gray/50 text-xs font-semibold uppercase tracking-wider">Email del dueño</label>
              <input
                required
                type="email"
                placeholder="duenio@negocio.com"
                value={form.email_duenio}
                onChange={(e) => setForm({ ...form, email_duenio: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-brand-gray/50 text-xs font-semibold uppercase tracking-wider">Plan</label>
              <select
                value={form.plan}
                onChange={(e) => setForm({ ...form, plan: e.target.value })}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="starter">Starter</option>
                <option value="pro">Pro</option>
                <option value="full">Full</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-brand-gray/50 text-xs font-semibold uppercase tracking-wider">Link de Google Reviews</label>
              <input
                required
                type="url"
                placeholder="https://g.page/r/..."
                value={form.link_google_reviews}
                onChange={(e) => setForm({ ...form, link_google_reviews: e.target.value })}
                className={inputClass}
              />
            </div>

            {error && <p className="text-red-400 text-sm font-medium">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-red-600 disabled:opacity-60 text-white font-bold py-4 rounded-xl text-base mt-2 transition-all duration-200"
            >
              {loading ? 'Creando...' : 'Crear negocio'}
            </button>
          </form>
        )}
      </div>
    </AppLayout>
  )
}
