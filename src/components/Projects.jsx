import { projects } from "../data/content"
import { useReveal } from "../hooks/useReveal"
import "./Projects.css"

function ProjectVisual({ category, accent, index }) {
  const filterId = `glow-${index}`
  if (category === "research") {
    return (
      <svg className="project-svg" viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <rect x="50" y="40" width="80" height="200" rx="4" fill="rgba(124,252,0,0.05)" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/>
        <rect x="60" y="55" width="60" height="35" rx="2" fill="rgba(124,252,0,0.08)" stroke="rgba(124,252,0,0.2)" strokeWidth="1"/>
        <circle cx="90" cy="72" r="8" fill="none" stroke="rgba(124,252,0,0.5)" strokeWidth="1.5" filter={`url(#${filterId})`}/>
        <circle cx="90" cy="72" r="3" fill="#7CFC00" filter={`url(#${filterId})`}/>
        <path d="M130 220 Q200 80 270 220" stroke="#7CFC00" strokeWidth="1.5" fill="none" strokeDasharray="4 3" opacity="0.5" filter={`url(#${filterId})`}/>
        <path d="M130 200 Q200 100 270 200" stroke="#7CFC00" strokeWidth="1.5" fill="none" strokeDasharray="4 3" opacity="0.4"/>
        <path d="M130 180 Q200 120 270 180" stroke="#7CFC00" strokeWidth="1" fill="none" strokeDasharray="4 3" opacity="0.3"/>
        <path d="M130 240 Q200 60 270 240" stroke="rgba(124,252,0,0.4)" strokeWidth="1" fill="none" strokeDasharray="6 4" opacity="0.3"/>
        <rect x="270" y="140" width="80" height="100" rx="4" fill="rgba(124,252,0,0.08)" stroke="rgba(124,252,0,0.35)" strokeWidth="1"/>
        <rect x="280" y="155" width="60" height="30" rx="2" fill="rgba(124,252,0,0.12)" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/>
        <circle cx="310" cy="170" r="12" fill="none" stroke="#7CFC00" strokeWidth="1.5" strokeDasharray="3 2" filter={`url(#${filterId})`}/>
        <circle cx="310" cy="170" r="4" fill="#7CFC00" opacity="0.8" filter={`url(#${filterId})`}/>
        <path d="M280 200 L340 200" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/>
        <path d="M285 210 L335 210" stroke="rgba(124,252,0,0.2)" strokeWidth="1"/>
        <path d="M290 220 L330 220" stroke="rgba(124,252,0,0.15)" strokeWidth="1"/>
        <rect x="160" y="50" width="80" height="50" rx="2" fill="rgba(124,252,0,0.03)" stroke="rgba(124,252,0,0.15)" strokeWidth="1" strokeDasharray="3 3"/>
        <text x="200" y="70" textAnchor="middle" fill="rgba(124,252,0,0.4)" fontSize="8" fontFamily="monospace" letterSpacing="2">OCCLUDED</text>
        <text x="200" y="85" textAnchor="middle" fill="rgba(124,252,0,0.3)" fontSize="7" fontFamily="monospace" letterSpacing="1">ZONE</text>
        {accent && <circle cx="310" cy="170" r="18" fill="none" stroke="rgba(124,252,0,0.2)" strokeWidth="1" strokeDasharray="2 4"><animate attributeName="r" values="14;22;14" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite"/></circle>}
        {[...Array(8)].map((_, i) => (<circle key={i} cx={60 + ((i*37+13)%280)} cy={30 + ((i*53+17)%220)} r="1" fill="#7CFC00" opacity={0.2 + (i%4)*0.08}/>))}
      </svg>
    )
  }
  if (category === "competition") {
    return (
      <svg className="project-svg" viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id={filterId}><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect x="30" y="60" width="340" height="160" rx="4" fill="rgba(124,252,0,0.04)" stroke="rgba(124,252,0,0.25)" strokeWidth="1"/>
        <line x1="200" y1="60" x2="200" y2="220" stroke="rgba(124,252,0,0.15)" strokeWidth="1" strokeDasharray="4 4"/>
        <circle cx="200" cy="140" r="30" fill="none" stroke="rgba(124,252,0,0.2)" strokeWidth="1"/>
        <circle cx="200" cy="140" r="8" fill="none" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/>
        <rect x="30" y="120" width="30" height="40" rx="2" fill="rgba(124,252,0,0.08)" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/>
        <rect x="340" y="120" width="30" height="40" rx="2" fill="rgba(124,252,0,0.08)" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/>
        <circle cx="75" cy="110" r="6" fill="rgba(124,252,0,0.6)" filter={`url(#${filterId})`}/>
        <circle cx="75" cy="110" r="3" fill="#7CFC00"/>
        <path d="M81 110 Q120 90 160 130 Q180 150 200 140" stroke="#7CFC00" strokeWidth="1.5" fill="none" strokeDasharray="3 2" opacity="0.6" filter={`url(#${filterId})`}/>
        <circle cx="75" cy="170" r="6" fill="rgba(124,252,0,0.4)" filter={`url(#${filterId})`}/>
        <path d="M81 170 Q130 180 170 150 Q190 140 200 140" stroke="rgba(124,252,0,0.5)" strokeWidth="1" fill="none" strokeDasharray="3 2" opacity="0.4"/>
        <circle cx="325" cy="110" r="6" fill="rgba(124,252,0,0.4)"/>
        <circle cx="325" cy="170" r="6" fill="rgba(124,252,0,0.6)" filter={`url(#${filterId})`}/>
        <path d="M319 170 Q280 190 240 150 Q220 130 200 140" stroke="#7CFC00" strokeWidth="1.5" fill="none" strokeDasharray="3 2" opacity="0.6" filter={`url(#${filterId})`}/>
        <circle cx="140" cy="100" r="4" fill="#7CFC00" opacity="0.3"><animate attributeName="cx" values="140;200;260;200;140" dur="6s" repeatCount="indefinite"/><animate attributeName="cy" values="100;140;100;180;100" dur="6s" repeatCount="indefinite"/></circle>
        <path d="M60 60 L60 40" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/><path d="M340 60 L340 40" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/>
        <path d="M60 220 L60 240" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/><path d="M340 220 L340 240" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/>
        <text x="200" y="35" textAnchor="middle" fill="rgba(124,252,0,0.35)" fontSize="7" fontFamily="monospace" letterSpacing="3">ROBOCUP SIM 3D</text>
        <text x="200" y="255" textAnchor="middle" fill="rgba(124,252,0,0.25)" fontSize="6" fontFamily="monospace" letterSpacing="2">STRATEGY · PATH PLANNING</text>
        <rect x="170" y="130" width="20" height="20" rx="3" fill="none" stroke="rgba(124,252,0,0.4)" strokeWidth="1" transform="rotate(45 180 140)"/>
      </svg>
    )
  }
  return (
    <svg className="project-svg" viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id={filterId}><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect x="40" y="50" width="320" height="180" rx="8" fill="rgba(124,252,0,0.03)" stroke="rgba(124,252,0,0.2)" strokeWidth="1"/>
      <path d="M60 80 Q100 60 160 100 Q220 140 280 90 Q330 60 360 120" stroke="rgba(124,252,0,0.5)" strokeWidth="2" fill="none" filter={`url(#${filterId})`}/>
      <path d="M60 80 Q100 60 160 100 Q220 140 280 90 Q330 60 360 120 L360 200 Q330 260 280 210 Q220 170 160 210 Q100 240 60 200 Z" fill="rgba(124,252,0,0.05)" stroke="rgba(124,252,0,0.15)" strokeWidth="0.5"/>
      <path d="M80 130 Q130 110 180 135 Q230 160 270 120 Q310 90 340 140" stroke="rgba(124,252,0,0.3)" strokeWidth="1" fill="none" strokeDasharray="4 3"/>
      <path d="M70 170 Q120 190 170 165 Q220 140 260 175 Q300 200 350 160" stroke="rgba(124,252,0,0.2)" strokeWidth="1" fill="none" strokeDasharray="3 4"/>
      <circle cx="100" cy="75" r="5" fill="#7CFC00" filter={`url(#${filterId})`}/><circle cx="100" cy="75" r="2" fill="#fff"/>
      <circle cx="200" cy="115" r="4" fill="rgba(124,252,0,0.7)" filter={`url(#${filterId})`}/>
      <circle cx="300" cy="85" r="5" fill="#7CFC00" filter={`url(#${filterId})`}/><circle cx="300" cy="85" r="2" fill="#fff"/>
      <circle cx="350" cy="118" r="4" fill="rgba(124,252,0,0.6)" filter={`url(#${filterId})`}/>
      <rect x="50" y="200" width="70" height="22" rx="3" fill="rgba(124,252,0,0.08)" stroke="rgba(124,252,0,0.2)" strokeWidth="1"/>
      <rect x="58" y="206" width="20" height="10" rx="1" fill="rgba(124,252,0,0.3)"/>
      <line x1="85" y1="208" x2="110" y2="208" stroke="rgba(124,252,0,0.25)" strokeWidth="1"/>
      <line x1="85" y1="214" x2="105" y2="214" stroke="rgba(124,252,0,0.2)" strokeWidth="1"/>
      <rect x="135" y="200" width="70" height="22" rx="3" fill="rgba(124,252,0,0.08)" stroke="rgba(124,252,0,0.2)" strokeWidth="1"/>
      <circle cx="148" cy="211" r="5" fill="none" stroke="rgba(124,252,0,0.4)" strokeWidth="1"/><path d="M145 211 L148 214 L152 208" stroke="rgba(124,252,0,0.5)" strokeWidth="1.5" fill="none"/>
      <rect x="220" y="200" width="70" height="22" rx="3" fill="rgba(124,252,0,0.12)" stroke="rgba(124,252,0,0.3)" strokeWidth="1"/>
      <path d="M232 211 L244 205 L256 215 L276 206" stroke="#7CFC00" strokeWidth="1.5" fill="none" filter={`url(#${filterId})`}/>
      <circle cx="276" cy="206" r="3" fill="#7CFC00" filter={`url(#${filterId})`}/>
      <rect x="305" y="200" width="50" height="22" rx="3" fill="rgba(124,252,0,0.08)" stroke="rgba(124,252,0,0.2)" strokeWidth="1"/>
      <circle cx="317" cy="211" r="4" fill="none" stroke="rgba(124,252,0,0.4)" strokeWidth="1"/>
      <path d="M317 206 L317 216 M312 211 L322 211" stroke="rgba(124,252,0,0.5)" strokeWidth="1"/>
      <text x="200" y="42" textAnchor="middle" fill="rgba(124,252,0,0.3)" fontSize="7" fontFamily="monospace" letterSpacing="2">DELIVERY · ROUTE · ANALYTICS</text>
      {[...Array(5)].map((_, i) => (<line key={i} x1={60+i*65} y1="50" x2={60+i*65} y2="230" stroke="rgba(124,252,0,0.05)" strokeWidth="1"/>))}
    </svg>
  )
}

export default function Projects() {
  const ref = useReveal()

  const categoryLabel = (cat) => {
    const map = { research: "RESEARCH", competition: "COMPETITION", engineering: "ENGINEERING" }
    return map[cat] || "PROJECT"
  }

  return (
    <section className="section projects" id="projects" ref={ref}>
      <div className="container">
        <div className="sec-head reveal">
          <div className="sec-head-left">
            <span className="eyebrow"><span className="accent">03</span> / 05 &nbsp;·&nbsp; PROJECTS</span>
            <h2 className="sec-title font-display">精选项目</h2>
          </div>
          <p className="sec-sub font-mono">SELECTED · 2022 — 2025</p>
        </div>

        <div className="projects-list">
          {projects.map((p, i) => (
            <article
              key={p.index}
              className={`project reveal reveal-delay-${i + 1} ${p.accent ? "project-accent" : ""}`}
            >
              <div className="project-visual brackets-4">
                <span /><span /><span /><span />
                <ProjectVisual category={p.category} accent={p.accent} index={i} />
                <div className="project-visual-grid" />
                <span className="project-index font-mono">{p.index}</span>
                {p.accent && <span className="project-featured">★ FEATURED · AI CORE</span>}
                <span className="project-category">{categoryLabel(p.category)}</span>
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span>{p.period}</span>
                  <span className="project-meta-sep">/</span>
                  <span>{p.roleEn}</span>
                </div>

                <h3 className="project-title font-display">{p.title}</h3>
                <p className="project-title-en">{p.titleEn}</p>

                <p className="project-summary">{p.summary}</p>
                <p className="project-summary-en">{p.summaryEn}</p>

                <ul className="project-tags">
                  {p.tags.map((t) => (
                    <li key={t} className="project-tag">{t}</li>
                  ))}
                </ul>

                <div className="project-foot">
                  <span className="project-role-cn">角色 · {p.role}</span>
                  <button className="project-link">
                    VIEW DETAILS →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
