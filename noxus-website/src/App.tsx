import { useEffect, useState } from 'react'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { ComponentsPage } from './pages/ComponentsPage'
import { CardsPage } from './pages/CardsPage'
import { BuildsIndex } from './pages/BuildsIndex'
import { BuildPage } from './pages/BuildPage'
import { LanesIndex } from './pages/LanesIndex'
import { LanePage } from './pages/LanePage'
import { WritingIndex } from './pages/WritingIndex'
import { PostPage } from './pages/PostPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'

// Hash routing rather than a router library. GitHub Pages serves static files with no
// rewrite rules, so a path-based router 404s on refresh unless every route has its own
// HTML file. Hash routes always resolve to index.html. Small site, no dependency.

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash || '#/')
  useEffect(() => {
    const onChange = () => {
      setRoute(window.location.hash || '#/')
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

// Routes that exist. Anything else renders the honest not-built page rather than a
// blank screen or a fake 404: this site is unfinished on purpose and says so.
function Page({ route }: { route: string }) {
  if (route === '#/' || route === '') return <Home />
  if (route.startsWith('#/components')) return <ComponentsPage />
  if (route.startsWith('#/cards')) return <CardsPage />

  // #/builds/<slug> before #/builds, so the index does not swallow the case studies.
  const build = route.match(/^#\/builds\/(.+)$/)
  if (build) return <BuildPage slug={build[1]} />
  if (route.startsWith('#/builds')) return <BuildsIndex />

  const lane = route.match(/^#\/lanes\/(.+)$/)
  if (lane) return <LanePage slug={lane[1]} />
  if (route.startsWith('#/lanes')) return <LanesIndex />

  const post = route.match(/^#\/writing\/(.+)$/)
  if (post) return <PostPage slug={post[1]} />
  if (route.startsWith('#/writing')) return <WritingIndex />

  if (route.startsWith('#/about')) return <AboutPage />
  if (route.startsWith('#/contact')) return <ContactPage />

  return <NotBuilt route={route} />
}

function NotBuilt({ route }: { route: string }) {
  const name = route.replace('#/', '').split('/')[0] || 'that'
  return (
    <div className="wrap">
      <section className="section" style={{ borderTop: 0 }}>
        <h2>Not built yet</h2>
        <p className="lede" style={{ marginTop: 14 }}>
          The <strong>{name}</strong> section is on the plan and is not finished. Rather
          than show you a placeholder pretending otherwise, here is the honest state.
        </p>
        <p style={{ marginTop: 18 }}>
          <a className="btn btn--primary" href="#/">
            Back to the start
          </a>
        </p>
      </section>
    </div>
  )
}

export default function App() {
  const route = useHashRoute()
  return (
    <>
      <Nav route={route} />
      <main>
        <Page route={route} />
      </main>
      <Footer />
    </>
  )
}
