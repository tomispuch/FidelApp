const base = import.meta.env.VITE_N8N_WEBHOOK_BASE_URL

export function webhookEscaneo(negocio_id) {
  fetch(`${base}/webhook/fidelapp/escaneo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ negocio_id }),
  }).catch(() => {})
}

export function webhookDerivacion({ negocio_id, estrellas }) {
  fetch(`${base}/webhook/fidelapp/derivacion`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ negocio_id, estrellas }),
  }).catch(() => {})
}

export function webhookFeedback({ negocio_id, estrellas, comentario, email_cliente }) {
  fetch(`${base}/webhook/fidelapp/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ negocio_id, estrellas, comentario, email_cliente }),
  }).catch(() => {})
}

export function webhookOnboarding({ negocio_id, email_duenio, nombre_negocio, password_temporal }) {
  fetch(`${base}/webhook/fidelapp/onboarding`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ negocio_id, email_duenio, nombre_negocio, password_temporal }),
  }).catch(() => {})
}
