import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import AppLayout from '../../components/AppLayout'

export default function Configuracion() {
  const { negocio_id } = useAuth()
  const [form, setForm] = useState({ nombre: '', link_google_reviews: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (!negocio_id) return
    async function load() {
      const { data } = await supabase
        .from('negocios')
        .select('nombre, link_google_reviews')
        .eq('id', negocio_id)
        .single()
      if (data) setForm({ nombre: data.nombre, link_google_reviews: data.link_google_reviews })
      setLoading(false)
    }
    load()
  }, [negocio_id])

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setSuccess(false)
    await supabase.from('negocios').update(form).eq('id', negocio_id)
    setSaving(false)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  const inputClass =
    'w-full bg-dark border border-white/10 focus:border-primary/50 text-white placeholder-brand-gray/25 rounded-xl px-4 py-3.5 text-sm outline-none transition-colors duration-200'

  return (
    <AppLayout>
      <h1 className="font-display font-bold text-3xl text-white mb-8">Configuración</h1>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-lg flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <label className="text-brand-gray/50 text-xs font-semibold uppercase tracking-wider">Nombre del negocio</label>
            <input
              required
              type="text"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-brand-gray/50 text-xs font-semibold uppercase tracking-wider">Link de Google Reviews</label>
            <input
              required
              type="url"
              value={form.link_google_reviews}
              onChange={(e) => setForm({ ...form, link_google_reviews: e.target.value })}
              className={inputClass}
            />
          </div>

          {success && (
            <p className="text-green-400 text-sm font-medium">¡Configuración guardada!</p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="bg-primary hover:bg-red-600 disabled:opacity-60 text-white font-bold py-4 rounded-xl text-base transition-all duration-200 hover:shadow-lg hover:shadow-primary/30"
          >
            {saving ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </form>
      )}
    </AppLayout>
  )
}
