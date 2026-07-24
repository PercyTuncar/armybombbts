import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de devoluciones | Army Bomb BTS',
  description: 'Información sobre devoluciones, daños en envío y condiciones de reembolso para pedidos de Army Bomb BTS.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'}/legal/devoluciones`
  }
}

export default function ReturnsPage() {
  return (
    <main className="min-h-screen px-6 py-20">
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[color:var(--accent-pink)]">Política de devoluciones</p>
          <h1 className="mt-3 text-4xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            Devoluciones y casos especiales
          </h1>
          <p className="mt-4 text-[color:var(--text-secondary)]">
            Debido a la naturaleza del producto y a la logística internacional, las devoluciones están sujetas a revisión previa.
          </p>
        </div>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">1. Condiciones generales</h2>
          <p className="text-[color:var(--text-secondary)]">
            El servicio no contempla devoluciones por arrepentimiento una vez completado el pedido y el envío internacional ha sido iniciado.
          </p>
        </section>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">2. Daños o problemas de envío</h2>
          <p className="text-[color:var(--text-secondary)]">
            Si el producto llega dañado o con problemas visibles, se deberá reportar dentro de las 48 horas posteriores a la entrega, con fotos del paquete y del producto.
          </p>
        </section>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">3. Contacto</h2>
          <p className="text-[color:var(--text-secondary)]">
            Para solicitar revisión de un caso, escríbenos por WhatsApp o a través del formulario del sitio.
          </p>
        </section>

        <Link href="/" className="inline-flex items-center text-[color:var(--accent-gold)] hover:underline">
          Volver al inicio
        </Link>
      </div>
    </main>
  )
}
