import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import AppLayout from '../../components/AppLayout'
import MetricCard from '../../components/MetricCard'
import StarRating from '../../components/StarRating'

function startOfMonth() {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString()
}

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

export default function Dashboard() {
  const { negocio_id } = useAuth()
  const [metrics, setMetrics] = useState({ escaneos: 0, derivaciones: 0, negativos: 0 })
  const [alertas, setAlertas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!negocio_id) return
    async function load() {
      const desde = startOfMonth()

      const [{ count: escaneos }, { count: derivaciones }, { count: negativos }, { data: feedbacksNoLeidos }] =
        await Promise.all([
          supabase
            .from('escaneos')
            .select('*', { count: 'exact', head: true })
            .eq('negocio_id', negocio_id)
            .gte('fecha', desde),
          supabase
            .from('feedbacks')
            .select('*', { count: 'exact', head: true })
            .eq('negocio_id', negocio_id)
            .eq('derivado_google', true)
            .gte('fecha', desde),
          supabase
            .from('feedbacks')
            .select('*', { count: 'exact', head: true })
            .eq('negocio_id', negocio_id)
            .eq('derivado_google', false)
            .gte('fecha', desde),
          supabase
            .from('feedbacks')
            .select('id, estrellas, comentario, fecha')
            .eq('negocio_id', negocio_id)
            .eq('derivado_google', false)
            .eq('leido', false)
            .order('fecha', { ascending: false }),
        ])

      setMetrics({
        escaneos: escaneos ?? 0,
        derivaciones: derivaciones ?? 0,
        negativos: negativos ?? 0,
      })
      setAlertas(feedbacksNoLeidos ?? [])
      setLoading(false)
    }
    load()
  }, [negocio_id])

  const tasa =
    metrics.escaneos === 0
      ? '0%'
      : `${Math.round((metrics.derivaciones / metrics.escaneos) * 100)}%`

  return (
    <AppLayout unreadCount={alertas.length}>
      <h1 className="font-display font-bold text-3xl text-white mb-2">Resumen del mes</h1>
      <p className="text-brand-gray/40 text-sm mb-8">
        {new Date().toLocaleString('es-AR', { month: 'long', year: 'numeric' })}
      </p>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
            <MetricCard label="Escaneos del QR" value={metrics.escaneos} />
            <MetricCard label="Derivaciones a Google" value={metrics.derivaciones} />
            <MetricCard label="Feedbacks negativos" value={metrics.negativos} />
            <MetricCard label="Tasa de conversión" value={tasa} sub="derivaciones / escaneos" />
          </div>

          {alertas.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <h2 className="font-display font-bold text-xl text-white">Sin leer</h2>
                  <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {alertas.length}
                  </span>
                </div>
                <Link to="/feedbacks" className="text-primary text-sm font-medium hover:underline">
                  Ver todos →
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                {alertas.map((f) => (
                  <Link
                    key={f.id}
                    to="/feedbacks"
                    className="bg-dark2 border border-white/5 hover:border-primary/20 rounded-xl p-4 flex items-start gap-4 transition-all duration-200 group"
                  >
                    <StarRating value={f.estrellas} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-brand-gray/70 text-sm leading-relaxed truncate">
                        {f.comentario ? f.comentario.slice(0, 80) + (f.comentario.length > 80 ? '...' : '') : 'Sin comentario'}
                      </p>
                      <p className="text-brand-gray/30 text-xs mt-1">{formatDate(f.fecha)}</p>
                    </div>
                    <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full shrink-0">
                      Nuevo
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </AppLayout>
  )
}
