import { useEffect, useRef, useState } from 'react'
import { download, ensureFonts, slug, toBlob, toJpegUnder, type Surface } from './engine'
import { drawSporeloCard, SPORELO_H, SPORELO_W } from './sporeloCard'
import { drawCharacterSheet, SHEET_H, SHEET_W } from './characterSheetCard'
import {
  COVER,
  COVER_MAX_BYTES,
  COVER_TEMPLATES,
  drawPlaylistCover,
  type CoverTemplate,
} from './playlistCover'
import { sampleCharacterSheet, sampleSporelo } from './samples'
import './CardLab.css'

// The card lab.
//
// Three interactions on this site end in a generated image and none of the three has its
// quiz, allocator or form built yet. This page renders the CARDS at full size from sample
// data so the layouts can be judged, and downloaded, and looked at on a phone, before a
// single authored string exists. Judging a share card from a description is how you find
// out it does not work after writing 300 lines of copy for it.
//
// Everything on this page is placeholder content. See samples.ts.

function CardFrame({
  title,
  note,
  width,
  height,
  draw,
  filename,
  jpeg,
  pageOnly,
  deps = [],
}: {
  title: string
  note: string
  width: number
  height: number
  draw: () => Surface
  filename: string
  jpeg?: boolean
  /** Fields the generator produces that deliberately do NOT go on the card. Listed here so
   *  the split is visible while judging: cut from the artefact, shown on the results page. */
  pageOnly?: { label: string; value: string }[]
  deps?: unknown[]
}) {
  const host = useRef<HTMLDivElement>(null)
  const surface = useRef<Surface | null>(null)
  const [bytes, setBytes] = useState<number | null>(null)

  useEffect(() => {
    let live = true
    ensureFonts().then(async () => {
      if (!live || !host.current) return
      const s = draw()
      surface.current = s
      host.current.replaceChildren(s.canvas)
      const blob = jpeg
        ? await toJpegUnder(s.canvas, COVER_MAX_BYTES)
        : await toBlob(s.canvas, 'image/png')
      if (live) setBytes(blob.size)
    })
    return () => {
      live = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  const onDownload = async () => {
    const s = surface.current
    if (!s) return
    const blob = jpeg
      ? await toJpegUnder(s.canvas, COVER_MAX_BYTES)
      : await toBlob(s.canvas, 'image/png')
    download(blob, filename)
  }

  return (
    <figure className="cardlab__item">
      <div
        className="cardlab__frame"
        ref={host}
        style={{ aspectRatio: `${width} / ${height}` }}
      />
      <figcaption>
        <strong>{title}</strong>
        <span className="cardlab__meta">
          {width} x {height}
          {bytes != null ? ` / ${Math.round(bytes / 1024)}KB` : ''}
        </span>
        <p>{note}</p>
        <button className="btn" type="button" onClick={onDownload}>
          Download
        </button>
        {pageOnly && pageOnly.length > 0 && (
          <div className="cardlab__page">
            <span className="cardlab__meta">On the page, not the card</span>
            <dl>
              {pageOnly.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </figcaption>
    </figure>
  )
}

export function CardLab() {
  const [name, setName] = useState('Late Shift Drive Home')
  const [vibe, setVibe] = useState('nocturnal, no talking')

  return (
    <div className="cardlab">
      <p className="cardlab__warning">
        Every word on these cards is placeholder text, not Moses' writing. This page exists
        to judge the layouts at full size before the questions, the naming fragments and the
        trope pool are written. The card carries the result; anything that comments on the
        result is listed under each card and belongs on the results page instead.
      </p>

      <h3>Sporelo player card</h3>
      <div className="cardlab__row">
        <CardFrame
          title="Sporelo player card"
          note="Name, the eight numbers, and the one figure you cannot work out yourself. Nothing that comments on the build."
          width={SPORELO_W}
          height={SPORELO_H}
          filename="sporelo-card.png"
          draw={() => drawSporeloCard(sampleSporelo)}
          pageOnly={[
            { label: 'Overall note', value: sampleSporelo.overallNote },
            { label: 'The tell', value: sampleSporelo.tell },
            { label: 'The bag', value: sampleSporelo.bag.join(' / ') },
          ]}
        />
        <CardFrame
          title="Anime character sheet"
          note="Archetype, role, the contradiction, the grid. The grid gets the space the prose used to take."
          width={SHEET_W}
          height={SHEET_H}
          filename="character-sheet.png"
          draw={() => drawCharacterSheet(sampleCharacterSheet)}
          pageOnly={[
            { label: 'The sting', value: sampleCharacterSheet.sting },
            {
              label: 'Watch next',
              value: `${sampleCharacterSheet.prescription.title}. ${sampleCharacterSheet.prescription.line}`,
            },
          ]}
        />
      </div>

      <h3>Playlist covers</h3>
      <div className="cardlab__controls">
        <label>
          Playlist name
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
        </label>
        <label>
          Vibe
          <input value={vibe} onChange={(e) => setVibe(e.target.value)} maxLength={40} />
        </label>
      </div>
      <div className="cardlab__row cardlab__row--covers">
        {COVER_TEMPLATES.map((t: CoverTemplate) => (
          <CardFrame
            key={t}
            title={t}
            note="JPEG, kept under 256KB so Spotify accepts the upload."
            width={COVER}
            height={COVER}
            jpeg
            filename={`${slug(name, 'playlist')}-${t}.jpg`}
            draw={() => drawPlaylistCover({ name, vibe, template: t })}
            deps={[name, vibe, t]}
          />
        ))}
      </div>
    </div>
  )
}
