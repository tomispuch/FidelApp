import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm, ValidationError } from '@formspree/react'

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.fade-up, .fade-in')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12 }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/90 backdrop-blur border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <img src="/assets/fidelapp-logo-completo.png" alt="FidelApp" className="h-8 w-auto object-contain" />
        <nav className="hidden md:flex items-center gap-8">
          {[
            ['problema', 'El problema'],
            ['como-funciona', 'Cómo funciona'],
            ['beneficios', 'Beneficios'],
            ['contacto', 'Contacto'],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-brand-gray/60 hover:text-brand-gray text-sm font-medium transition-colors duration-200"
            >
              {label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => scrollTo('contacto')}
          className="bg-primary hover:bg-red-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-primary/30"
        >
          Quiero probarlo
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="noise relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden">
      {/* Atmospheric gradient */}
      <div className="absolute inset-0 bg-gradient-radial-[circle_at_50%_30%] from-primary/8 via-transparent to-transparent" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(250,19,58,0.10) 0%, transparent 70%)' }} />
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#D6D7D7 1px, transparent 1px), linear-gradient(90deg, #D6D7D7 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6">
        <div className="fade-up inline-flex items-center gap-2 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full bg-primary/5">
          <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
          Sistema de filtro de reseñas
        </div>

        <h1 className="fade-up font-display font-extrabold text-5xl md:text-7xl leading-[1.05] text-white tracking-tight">
          Tu reputación
          <br />
          <span className="text-primary">en Google,</span>
          <br />
          bajo control.
        </h1>

        <p className="fade-up text-brand-gray/70 text-lg md:text-xl max-w-xl leading-relaxed">
          Interceptá la opinión del cliente antes de que llegue a Google. Las buenas van a tu perfil; las malas, te las quedás vos.
        </p>

        <div className="fade-up flex flex-col sm:flex-row items-center gap-4 mt-2">
          <button
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary hover:bg-red-600 text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
          >
            Quiero probarlo
          </button>
          <a
            href="https://wa.me/541156604854"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-white/10 hover:border-white/20 text-brand-gray/80 hover:text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200"
          >
            <span className="text-green-400">◎</span> WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark to-transparent" />
    </section>
  )
}

