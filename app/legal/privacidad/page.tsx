import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de privacidad | Army Bomb BTS',
  description: 'Conoce cómo tratamos tus datos personales al comprar o contactar con Army Bomb BTS.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://armybombbts.com'}/legal/privacidad`
  }
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-20">
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[color:var(--accent-purple)]">Política de privacidad</p>
          <h1 className="mt-3 text-4xl font-bold" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
            Protección y uso de tus datos
          </h1>
          <p className="mt-4 text-[color:var(--text-secondary)]">
            Recopilamos únicamente la información necesaria para gestionar tu pedido y la comunicación por WhatsApp.
          </p>
        </div>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">1. Información recopilada</h2>
          <p className="text-[color:var(--text-secondary)]">
            Recopilamos datos de contacto, país de destino, información de envío y detalles de la compra para coordinar la gestión del pedido.
          </p>
        </section>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">2. Uso de tus datos</h2>
          <p className="text-[color:var(--text-secondary)]">
            Utilizamos tus datos únicamente para tramitar la compra, responder consultas y enviar actualizaciones del pedido.
          </p>
        </section>

        <section className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] p-8 space-y-4">
          <h2 className="text-2xl font-semibold">3. Compartición</h2>
          <p className="text-[color:var(--text-secondary)]">
            No vendemos ni compartimos tus datos con terceros para fines comerciales. Solo podemos compartirlos con proveedores logísticos o de pago cuando sea estrictamente necesario.
          </p>
        </section>

        <Link href="/" className="inline-flex items-center text-[color:var(--accent-gold)] hover:underline">
          Volver al inicio
        </Link>
      </div>
    </main>
  )
}
