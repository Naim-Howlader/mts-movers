/** Client-side demo booking reference — not a real booking ID. */

export function generateDemoReference() {
  const year = new Date().getFullYear()
  const seq = String(Math.floor(Math.random() * 90000) + 10000)
  return `MTS-DEMO-${year}-${seq}`
}
