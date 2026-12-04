import { useCallback, useEffect, useRef, useState } from 'react'
import './PlaylistCover.css'
import {
  COVER,
  COVER_MAX_BYTES,
  COVER_TEMPLATES,
  drawPlaylistCover,
  type CoverTemplate,
} from '../cards/playlistCover'
import { download, ensureFonts, slug, toJpegUnder } from '../cards/engine'

// The music lane's interaction, and the one with the best distribution on the site: the
// artifact does not get posted once, it lives inside someone's Spotify where every
// friend who opens that playlist sees it.
//
// No Spotify API, no auth, no account. The visitor uploads it themselves, which also
// means there is nothing to break when an API changes.
//
// 2026-12-04: rewired from the throwaway `lib/playlistCover` to the real `cards/` engine.
// Two implementations existed in parallel and the LIVE lane was using the weaker one:
// generated colour that could fail contrast, five ad-hoc geometry variants, no shared
// text engine. `cards/` has authored contrast-checked palettes and is what the Sporelo
// card and character sheet already build on. `lib/canvasKit.ts` and `lib/playlistCover.ts`
// are now unreferenced and listed for deletion in PROGRESS.md.

export function PlaylistCover() {
  const holderRef = useRef<HTMLDivElement>(null)
  const surfaceRef = useRef<HTMLCanvasElement | null>(null)
  const [name, setName] = useState('')
  const [vibe, setVibe] = useState('')
  const [template, setTemplate] = useState<CoverTemplate | 'auto'>('auto')
  const [fontsReady, setFontsReady] = useState(false)
  const [saved, setSaved] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Canvas does not wait for webfonts. Draw before they load and the text silently
  // renders in a fallback face, which looks fine locally (font already cached) and
  // wrong for a first-time visitor.
  useEffect(() => {
    let live = true
    ensureFonts()
      .then(() => live && setFontsReady(true))
      .catch(() => live && setFontsReady(true)) // a fallback face beats no cover at all
    return () => {
      live = false
    }
  }, [])

  const render = useCallback(() => {
    const holder = holderRef.current
    if (!holder || !fontsReady) return
    const surface = drawPlaylistCover({ name, vibe, template })
    surface.canvas.className = 'cover__canvas'
    surface.canvas.setAttribute('role', 'img')
    surface.canvas.setAttribute(
      'aria-label',
      name ? `Generated cover for ${name}` : 'Generated playlist cover preview',
    )
    holder.replaceChildren(surface.canvas)
    surfaceRef.current = surface.canvas
  }, [name, vibe, template, fontsReady])

  useEffect(() => {
    render()
  }, [render])

  async function save() {
    const canvas = surfaceRef.current
    if (!canvas) return
    setError(null)
    try {
      // Size is checked, not assumed: Spotify rejects oversized covers.
      const blob = await toJpegUnder(canvas, COVER_MAX_BYTES)
      download(blob, `${slug(name, 'cover')}-cover.jpg`)
      setSaved(`${Math.round(blob.size / 1024)}KB`)
      window.setTimeout(() => setSaved(null), 2600)
    } catch {
      setError('Could not save that one. Try a shorter name.')
    }
  }

  return (
    <div className="cover" data-lane="music">
      <div className="cover__head">
        <h3>Make a playlist cover</h3>
        <p>
          Name it, say the vibe, download the square and put it on your own playlist.
        </p>
      </div>

      <div className="cover__body">
        <div className="cover__controls">
          <label className="cover__field">
            <span className="mono">Playlist name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="late shift"
              maxLength={48}
              autoComplete="off"
            />
          </label>

          <label className="cover__field">
            <span className="mono">The vibe, a couple of words</span>
            <input
              type="text"
              value={vibe}
              onChange={(e) => setVibe(e.target.value)}
              placeholder="slow, heavy, 2am"
              maxLength={40}
              autoComplete="off"
            />
          </label>

          <fieldset className="cover__templates">
            <legend className="mono">Layout</legend>
            <div className="cover__chips">
              {(['auto', ...COVER_TEMPLATES] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`cover__chip ${template === t ? 'is-on' : ''}`}
                  aria-pressed={template === t}
                  onClick={() => setTemplate(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="cover__actions">
            <button type="button" className="btn btn--primary" onClick={save}>
              {saved ? `Saved, ${saved}` : 'Download'}
            </button>
          </div>

          {error && <p className="cover__error">{error}</p>}

          <p className="mono cover__note">
            {COVER} by {COVER}, JPEG. Nothing is uploaded anywhere: the file is made in
            your browser and saved to your device.
          </p>
        </div>

        <div className="cover__preview" ref={holderRef} />
      </div>
    </div>
  )
}
