import { useEffect, useRef, useState } from 'react'
import { download, ensureFonts, slug, toBlob, type Surface } from '../../cards/engine'

export const CARD_URL = 'gmanthenoxus.github.io'

/** For a result's heading: takes the focus, and brings the top of the result back if the last
    tap was further down the page. */
export function landed(el: HTMLElement | null) {
  if (!el) return
  el.focus({ preventScroll: true })
  const toy = el.closest('.toy')
  if (toy && toy.getBoundingClientRect().top < 0) toy.scrollIntoView()
}

/** A finished card with its download button. The picture on screen is the file you save. */
export function CardImage({ draw, label, file }: { draw: () => Surface; label: string; file: string }) {
  const holder = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement | null>(null)
  const [state, setState] = useState<'idle' | 'saved' | 'failed'>('idle')

  useEffect(() => {
    let live = true
    const paint = () => {
      if (!live || !holder.current) return
      const surface = draw()
      surface.canvas.setAttribute('role', 'img')
      surface.canvas.setAttribute('aria-label', label)
      holder.current.replaceChildren(surface.canvas)
      canvas.current = surface.canvas
    }
    // Text drawn before the site's fonts arrive comes out in the wrong one.
    ensureFonts().then(paint, paint)
    return () => {
      live = false
    }
  }, [draw, label])

  async function save() {
    if (!canvas.current) return
    try {
      download(await toBlob(canvas.current, 'image/png'), `${slug(file, 'card')}.png`)
      setState('saved')
    } catch {
      setState('failed')
    }
  }

  return (
    <div className="card-image">
      <div ref={holder} />
      <button type="button" className="btn" onClick={save}>
        {state === 'saved' ? 'Saved' : 'Download the card'}
      </button>
      {state === 'failed' && <p role="alert">That didn't save. Try again.</p>}
    </div>
  )
}
