export class RPABot {
  async processInvoice(invoice: any) {
    const data = await this.readInvoice(invoice)
    await this.inputToERP(data)
    const ok = await this.verifyEntry(data)
    return ok
  }
  private async readInvoice(invoice: any) {
    return { number: invoice.number, date: invoice.date, total: invoice.total }
  }
  private async inputToERP(data: any) {
    await new Promise(r => setTimeout(r, 50))
  }
  private async verifyEntry(data: any) {
    return true
  }
}
