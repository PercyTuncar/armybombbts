import type { OrderData } from './types'
import { calculateOrderTotal, FIXED_COSTS } from './constants'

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
  const subtotal = order.subtotal || calculateOrderTotal(order.productTotal, order.country || 'other')
  const commission = order.commission || (order.country === 'peru' ? 0 : subtotal * 0.05)
  const totalPart1 = order.totalPart1 || calculateOrderTotal(order.productTotal, order.country || 'other')
  const formatUsdAndPen = (amount: number) => {
    if (order.country === 'peru') {
      const penAmount = Math.round(amount * 3.4)
      return `$${amount.toFixed(2)} USD / S/ ${penAmount} PEN`
    }
    return `$${amount.toFixed(2)} USD`
  }

  const lines: string[] = [
    `🛒 *NUEVO PEDIDO — ${order.country.toUpperCase()}*`,
    `──────────────────────`,
    `📦 *PRODUCTOS:*`,
  ]

  if (order.items && order.items.length > 0) {
    order.items.forEach(item => {
      const amount = item.price * item.quantity
      lines.push(`• ${item.name} (x${item.quantity}): ${formatUsdAndPen(amount)}`)
    })
  } else {
    lines.push(`• Army Bomb VER.4: ${formatUsdAndPen(205.5)}`)
    if (order.cradle) lines.push(`• Cradle: ${formatUsdAndPen(22)}`)
    if (order.partsBts) lines.push(`• Parts BTS ver.: ${formatUsdAndPen(13)}`)
    if (order.partsArmy) lines.push(`• Parts ARMY ver.: ${formatUsdAndPen(13)}`)
  }

  lines.push(
    `──────────────────────`,
    `💰 *DESGLOSE DE PAGO:*`,
    `• Subtotal productos: ${formatUsdAndPen(order.productTotal)}`,
    `• Flete internacional: ${formatUsdAndPen(Number(shipping))}`,
    `• Tarifa de gestión: ${formatUsdAndPen(FIXED_COSTS.serviceFee)}`,
    `• Comisión pasarela (5%): ${formatUsdAndPen(commission)}`,
    `• *TOTAL PARTE 1: ${formatUsdAndPen(totalPart1)}*`,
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