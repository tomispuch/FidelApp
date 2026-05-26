import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import AppLayout from '../../components/AppLayout'

const PLAN_COLORS = {
  starter: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  pro: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  full: 'text-primary bg-primary/10 border-primary/20',
}

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export default function AdminNegocios() {
  const [negocios, setNegocios] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtroEstado, setFiltroEstado] = useState('todos')
  const [filtroPlan, setFiltroPlan] = useState('todos')

  async function fetchNegocios() {
    const { data } = await supabase
      .from('negocios')
      .select('*')
      .order('fecha_creacion', { ascending: false })
    setNegocios(data ?? [])
    setLoading(false)
  }

  useEffect(() => { fetchNegocios() }, [])

  async function toggleActivo(id, current) {
    await supabase.from('negocios').update({ activo: !current }).eq('id', id)
    setNegocios((prev) => prev.map((n) => (n.id === id ? { ...n, activo: !current } : n)))
  }

  const filtered = negocios.filter((n) => {
    if (filtroEstado === 'activo' && !n.activo) return false
    if (filtroEstado === 'inactivo' && n.activo) return false
    if (filtroPlan !== 'todos' && n.plan !== filtroPlan) return false
    return true
  })

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display font-bold text-3xl text-white">Negocios</h1>
        <Link
          to="/admin/nuevo-negocio"
          className="bg-primary hover:bg-red-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all duration-200 hover:shadow-lg hover:shadow-primary/30"
        >
          + Nuevo negocio
        </Link>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-3 mb-6">
        {['todos', 'activo', 'inactivo'].map((f) => (
          <button
            key={f}
            onClick={() => setFiltroEstado(f)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-all duration-200 ${
              filtroEstado === f
                ? 'bg-primary/10 text-primary border-primary/30'
                : 'text-brand-gray/40 border-white/10 hover:border-white/20'
            }`}
          >
            {f}
          </button>
        ))}
        <div className="w-px bg-white/10" />
        {['todos', 'starter', 'pro', 'full'].map((f) => (
          <button
            key={f}
            onClick={() => setFiltroPlan(f)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-all duration-200 ${
              filtroPlan === f
                ? 'bg-primary/10 text-primary border-primary/30'
                : 'text-brand-gray/40 border-white/10 hover:border-white/20'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-brand-gray/40 text-center py-16">No hay negocios con ese filtro.</p>
      ) : (
        <div className="bg-dark2 border border-white/5 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['Negocio', 'Email dueño', 'Plan', 'Estado', 'Alta', 'Acción'].map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold uppercase tracking-widest text-brand-gray/40">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((n, i) => (
                <tr
                  key={n.id}
                  className={`border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors ${
                    i % 2 === 0 ? '' : 'bg-white/[0.01]'
                  }`}
                >
                  <td className="px-5 py-4 text-white font-medium text-sm">{n.nombre}</td>
                  <td className="px-5 py-4 text-brand-gray/60 text-sm">{n.email_duenio}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border uppercase tracking-wider ${PLAN_COLORS[n.plan] ?? 'text-brand-gray border-white/10'}`}>
                      {n.plan}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`flex items-center gap-1.5 text-xs font-semibold ${n.activo ? 'text-green-400' : 'text-brand-gray/30'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${n.activo ? 'bg-green-400' : 'bg-brand-gray/30'}`} />
                      {n.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-brand-gray/40 text-xs">{formatDate(n.fecha_creacion)}</td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => toggleActivo(n.id, n.activo)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all duration-200 ${
                        n.activo
                          ? 'text-red-400 border-red-400/20 hover:bg-red-400/10'
                          : 'text-green-400 border-green-400/20 hover:bg-green-400/10'
                      }`}
                    >
                      {n.activo ? 'Desactivar' : 'Activar'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppLayout>
  )
}
