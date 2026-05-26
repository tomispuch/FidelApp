import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useForm, ValidationError } from '@formspree/react'

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ─────────────────────────────────────────────
   Navbar — fondo #D6D7D7
───────────────────────────────────────────── */
function Navbar() {
  function go(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-brand-gray">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <img src="/assets/fidelapp-logo-completo.png" alt="FidelApp" className="h-7 w-auto object-contain" />

        <nav className="hidden md:flex items-center gap-8">
          {[['problema','Problema'],['como-funciona','Cómo funciona'],['contacto','Contacto']].map(([id,l]) => (
            <button key={id} onClick={() => go(id)}
              className="text-sm text-dark/50 hover:text-dark transition-colors duration-200 font-medium">
              {l}
            </button>
          ))}
        </nav>

        <button onClick={() => go('contacto')}
          className="text-sm font-bold bg-dark text-white px-5 py-2.5 rounded-xl hover:bg-dark2 transition-colors duration-200">
          Quiero probarlo
        </button>
      </div>
    </header>
  )
}

/* ─────────────────────────────────────────────
   Phone mockup
───────────────────────────────────────────── */
function PhoneMockup() {
  return (
    <div className="relative flex justify-center items-center py-8">

      {/* Glow difuso detrás */}
      <div className="absolute w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(250,19,58,0.18) 0%, transparent 70%)' }} />

      {/* Outer frame — contraste claro contra el fondo oscuro */}
      <div
        className="relative w-[260px] rounded-[3rem] p-[3px]"
        style={{
          background: 'linear-gradient(160deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.10) 100%)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.15)',
        }}
      >
        {/* Inner frame */}
        <div className="w-full rounded-[2.7rem] overflow-hidden bg-[#0E0E10]">

          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-4 pb-2">
            <span className="text-white/50 text-[10px] font-semibold">9:41</span>
            <div className="w-20 h-4 bg-[#0E0E10] rounded-full border border-white/10 flex items-center justify-center">
              <div className="w-2 h-2 bg-white/20 rounded-full" />
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-2 rounded-sm border border-white/30 p-px">
                <div className="w-full h-full bg-white/60 rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* Screen */}
          <div className="px-6 pt-4 pb-8" style={{ background: 'linear-gradient(180deg, #0f0f11 0%, #070708 100%)' }}>

            {/* Header con logo */}
            <div className="flex items-center justify-center mb-6">
              <img src="/assets/fidelapp-logo-icono.png" alt="FidelApp" className="h-8 w-auto object-contain" />
            </div>

            {/* Card central */}
            <div className="bg-white/[0.04] border border-white/8 rounded-2xl p-5 mb-4">
              <p className="text-white/35 text-[10px] text-center uppercase tracking-widest mb-1 font-medium">La Pizzería Central</p>
              <p className="text-white font-bold text-[15px] text-center leading-snug mb-5">
                ¿Cómo fue tu<br />experiencia?
              </p>

              {/* Stars */}
              <div className="flex justify-center gap-2 mb-2">
                {[1,2,3,4,5].map((s) => (
                  <div key={s} className={`w-9 h-9 rounded-xl flex items-center justify-center text-xl transition-all ${
                    s <= 4
                      ? 'bg-yellow-400/15 text-yellow-400'
                      : 'bg-white/4 text-white/15'
                  }`}>★</div>
                ))}
              </div>
            </div>

            {/* Resultado */}
            <div className="bg-primary/10 border border-primary/25 rounded-xl px-4 py-3 flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <span className="text-primary text-xs font-bold">→</span>
              </div>
              <div>
                <p className="text-primary text-[11px] font-bold leading-none mb-0.5">Derivando a Google</p>
                <p className="text-white/30 text-[9px]">4 y 5 estrellas van al perfil público</p>
              </div>
            </div>
          </div>

          {/* Home bar */}
          <div className="flex justify-center py-3 bg-[#070708]">
            <div className="w-28 h-1 bg-white/15 rounded-full" />
          </div>
        </div>
      </div>

      {/* Reflejo / highlight superior */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-20 h-1 bg-white/20 rounded-full blur-sm pointer-events-none" />
    </div>
  )
}

/* ─────────────────────────────────────────────
   Hero — fondo oscuro
───────────────────────────────────────────── */
function Hero() {
  return (
    <section className="bg-dark pt-28 pb-0 px-6 relative overflow-hidden min-h-screen flex flex-col justify-center">
      <div className="pointer-events-none absolute -top-60 left-0 w-[500px] h-[500px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(250,19,58,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left: text */}
        <div>
          <div data-reveal className="reveal flex items-center gap-3 mb-8">
            <span className="w-5 h-px bg-primary" />
            <span className="text-xs text-white/35 uppercase tracking-[0.2em]">Sistema de filtro de reseñas</span>
          </div>

          <h1 data-reveal className="reveal font-display font-extrabold text-white leading-[0.92] tracking-tight mb-8"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}>
            Tu reputación<br />
            <em className="not-italic text-primary">en Google,</em><br />
            bajo control.
          </h1>

          <p data-reveal className="reveal text-white/50 text-lg leading-relaxed mb-10 max-w-md">
            Interceptá la opinión del cliente antes de que llegue a Google. Las buenas van a tu perfil; las malas, te las quedás vos para resolver.
          </p>

          <div data-reveal className="reveal flex flex-col sm:flex-row gap-3">
            <button onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-red-600 text-white font-bold px-7 py-4 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-primary/20">
              Quiero probarlo →
            </button>
            <a href="https://wa.me/541156604854" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/10 hover:border-white/25 text-white/55 hover:text-white font-medium px-7 py-4 rounded-xl text-sm transition-all duration-200">
              WhatsApp
            </a>
          </div>
        </div>

        {/* Right: phone mockup */}
        <div data-reveal className="reveal hidden md:flex justify-center items-center">
          <PhoneMockup />
        </div>
      </div>

      {/* Fade to next section */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-[#111113]" />
    </section>
  )
}

/* ─────────────────────────────────────────────
   El Problema — fondo #111113
───────────────────────────────────────────── */
function Problema() {
  return (
    <section id="problema" className="bg-[#111113] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div data-reveal className="reveal flex items-center gap-3 mb-16">
          <span className="w-5 h-px bg-primary" />
          <span className="text-xs text-white/35 uppercase tracking-[0.2em]">El problema</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div data-reveal className="reveal bg-[#070708] rounded-2xl p-10 border border-white/5 flex flex-col justify-between min-h-[220px]">
            <span className="font-display font-extrabold leading-none text-white"
              style={{ fontSize: 'clamp(4rem, 10vw, 7rem)' }}>94%</span>
            <p className="text-white/45 text-base leading-relaxed mt-6">
              de los consumidores lee reseñas antes de elegir un negocio local.
            </p>
          </div>
          <div data-reveal className="reveal bg-primary rounded-2xl p-10 flex flex-col justify-between min-h-[220px]">
            <span className="font-display font-extrabold leading-none text-white"
              style={{ fontSize: 'clamp(4rem, 10vw, 7rem)' }}>12×</span>
            <p className="text-white/75 text-base leading-relaxed mt-6">
              más reseñas positivas necesitás para compensar una sola reseña negativa.
            </p>
          </div>
        </div>

        <div data-reveal className="reveal border-t border-white/8 pt-10">
          <p className="text-white/55 text-xl leading-relaxed max-w-2xl">
            En Google, el cliente molesto siempre habla más fuerte. Un mal día puede destruir meses de trabajo bien hecho —{' '}
            <span className="text-white font-semibold">FidelApp lo intercepta antes.</span>
          </p>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Cómo funciona — fondo oscuro #070708
───────────────────────────────────────────── */
function ComoFunciona() {
  const steps = [
    ['El cliente escanea tu QR', 'Pegalo en la mesa, mostrador o bolsa. Llega a tu página en segundos, sin apps, desde cualquier celular.'],
    ['Selecciona sus estrellas', 'Pantalla simple y táctil. Sin fricción. Un toque y FidelApp toma el control.'],
    ['El filtro actúa automáticamente', '4 o 5 estrellas van directo a tu Google Reviews. 1 a 3 te llegan a vos para resolver en privado.'],
  ]

  return (
    <section id="como-funciona" className="bg-[#070708] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <div data-reveal className="reveal flex items-center gap-3 mb-8">
              <span className="w-5 h-px bg-primary" />
              <span className="text-xs text-white/35 uppercase tracking-[0.2em]">Cómo funciona</span>
            </div>
            <h2 data-reveal className="reveal font-display font-extrabold text-white text-4xl leading-tight">
              Tres pasos.<br />Sin vueltas.
            </h2>
          </div>

          <div className="md:col-span-8">
            {steps.map(([title, desc], i) => (
              <div data-reveal key={i}
                className="reveal grid grid-cols-[4rem_1fr] gap-4 py-8 border-b border-white/8 last:border-0 group cursor-default">
                <span className="font-display font-extrabold text-5xl text-white/8 group-hover:text-primary/30 transition-colors duration-500 leading-none pt-1 select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="pt-1">
                  <p className="text-white font-semibold text-base mb-2 group-hover:text-primary transition-colors duration-300">{title}</p>
                  <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Beneficios — fondo #111113
───────────────────────────────────────────── */
function Beneficios() {
  const items = [
    { num: '01', title: 'Más estrellas en Google', desc: 'Solo las buenas opiniones llegan a tu perfil público. Tu promedio solo puede subir.' },
    { num: '02', title: 'Feedback privado', desc: 'Las quejas te llegan a vos, no al mundo. Resolvé antes de que el daño escale.' },
    { num: '03', title: 'Notificación inmediata', desc: 'Cuando llega una queja, ya sabés. Sin sorpresas, sin enterarte tarde.' },
    { num: '04', title: 'Setup en 5 minutos', desc: 'TRS configura todo. Vos solo mostrás el QR en tu local.' },
  ]

  return (
    <section className="bg-[#111113] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
          <div>
            <div data-reveal className="reveal flex items-center gap-3 mb-6">
              <span className="w-5 h-px bg-primary" />
              <span className="text-xs text-white/35 uppercase tracking-[0.2em]">Beneficios</span>
            </div>
            <h2 data-reveal className="reveal font-display font-extrabold text-white text-4xl leading-tight max-w-xs">
              Todo lo que<br />necesitás.
            </h2>
          </div>
          <p data-reveal className="reveal text-white/40 text-sm max-w-xs leading-relaxed">
            Sin contratos, sin configuraciones complejas, sin tocar ninguna herramienta.
          </p>
        </div>

        <div data-reveal className="reveal grid sm:grid-cols-2 gap-4">
          {items.map(({ num, title, desc }) => (
            <div key={num}
              className="group bg-[#070708] hover:bg-[#0a0a0c] border border-white/5 hover:border-primary/20 rounded-2xl p-8 transition-all duration-300">
              <p className="font-display font-extrabold text-5xl text-white/6 group-hover:text-primary/20 transition-colors duration-300 mb-4 leading-none select-none">
                {num}
              </p>
              <p className="text-white font-semibold text-base mb-2">{title}</p>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Contacto — fondo #070708
───────────────────────────────────────────── */
function Contacto() {
  const [state, handleSubmit] = useForm('xdajgyyq')

  const inputClass = 'w-full bg-[#111113] border border-white/8 focus:border-primary/40 text-white placeholder-white/20 rounded-xl px-5 py-4 text-sm outline-none transition-colors duration-200'

  return (
    <section id="contacto" className="bg-[#070708] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-5">
            <div data-reveal className="reveal flex items-center gap-3 mb-8">
              <span className="w-5 h-px bg-primary" />
              <span className="text-xs text-white/35 uppercase tracking-[0.2em]">Contacto</span>
            </div>
            <h2 data-reveal className="reveal font-display font-extrabold text-white text-4xl leading-tight mb-6">
              Empezá a proteger<br />tu reputación hoy.
            </h2>
            <p data-reveal className="reveal text-white/40 text-sm leading-relaxed mb-10">
              Dejanos tus datos y te contactamos para configurar FidelApp en tu negocio. Sin costo inicial, sin contratos.
            </p>
            <a data-reveal href="https://wa.me/541156604854" target="_blank" rel="noopener noreferrer"
              className="reveal inline-flex items-center gap-3 text-sm text-green-400/70 hover:text-green-400 transition-colors duration-200 font-medium group">
              <span className="w-9 h-9 rounded-full border border-green-400/20 group-hover:border-green-400/40 flex items-center justify-center text-base transition-colors">◎</span>
              O escribinos por WhatsApp
            </a>
          </div>

          <div data-reveal className="reveal md:col-span-7">
            {state.succeeded ? (
              <div className="bg-[#111113] border border-white/5 rounded-2xl py-20 text-center">
                <p className="font-display font-extrabold text-3xl text-white mb-3">¡Mensaje enviado!</p>
                <p className="text-white/35 text-sm">Te contactamos pronto.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#111113] border border-white/5 rounded-2xl p-8 flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input required type="text" name="nombre" placeholder="Nombre" className={inputClass} />
                    <ValidationError field="nombre" errors={state.errors} className="text-red-400 text-xs mt-1 block" />
                  </div>
                  <div>
                    <input required type="email" name="email" placeholder="Email" className={inputClass} />
                    <ValidationError field="email" errors={state.errors} className="text-red-400 text-xs mt-1 block" />
                  </div>
                </div>
                <input required type="text" name="negocio" placeholder="Nombre del negocio" className={inputClass} />
                <textarea name="mensaje" placeholder="Mensaje (opcional)" rows={3}
                  className={`${inputClass} resize-none`} />

                {state.errors?.length > 0 && (
                  <p className="text-red-400 text-sm">Revisá los campos e intentá de nuevo.</p>
                )}

                <button type="submit" disabled={state.submitting}
                  className="w-full bg-primary hover:bg-red-600 disabled:opacity-50 text-white font-bold py-4 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-primary/20 mt-2">
                  {state.submitting ? 'Enviando...' : 'Enviar mensaje →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   Footer
───────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-[#070708] border-t border-white/6 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/assets/trs-logo-negro.png" alt="TRS" className="h-5 w-auto object-contain" />
          <span className="text-white/20 text-xs">Desarrollado por TRS Automatizaciones</span>
        </div>
        <Link to="/login" className="text-white/20 hover:text-white/50 text-xs transition-colors duration-200">
          Iniciar sesión
        </Link>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────
   CSS para scroll reveal
───────────────────────────────────────────── */
const revealCss = `
  [data-reveal] {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.7s cubic-bezier(.16,1,.3,1), transform 0.7s cubic-bezier(.16,1,.3,1);
  }
  [data-reveal].in {
    opacity: 1;
    transform: translateY(0);
  }
`

export default function Landing() {
  useScrollReveal()

  return (
    <>
      <style>{revealCss}</style>
      <Navbar />
      <Hero />
      <Problema />
      <ComoFunciona />
      <Beneficios />
      <Contacto />
      <Footer />
    </>
  )
}