function Problema() {
  return (
    <section id="problema" className="py-28 px-6 bg-dark3">
      <div className="max-w-5xl mx-auto">
        <div className="fade-up grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-4">El problema</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
              Una sola reseña negativa puede borrar meses de trabajo.
            </h2>
            <p className="text-brand-gray/60 text-lg leading-relaxed">
              En Google, el cliente molesto siempre habla más fuerte. No importa cuántos te salgan bien — uno mal y tu estrella promedio cae para todos.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="bg-dark border border-white/5 rounded-2xl p-8 text-center">
              <span className="font-display font-extrabold text-7xl text-primary block">94%</span>
              <span className="text-brand-gray/50 text-sm mt-2 block">de los consumidores lee reseñas antes de elegir un negocio</span>
            </div>
            <div className="bg-dark border border-white/5 rounded-2xl p-8 text-center">
              <span className="font-display font-extrabold text-7xl text-white block">12×</span>
              <span className="text-brand-gray/50 text-sm mt-2 block">más reseñas positivas necesitás para compensar una negativa</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ComoFunciona() {
  const steps = [
    {
      num: '01',
      title: 'El cliente escanea tu QR',
      desc: 'Pegalo en la mesa, en el mostrador o en la bolsa. El cliente llega a tu página en 2 segundos.',
    },
    {
      num: '02',
      title: 'Selecciona sus estrellas',
      desc: 'Pantalla simple, mobile-first. Toca una estrella y FidelApp toma el control.',
    },
    {
      num: '03',
      title: 'El filtro actúa solo',
      desc: '4 o 5 estrellas → va directo a Google Reviews. 1 a 3 → te lo quedás vos para mejorar.',
    },
  ]

  return (
    <section id="como-funciona" className="py-28 px-6 bg-dark">
      <div className="max-w-5xl mx-auto">
        <div className="fade-up text-center mb-20">
          <p className="text-primary text-xs font-bold uppercase tracking-widest mb-4">Cómo funciona</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">Tres pasos. Sin fricción.</h2>
        </div>

        <div className="stagger relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="fade-up flex flex-col gap-4 relative">
                <div className="flex items-center gap-4">
                  <span className="font-display font-extrabold text-5xl text-primary/20 leading-none">{s.num}</span>
                  <div className="w-3 h-3 bg-primary rounded-full shrink-0" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">{s.title}</h3>
                <p className="text-brand-gray/55 text-base leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Beneficios() {
  const items = [
    ['Más estrellas en Google', 'Solo las opiniones positivas llegan a tu perfil público. Tu promedio solo puede subir.'],
    ['Feedback privado', 'Los clientes insatisfechos te escriben a vos, no al mundo. Podés resolver antes de que el daño escale.'],
    ['Notificación inmediata', 'Cuando llega una queja, ya sabés. Sin sorpresas, sin enterarte tarde.'],
    ['Setup en 5 minutos', 'TRS configura todo. Vos solo mostrás el QR.'],
  ]

  return (
    <section id="beneficios" className="py-28 px-6 bg-dark2">
      <div className="max-w-5xl mx-auto">
        <div className="fade-up mb-16">
          <p className="text-primary text-xs font-bold uppercase tracking-widest mb-4">Beneficios</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white max-w-lg">
            Todo lo que necesitás. Nada que no.
          </h2>
        </div>

        <div className="stagger space-y-0 divide-y divide-white/5">
          {items.map(([title, desc], i) => (
            <div
              key={title}
              className="fade-up flex flex-col md:flex-row md:items-center gap-4 md:gap-12 py-8 group"
            >
              <span className="font-display font-extrabold text-4xl text-white/10 group-hover:text-primary/30 transition-colors duration-300 shrink-0 w-16">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex-1">
                <h3 className="font-display font-bold text-xl text-white mb-1">{title}</h3>
                <p className="text-brand-gray/55 leading-relaxed">{desc}</p>
              </div>
              <div className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0 hidden md:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contacto() {
  const [state, handleSubmit] = useForm('xdajgyyq')

  const inputClass =
    'w-full bg-dark border border-white/10 focus:border-primary/50 text-white placeholder-brand-gray/30 rounded-xl px-4 py-3.5 text-sm outline-none transition-colors duration-200'

  return (
    <section id="contacto" className="py-28 px-6 bg-dark">
      <div className="max-w-5xl mx-auto">
        <div className="fade-up grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-4">Contacto</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
              Empezá a proteger tu reputación hoy.
            </h2>
            <p className="text-brand-gray/55 text-lg leading-relaxed mb-8">
              Dejanos tus datos y te contactamos para configurar FidelApp en tu negocio. Sin costo inicial.
            </p>
            <a
              href="https://wa.me/541156604854"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-green-500/30 bg-green-500/5 hover:bg-green-500/10 text-green-400 font-semibold px-6 py-3.5 rounded-xl text-sm transition-all duration-200"
            >
              <span className="text-lg">◎</span>
              O escribinos directo por WhatsApp
            </a>
          </div>

          {state.succeeded ? (
            <div className="fade-up flex flex-col items-center justify-center gap-4 py-12 text-center">
              <span className="text-5xl">✓</span>
              <p className="text-green-400 text-lg font-semibold">¡Mensaje enviado!</p>
              <p className="text-brand-gray/50 text-sm">Te contactamos pronto.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="fade-up flex flex-col gap-4">
              <input
                required
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                className={inputClass}
              />
              <ValidationError field="nombre" errors={state.errors} className="text-red-400 text-xs -mt-2" />

              <input
                required
                type="email"
                name="email"
                placeholder="Tu email"
                className={inputClass}
              />
              <ValidationError field="email" errors={state.errors} className="text-red-400 text-xs -mt-2" />

              <input
                required
                type="text"
                name="negocio"
                placeholder="Nombre del negocio"
                className={inputClass}
              />

              <textarea
                name="mensaje"
                placeholder="Mensaje (opcional)"
                rows={4}
                className={`${inputClass} resize-none`}
              />

              {state.errors?.length > 0 && !state.succeeded && (
                <p className="text-red-400 text-sm font-medium">
                  Algo salió mal. Intentá de nuevo o escribinos por WhatsApp.
                </p>
              )}

              <button
                type="submit"
                disabled={state.submitting}
                className="bg-primary hover:bg-red-600 disabled:opacity-60 text-white font-bold py-4 rounded-xl text-base transition-all duration-200 hover:shadow-lg hover:shadow-primary/30"
              >
                {state.submitting ? 'Enviando...' : 'Quiero que me contacten'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-white/5 bg-dark">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/assets/trs-logo-negro.png" alt="TRS" className="h-6 w-auto object-contain" />
          <span className="text-brand-gray/40 text-sm">Desarrollado por TRS Automatizaciones</span>
        </div>
        <Link to="/login" className="text-brand-gray/30 hover:text-brand-gray/60 text-sm transition-colors duration-200">
          Iniciar sesión
        </Link>
      </div>
    </footer>
  )
}

export default function Landing() {
  useScrollReveal()

  return (
    <div className="bg-dark text-brand-gray">
      <Navbar />
      <Hero />
      <Problema />
      <ComoFunciona />
      <Beneficios />
      <Contacto />
      <Footer />
    </div>
  )
}
