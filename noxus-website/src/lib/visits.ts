// Visit counting through GoatCounter. The code is the first part of the GoatCounter
// address (https://<code>.goatcounter.com). It is public, not a secret.
// Empty means counting is off: no script loads and /contact does not mention it.
const GOATCOUNTER_CODE: string = 'thisisnoxus'

export const countsVisits = GOATCOUNTER_CODE !== ''

type GoatCounter = {
  no_onload: boolean
  count?: (vars: { path: string }) => void
}

declare global {
  interface Window {
    goatcounter?: GoatCounter
  }
}

export function startCounting() {
  if (!countsVisits) return

  // GoatCounter's own count on load leaves out the hash, which is where this site keeps
  // its routes, so every page would show up as "/". Count by hand instead.
  const settings: GoatCounter = { no_onload: true }
  window.goatcounter = settings

  // The script loads after the page does. Views made before it is ready wait here, so
  // the page someone landed on is not lost if they click away quickly.
  const waiting: string[] = []

  const send = () => {
    const goat = window.goatcounter
    if (!goat?.count) return
    for (const path of waiting.splice(0)) goat.count({ path })
  }

  const visit = () => {
    // search holds ?from=..., the part of a link that says where someone came from.
    waiting.push(location.pathname + location.search + location.hash)
    send()
  }

  visit()
  window.addEventListener('hashchange', visit)

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://gc.zgo.at/count.js'
  script.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`
  script.addEventListener('load', send)
  document.head.append(script)
}
