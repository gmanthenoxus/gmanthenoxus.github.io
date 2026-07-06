import { Header } from './components/Header'
import { IdentityHero } from './components/IdentityHero'
import { NowBlock } from './components/NowBlock'
import { BuildLog } from './components/BuildLog'
import { CTAFooter } from './components/CTAFooter'

// Single-scroll status page, section order fixed by ARCHITECTURE.
export default function App() {
  return (
    <>
      <Header />
      <main>
        <IdentityHero />
        <NowBlock />
        <BuildLog />
      </main>
      <CTAFooter />
    </>
  )
}
