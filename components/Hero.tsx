import { caseFonts } from '@/lib/caseFonts'
import HeroGallery from './HeroGallery'

export default function Hero() {
  return (
    <section id="hero" className={caseFonts}>
      <h1 className="hero-headline">Folde Studio.</h1>

      <div className="hero-bottom">
        <div className="hero-bottom-left">
          <div className="hero-who-label">
            <span className="hero-who-dot" aria-hidden="true" />
            <span className="hero-who-text">Who we are</span>
            <div className="hero-who-line" />
          </div>
          <p className="hero-desc">
            Folde is a brand and digital product studio. We turn big ideas and vibe-coded products into brands, websites and apps people understand and trust.
          </p>
          <div className="hero-ctas">
            <a href="#work" className="hero-btn-primary">See Our Work</a>
            <a href="/contact" className="hero-btn-secondary">Start a Project</a>
          </div>
        </div>

        <div className="hero-bottom-right">
          <HeroGallery />
        </div>
      </div>

      <div className="hero-scroll-vertical">
        <span className="hero-scroll-text">Scroll to explore</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}
