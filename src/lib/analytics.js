// GoatCounter site code: the subdomain chosen at https://www.goatcounter.com/.
// Example: 'pluuvv' loads https://pluuvv.goatcounter.com/count.
// Leave empty to keep analytics off.
const GOATCOUNTER_CODE = 'yanu'

let loaded = false

export function initAnalytics() {
  if (loaded || !GOATCOUNTER_CODE || import.meta.env.DEV) return
  loaded = true

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://gc.zgo.at/count.js'
  script.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`
  document.head.appendChild(script)
}
