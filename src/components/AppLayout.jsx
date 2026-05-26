import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

function NavItem({ to, icon, label, badge }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
          isActive
            ? 'bg-primary/10 text-primary border border-primary/20'
            : 'text-brand-gray/60 hover:text-brand-gray hover:bg-white/5'
        }`
      }
    >
      <span className="text-lg">{icon}</span>
      <span className="flex-1">{label}</span>
      {badge > 0 && (
        <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </NavLink>
  )
}

export default function AppLayout({ children, unreadCount = 0 }) {
  const { rol } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  const adminLinks = [
    { to: '/admin', icon: '◻', label: 'Negocios' },
    { to: '/admin/metricas', icon: '◈', label: 'Métricas globales' },
    { to: '/admin/nuevo-negocio', icon: '+', label: 'Nuevo negocio' },
  ]

  const duenioLinks = [
    { to: '/dashboard', icon: '◈', label: 'Resumen' },
    { to: '/feedbacks', icon: '◻', label: 'Feedbacks', badge: unreadCount },
    { to: '/qr', icon: '⊞', label: 'Mi QR' },
    { to: '/configuracion', icon: '◎', label: 'Configuración' },
  ]

  const links = rol === 'admin' ? adminLinks : duenioLinks

  const sidebar = (
    <aside className="w-64 shrink-0 flex flex-col bg-dark2 border-r border-white/5 min-h-screen">
      <div className="p-6 border-b border-white/5">
        <div className="bg-brand-gray rounded-lg px-3 py-2 inline-block">
          <img
            src="/assets/fidelapp-logo-completo.png"
            alt="FidelApp"
            className="h-6 w-auto object-contain"
          />
        </div>
      </div>

      <nav className="flex-1 p-4 flex flex-col gap-1">
        {links.map((l) => (
          <NavItem key={l.to} {...l} />
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-brand-gray/40 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <span>→</span>
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex min-h-screen bg-dark">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex">{sidebar}</div>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 h-full">{sidebar}</div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <div className="lg:hidden flex items-center gap-4 px-4 py-3 border-b border-white/5 bg-dark2">
          <button
            onClick={() => setMobileOpen(true)}
            className="text-brand-gray/60 hover:text-brand-gray text-xl"
          >
            ☰
          </button>
          <div className="bg-brand-gray rounded-lg px-2.5 py-1.5 inline-block">
            <img src="/assets/fidelapp-logo-completo.png" alt="FidelApp" className="h-5 w-auto object-contain" />
          </div>
        </div>

        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
