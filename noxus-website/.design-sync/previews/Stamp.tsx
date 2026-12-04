import { Stamp } from 'noxus-website'

// Every dated thing on the site renders through Stamp, so a date never appears
// without its visible "last updated" framing.
export const Default = () => <Stamp date="2026-07-02" />
