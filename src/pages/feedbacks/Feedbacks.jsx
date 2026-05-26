import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import AppLayout from '../../components/AppLayout'
import StarRating from '../../components/StarRating'

function formatDate(ts) {
  return new Date(ts).toLocaleString('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Feedbacks() {
  const { negocio_id } = useAuth()
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtroEstrellas, setFiltroEstrellas] = useState(0)
  const [filtroLeido, setFiltroLeido] = useState('todos')

  useEffect(() => {
    if (!negocio_id) return
    async function load() {
      const { data } = await supabase
        .from('feedbacks')
        .select('*')
        .eq('negocio_id', negocio_id)
        .eq('derivado_google', false)
        .order('fecha', { ascending: false })
      setFeedbacks(data ?? [])
      setLoading(false)
    }
    load()
  }, [negocio_id])

  async function markAsRead(id) {
    await supabase.from('feedbacks').update({ leido: true }).eq('id', id)
    setFeedbacks((prev) => prev.map((f) => (f.id === id ? { ...f, leido: true } : f)))
  }

  async function copyBorrador(text) {
    await navigator.clipboard.writeText(text)
  }

  const filtered = feedbacks.filter((f) => {
    if (filtroEstrellas > 0 && f.estrellas !== filtroEstrellas) return false
    if (filtroLeido === 'nuevo' && f.leido) return false
    if (filtroLeido === 'leido' && !f.leido) return false
    return true
  })

  const unreadCount = feedbacks.filter((f) => !f.leido).length

  return (
    <AppLayout unreadCount={unreadCount}>
      <h1 className="font-display font-bold text-3xl text-white mb-8">Feedbacks negativos</h1>

      {/* Filtros */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => setFiltroEstrellas(0)}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
            filtroEstrellas === 0 ? 'bg-primary/10 text-primary border-primary/30' : 'text-brand-gray/40 border-white/10'
          }`}
        >
          Todas ★
        </button>
        {[1, 2, 3].map((s) => (
          <button
            key={s}
            onClick={() => setFiltroEstrellas(s)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              filtroEstrellas === s ? 'bg-primary/10 text-primary border-primary/30' : 'text-brand-gray/40 border-white/10'
            }`}
          >
            {'★'.repeat(s)}
          </button>
        ))}
        <div className="w-px bg-white/10" />
        {[['todos', 'Todos'], ['nuevo', 'Sin leer'], ['leido', 'Leídos']].map(([val, label]) => (
          <button
            key={val}
            onClick={() => setFiltroLeido(val)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              filtroLeido === val ? 'bg-primary/10 text-primary border-primary/30' : 'text-brand-gray/40 border-white/10'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-brand-gray/40 text-center py-16">No hay feedbacks con ese filtro.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((f) => (
            <div
              key={f.id}
              onClick={() => !f.leido && markAsRead(f.id)}
              className={`bg-dark2 border rounded-2xl p-5 cursor-pointer transition-all duration-200 ${
                !f.leido ? 'border-primary/20 hover:border-primary/40' : 'border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <StarRating value={f.estrellas} size="sm" />
                  {!f.leido && (
                    <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">Nuevo</span>
                  )}
                </div>
                <span className="text-brand-gray/30 text-xs shrink-0">{formatDate(f.fecha)}</span>
              </div>

              {f.comentario && (
                <p className="text-brand-gray/70 text-sm leading-relaxed mb-3">{f.comentario}</p>
              )}

              {f.email_cliente && (
                <p className="text-brand-gray/40 text-xs mb-3">
                  <span className="text-brand-gray/25 mr-1">Email:</span>
                  <a href={`mailto:${f.email_cliente}`} className="hover:text-brand-gray/60 transition-colors" onClick={(e) => e.stopPropagation()}>
                    {f.email_cliente}
                  </a>
                </p>
              )}

              {f.borrador_ia && (
                <div className="mt-3 bg-dark border border-white/5 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-brand-gray/40 uppercase tracking-wider">Borrador IA</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); copyBorrador(f.borrador_ia) }}
                      className="text-xs text-primary hover:text-red-400 font-semibold transition-colors"
                    >
                      Copiar borrador
                    </button>
                  </div>
                  <p className="text-brand-gray/55 text-sm leading-relaxed">{f.borrador_ia}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  )
}
