import { RPABot } from './RPABot'
export async function runInvoiceAutomation(): Promise<boolean> {
  const bot = new RPABot()
  const invoice = { number: 'INV-1001', date: '2026-01-01', total: 123.45 }
  const res = await bot.processInvoice(invoice)
  return !!res
}
