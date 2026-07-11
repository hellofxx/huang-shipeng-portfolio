import { profile, heroReadouts, stats } from "../data/content"
import "./Hero.css"

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="hero" id="home">
      {/* Hero Banner Background Image */}
      <div
        className="hero-banner-bg"
        aria-hidden="true"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}hero-banner.jpg)` }}
      />
      <div className="hero-banner-overlay" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-glow-2" aria-hidden="true" />

      {/* Bubble particles */}
      <div className="hero-bubbles" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="hero-bubble"
            style={{
              width: `${30 + Math.random() * 60}px`,
              height: `${30 + Math.random() * 60}px`,
              '--x': `${5 + Math.random() * 90}%`,
              '--delay': `${i * 0.7}s`,
              '--duration': `${8 + Math.random() * 8}s`,
              '--scale': `${0.8 + Math.random() * 0.4}`,
            }}
          />
        ))}
      </div>

      {/* Neural network visualization */}
      <div className="hero-neural" aria-hidden="true">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="hero-neural-layer" style={{ '--x': `${15 + i * 17}%` }}>
            {[...Array(4 + i % 3)].map((_, j) => (
              <span key={j} className="hero-neural-node" style={{ '--y': `${15 + j * 25}%`, '--delay': `${(i + j) * 0.2}s` }} />
            ))}
          </div>
        ))}
        <svg className="hero-neural-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[...Array(4)].map((_, i) => (
            <g key={i}>
              {[...Array(4 + i % 3)].map((_, j) => (
                <line
                  key={j}
                  x1={`${15 + i * 17}`}
                  y1={`${15 + j * 25}`}
                  x2={`${15 + (i + 1) * 17}`}
                  y2={`${15 + (j % (4 + (i + 1) % 3)) * 25}`}
                  stroke="rgba(124,252,0,0.12)"
                  strokeWidth="0.3"
                />
              ))}
            </g>
          ))}
        </svg>
      </div>

      {/* Viewfinder corner brackets */}
      <div className="hero-frame brackets-4" aria-hidden="true">
        <span /><span /><span /><span />
      </div>

      {/* Corner readouts */}
      <div className="hero-readouts" aria-hidden="true">
        <span className="hero-readout hero-readout-tl">
          {heroReadouts[0]}
        </span>
        <span className="hero-readout hero-readout-tr">
          <span className="hero-readout-pulse" /> {heroReadouts[1]}
        </span>
        <span className="hero-readout hero-readout-bl">
          {heroReadouts[2]}
        </span>
        <span className="hero-readout hero-readout-br">
          SYS.v2.0 · 2026
        </span>
      </div>

      {/* Code stream effect - AI researcher touch */}
      <div className="hero-code-stream" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <span key={i} className="hero-code-line" style={{
            '--delay': `${i * 0.3}s`,
            '--left': `${5 + i * 8}%`,
          }}>
            <span className="hero-code-tag">{'{'}</span>
            <span className="hero-code-prop">research</span>
            <span className="hero-code-colon">:</span>
            <span className="hero-code-val">{['spatial', 'embodied', 'vision', 'world_model', 'diffusion', 'data_centric'][i % 6]}</span>
            <span className="hero-code-tag">{'}'}</span>
          </span>
        ))}
      </div>

      <div className="container hero-inner">
        {/* LEFT: Typography */}
        <div className="hero-left">
          <div className="hero-eyebrow eyebrow reveal is-in">
            <span className="accent">●</span>&nbsp; AI RESEARCHER · PORTFOLIO / 2026
          </div>

          <h1 className="hero-title font-display reveal is-in reveal-delay-1" data-text={profile.name}>
            {profile.name}
            <span className="hero-title-en font-display">{profile.nameEn}</span>
          </h1>

          <p className="hero-role">
            {profile.role} <span className="hero-role-x">×</span> {profile.roleEn}
          </p>

          <p className="hero-tagline reveal is-in reveal-delay-2">
            {profile.tagline}
          </p>
          <p className="hero-tagline-en reveal is-in reveal-delay-3">
            {profile.taglineEn}
          </p>

          <div className="hero-actions reveal is-in reveal-delay-3">
            <button className="hero-btn hero-btn-primary" onClick={() => scrollTo("projects")}>
              查看项目 <span>VIEW PROJECTS →</span>
            </button>
            <button className="hero-btn hero-btn-ghost" onClick={() => scrollTo("contact")}>
              联系合作 <span>CONTACT</span>
            </button>
          </div>
        </div>

        {/* RIGHT: Photo + Holographic Card */}
        <div className="hero-right reveal is-in reveal-delay-2">
          <div className="hero-person">
            <div className="hero-person-photo">
              <img
                src={`${import.meta.env.BASE_URL}id-photo.jpg`}
                alt={profile.name}
                className="hero-photo-img"
              />
              <div className="hero-photo-scan" />
              <div className="hero-avatar-grid" />
            </div>
            <div className="hero-person-ring" />
            <div className="hero-person-ring hero-person-ring-2" />
          </div>

          {/* Floating holographic info card */}
          <div className="hero-holo-card">
            <div className="holo-card-header">
              <span className="holo-card-dot" />
              <span>SYSTEM STATUS</span>
            </div>
            <div className="holo-card-stats">
              {stats.slice(0, 3).map((s) => (
                <div className="holo-stat" key={s.label}>
                  <span className="holo-stat-val font-display">{s.value}</span>
                  <span className="holo-stat-label">{s.labelEn}</span>
                </div>
              ))}
            </div>
            <div className="holo-card-skills">
              <span className="holo-skill-tag">AI Perception</span>
              <span className="holo-skill-tag">Full-Stack</span>
              <span className="holo-skill-tag">Algorithms</span>
            </div>
          </div>

          {/* Floating particles */}
          <div className="hero-particles" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="hero-particle" style={{
                '--delay': `${i * 0.4}s`,
                '--x': `${15 + Math.random() * 70}%`,
                '--y': `${10 + Math.random() * 80}%`,
              }} />
            ))}
          </div>
        </div>
      </div>

      <button
        className="hero-scroll"
        onClick={() => scrollTo("about")}
        aria-label="向下滚动"
      >
        <span>SCROLL</span>
        <span className="hero-scroll-line" />
      </button>
    </section>
  )
}
