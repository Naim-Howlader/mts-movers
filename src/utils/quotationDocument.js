import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

/**
 * Capture the on-page invoice element and download a real PDF file.
 * Fits the quotation onto a single A4 page to avoid duplicated footer/notes.
 */
export async function downloadQuotationInvoice({ reference, invoiceElement }) {
  if (!invoiceElement) {
    throw new Error('Invoice element not found')
  }

  if (document.fonts?.ready) {
    await document.fonts.ready
  }

  const canvas = await html2canvas(invoiceElement, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff',
    logging: false,
    imageTimeout: 15000,
  })

  const imgData = canvas.toDataURL('image/jpeg', 0.95)
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 8
  const maxWidth = pageWidth - margin * 2
  const maxHeight = pageHeight - margin * 2

  // Scale invoice to fit entirely on one A4 page (no overlap / duplicate sections)
  let renderWidth = maxWidth
  let renderHeight = (canvas.height * renderWidth) / canvas.width

  if (renderHeight > maxHeight) {
    const scale = maxHeight / renderHeight
    renderHeight = maxHeight
    renderWidth = renderWidth * scale
  }

  const x = margin + (maxWidth - renderWidth) / 2
  const y = margin

  pdf.addImage(imgData, 'JPEG', x, y, renderWidth, renderHeight)

  const fileName = `${reference || 'MTS-DEMO-QUOTE'}.pdf`
  pdf.save(fileName)
}
