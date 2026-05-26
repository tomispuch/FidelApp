import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import StarRating from '../../components/StarRating'
import { webhookEscaneo, webhookDerivacion, webhookFeedback } from '../../lib/webhooks'

export default function FiltroPagina() {
  const { negocio_id } = useParams()
  const [negocio, setNegocio] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [loading, setLoading] = useState(true)
  const [step, setStep] = useState('estrellas') // 'estrellas' | 'feedback' | 'gracias'
  const [estrellas, setEstrellas] = useState(0)
  const [comentario, setComentario] = useState('')
  const [emailCliente, setEmailCliente] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('negocios')
        .select('id, nombre, link_google_reviews, activo')
        .eq('id', negocio_id)
        .single()

      if (error || !data || !data.activo) {
        setNotFound(true)
      } else {
        setNegocio(data)
        webhookEscaneo(negocio_id)
        await supabase.from('escaneos').insert({ negocio_id })
      }
      setLoading(false)
    }
    load()
  }, [negocio_id])

  async function handleEstrellas(val) {
    setEstrellas(val)

    if (val >= 4) {
      await supabase.from('feedbacks').insert({
        negocio_id,
        estrellas: val,
        derivado_google: true,
      })
      webhookDerivacion({ negocio_id, estrellas: val })
      window.location.href = negocio.link_google_reviews
    } else {
      setStep('feedback')
    }
  }

  async function handleFeedbackSubmit(e) {
    e.preventDefault()
    setSending(true)

    await supabase.from('feedbacks').insert({
      negocio_id,
      estrellas,
      comentario: comentario || null,
      email_cliente: emailCliente || null,
      derivado_google: false,
    })

    webhookFeedback({
      negocio_id,
      estrellas,
      comentario: comentario || null,
      email_cliente: emailCliente || null,
    })

    setSending(false)
    setStep('gracias')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center px-6 text-center gap-4">
        <p className="text-brand-gray/60 text-lg">Este negocio no está disponible.</p>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen bg-dark flex flex-col"
      style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(250,19,58,0.05) 0%, #070708 60%)' }}
    >
      {/* Header */}
      <div className="flex justify-center pt-8 pb-4">
        <img src="/assets/fidelapp-logo-icono.png" alt="FidelApp" className="h-10 w-auto object-contain" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="w-full max-w-sm flex flex-col items-center gap-8">

          {step === 'estrellas' && (
            <>
              <div className="text-center">
                <p className="text-brand-gray/40 text-sm font-semibold uppercase tracking-widest mb-2">{negocio.nombre}</p>
                <h1 className="font-display font-bold text-3xl text-white">¿Cómo fue tu experiencia?</h1>
              </div>
              <StarRating value={estrellas} editable onChange={handleEstrellas} size="xl" />
              <p className="text-brand-gray/30 text-xs text-center">Tocá las estrellas para calificar</p>
            </>
          )}

          {step === 'feedback' && (
            <>
              <div className="text-center">
                <p className="text-brand-gray/40 text-sm font-semibold uppercase tracking-widest mb-2">{negocio.nombre}</p>
                <h1 className="font-display font-bold text-2xl text-white mb-2">Lamentamos tu experiencia.</h1>
                <p className="text-brand-gray/55 text-base">¿Podés contarnos qué pasó?</p>
              </div>

              <StarRating value={estrellas} editable={false} size="md" />

              <form onSubmit={handleFeedbackSubmit} className="w-full flex flex-col gap-4">
                <textarea
                  rows={4}
                  placeholder="Tu comentario"
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  className="w-full bg-dark2 border border-white/10 focus:border-primary/40 text-white placeholder-brand-gray/25 rounded-xl px-4 py-3 text-sm outline-none resize-none transition-colors duration-200"
                />
                <input
                  type="email"
                  placeholder="Tu email (opcional, para que podamos contactarte)"
                  value={emailCliente}
                  onChange={(e) => setEmailCliente(e.target.value)}
                  className="w-full bg-dark2 border border-white/10 focus:border-primary/40 text-white placeholder-brand-gray/25 rounded-xl px-4 py-3 text-sm outline-none transition-colors duration-200"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="bg-primary hover:bg-red-600 disabled:opacity-60 text-white font-bold py-4 rounded-xl text-base transition-all duration-200"
                >
                  {sending ? 'Enviando...' : 'Enviar'}
                </button>
              </form>
            </>
          )}

          {step === 'gracias' && (
            <div className="text-center flex flex-col items-center gap-4">
              <span className="text-5xl">🙏</span>
              <h1 className="font-display font-bold text-2xl text-white">Gracias por tu opinión.</h1>
              <p className="text-brand-gray/55 text-base leading-relaxed">
                Vamos a trabajar para mejorar.
              </p>
            </div>
          )}
        </div>
      </div>

      <footer className="flex items-center justify-center gap-2 py-6">
        <img src="/assets/trs-logo-negro.png" alt="TRS" className="h-5 w-auto object-contain" />
        <span className="text-brand-gray/25 text-xs">Desarrollado por TRS Automatizaciones</span>
      </footer>
    </div>
  )
}
