import type { OrderData } from './types'
import { FIXED_COSTS } from './constants'

export function sanitize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ñ/gi, 'n')
    .replace(/[^a-zA-Z0-9\s,\.\-#\/]/g, '')
}

export function buildWhatsAppMessage(order: OrderData & { items?: Array<{ id: string, name: string, price: number, quantity: number }> }): string {
  const rawPhone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '51944784488'
  const phone = rawPhone.replace(/[^0-9]/g, '')
  const shipping = FIXED_COSTS.internationalShipping.toFixed(2)
  const subtotal = order.subtotal || order.productTotal + FIXED_COSTS.internationalShipping + FIXED_COSTS.serviceFee
  const commission = order.commission || subtotal * 0.05

  const lines: string[] = [
    `🛒 *NUEVO PEDIDO — ${order.country.toUpperCase()}*`,
    `──────────────────────`,
    `📦 *PRODUCTOS:*`,
  ]

  if (order.items && order.items.length > 0) {
    order.items.forEach(item => lines.push(`• ${item.name} (x${item.quantity}): $${(item.price * item.quantity).toFixed(2)} USD`))
  } else {
    lines.push(`• Army Bomb VER.4: $35.00 USD`)
    if (order.cradle) lines.push('• Cradle: $22.00 USD')
    if (order.partsBts) lines.push('• Parts BTS ver.: $13.00 USD')
    if (order.partsArmy) lines.push('• Parts ARMY ver.: $13.00 USD')
  }

  lines.push(
    `──────────────────────`,
    `💰 *DESGLOSE DE PAGO:*`,
    `• Subtotal productos: $${order.productTotal.toFixed(2)} USD`,
    `• Flete internacional: $${shipping} USD`,
    `• Tarifa de gestión: $29.00 USD`,
    `• Comisión pasarela (5%): $${commission.toFixed(2)} USD`,
    `• *TOTAL PARTE 1: $${order.totalPart1.toFixed(2)} USD*`,
    `──────────────────────`,
    `📋 *DATOS DE ENVÍO:*`,
    `• Nombre: ${sanitize(order.firstName)} ${sanitize(order.lastName)}`,
    `• Teléfono: ${sanitize(order.phone)}`,
    `• Dirección: ${sanitize(order.address)}`,
    `• Ciudad: ${sanitize(order.city)}`,
    `• Estado/Prov: ${sanitize(order.state)}`,
    `• Código Postal: ${sanitize(order.postalCode)}`,
    `──────────────────────`,
    `🌐 *CUENTA WEVERSE:*`,
    order.hasAccount
      ? `• Email: ${order.weverseEmail}\n• Password: ${order.weversePassword}`
      : `• Sin cuenta — CREAR CUENTA NUEVA`,
    `──────────────────────`,
    `✅ *CONFIRMACIONES DEL CLIENTE:*`,
    `• Acepta sistema 2 pagos: SÍ`,
    `• Acepta responsabilidad aduanas ${order.country}: SÍ`,
    `• Acepta sin devoluciones: SÍ`,
    `──────────────────────`,
    `🤖 armybombbts.com | Powered by Ravehub`
  )

  const message = lines.join('\n')
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}