import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_INFO } from '../../../lib/constants'

export const metadata: Metadata = {
  title: 'Términos y condiciones | Army Bomb BTS',
  description: 'Conoce los términos de compra, pago y entrega del servicio de Personal Shopper Army Bomb BTS.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'}/legal/terminos`
  }
}

export default function TermsPage() {
  return (
    <main className="min-h-screen px-6 py-20">
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[color:var(--accent-gold)]">Términos y condiciones</p>
          <h1 className="mt-3 text-4xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            Condiciones del servicio de compra y envío
          </h1>
          <p className="mt-4 text-[color:var(--text-secondary)]">
            Al usar nuestro servicio de Personal Shopper para el Army Bomb BTS Ver.4 aceptas estas condiciones generales de compra, pago y entrega.
          </p>
        </div>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">1. Servicio ofrecido</h2>
          <p className="text-[color:var(--text-secondary)]">
            Operamos como un servicio independiente de gestión de compras para adquirir el Army Bomb BTS Ver.4 desde Weverse y enviarlo a Perú, Chile, Colombia y Argentina.
          </p>
        </section>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">2. Precio y pagos</h2>
          <p className="text-[color:var(--text-secondary)]">
            El precio base del producto es $205.50 USD. Para Perú el total queda en ese valor; para Chile, Colombia y Argentina se agregan flete internacional, tarifa de gestión y comisión de pasarela según el cálculo vigente del sitio.
          </p>
        </section>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">3. Entrega y aduanas</h2>
          <p className="text-[color:var(--text-secondary)]">
            Los envíos se gestionan vía DHL Express. El cliente es responsable de los impuestos o aranceles que DHL pueda cobrar al momento de la entrega, según la normativa local.
          </p>
        </section>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">4. Contacto</h2>
          <p className="text-[color:var(--text-secondary)]">
            Cualquier duda puede enviarse por WhatsApp a {SITE_INFO.whatsapp} o mediante el formulario del sitio.
          </p>
        </section>

        <Link href="/" className="inline-flex items-center text-[color:var(--accent-gold)] hover:underline">
          Volver al inicio
        </Link>
      </div>
    </main>
  )
}
