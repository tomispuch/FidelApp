import { useRef } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { useAuth } from '../../context/AuthContext'
import AppLayout from '../../components/AppLayout'

export default function QRPage() {
  const { negocio_id } = useAuth()
  const canvasRef = useRef(null)
  const qrUrl = `${window.location.origin}/r/${negocio_id}`

  function downloadQR() {
    const canvas = document.getElementById('qr-canvas')?.querySelector('canvas')
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = url
    a.download = 'fidelapp-qr.png'
    a.click()
  }

  return (
    <AppLayout>
      <h1 className="font-display font-bold text-3xl text-white mb-2">Mi QR</h1>
      <p className="text-brand-gray/40 text-sm mb-10">Compartí este QR para recibir opiniones de tus clientes.</p>

      <div className="max-w-sm">
        <div
          id="qr-canvas"
          className="bg-white rounded-2xl p-6 flex items-center justify-center mb-6"
        >
          <QRCodeCanvas
            value={qrUrl}
            size={220}
            bgColor="#ffffff"
            fgColor="#070708"
            level="H"
            includeMargin={false}
          />
        </div>

        <p className="text-brand-gray/40 text-xs font-mono break-all mb-6 bg-dark2 border border-white/5 rounded-xl px-4 py-3">
          {qrUrl}
        </p>

        <button
          onClick={downloadQR}
          className="w-full bg-primary hover:bg-red-600 text-white font-bold py-4 rounded-xl text-base transition-all duration-200 hover:shadow-lg hover:shadow-primary/30"
        >
          Descargar PNG
        </button>
      </div>
    </AppLayout>
  )
}
