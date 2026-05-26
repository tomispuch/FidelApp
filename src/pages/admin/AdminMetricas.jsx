import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import AppLayout from '../../components/AppLayout'
import MetricCard from '../../components/MetricCard'

export default function AdminMetricas() {
  const [metrics, setMetrics] = useState({ negocios: 0, escaneos: 0, derivaciones: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [{ count: negocios }, { count: escaneos }, { count: derivaciones }] = await Promise.all([
        supabase.from('negocios').select('*', { count: 'exact', head: true }).eq('activo', true),
        supabase.from('escaneos').select('*', { count: 'exact', head: true }),
        supabase.from('feedbacks').select('*', { count: 'exact', head: true }).eq('derivado_google', true),
      ])
      setMetrics({ negocios: negocios ?? 0, escaneos: escaneos ?? 0, derivaciones: derivaciones ?? 0 })
      setLoading(false)
    }
    load()
  }, [])

  return (
    <AppLayout>
      <h1 className="font-display font-bold text-3xl text-white mb-8">Métricas globales</h1>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid sm:grid-cols-3 gap-4">
          <MetricCard label="Negocios activos" value={metrics.negocios} />
          <MetricCard label="Escaneos totales" value={metrics.escaneos} />
          <MetricCard label="Derivaciones a Google" value={metrics.derivaciones} />
        </div>
      )}
    </AppLayout>
  )
}
