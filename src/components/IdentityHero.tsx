import './IdentityHero.css'

// Identity-first, first person, no metrics (SCOPE feature 1).
export function IdentityHero() {
  return (
    <section className="section hero">
      <h1>
        I'm Moses Gana.
        <br />
        Online, I'm <span className="hero__accent">Noxus</span>.
      </h1>
      <p>
        I'm a multi-passionate builder based in the UK. I take the stuff I
        already love (sport, games, anime, music, sneakers, fitness, tech) and
        turn it into tools people can actually use.
      </p>
      <p>
        Nothing I have built has shipped yet, and this page is honest about
        that. No progress bars, no project counts. Just who I am, what I'm
        working on right now, and how it's really going.
      </p>
    </section>
  )
}
