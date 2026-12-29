// The clock behind every report's reveal. The whole picture is a pure function of one
// number, `t` (ms since it started), which is what makes it skippable, replayable and
// instant with motion turned off: each of those is just a different t.

import { useEffect, useState } from 'react'

export function useReveal(end: number) {
  const [t, setT] = useState(0)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (run === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setT(Infinity)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      // max, not set: skipping jumps t to the end and a late frame must not undo it.
      setT((prev) => Math.max(prev, now - start))
      if (now - start < end) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [run, end])

  return {
    t,
    play: () => {
      setT(0)
      setRun((n) => n + 1)
    },
    skip: () => setT(Infinity),
    reset: () => {
      setRun(0)
      setT(0)
    },
  }
}
