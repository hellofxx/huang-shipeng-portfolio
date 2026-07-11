import { researchDirections } from "../data/content"
import { useReveal } from "../hooks/useReveal"
import "./Research.css"

export default function Research() {
  const ref = useReveal()

  return (
    <section className="section research" id="research" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className="sec-head reveal">
          <div className="sec-head-left">
            <span className="eyebrow"><span className="accent">02</span> / 05 &nbsp;·&nbsp; RESEARCH</span>
            <h2 className="sec-title font-display">研究方向</h2>
          </div>
          <p className="sec-sub font-mono">DIRECTIONS · FOCUS AREAS</p>
        </div>

        {/* Research Panel */}
        <div className="research-panel reveal reveal-delay-1">
          <div className="research-shimmer" />
          <span className="research-bracket-bl" />
          <span className="research-bracket-br" />

          {/* Header */}
          <div className="research-header">
            <div className="research-header-left">
              <div className="research-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <rect x="9" y="9" width="6" height="6" />
                  <path d="M15 2v2M15 20v2M2 15h2M20 15h2M9 2v2M9 20v2M2 9h2M20 9h2" />
                </svg>
              </div>
              <div className="research-title-group">
                <p className="research-title">RESEARCH DIRECTIONS</p>
                <p className="research-subtitle">研究方向 · FOCUS AREAS</p>
              </div>
            </div>
            <span className="research-count">{researchDirections.length} ITEMS</span>
          </div>

          {/* Direction items */}
          <div className="research-directions">
            {researchDirections.map((dir, i) => (
              <div key={dir.index} className={`research-item reveal reveal-delay-${i + 1}`}>
                <span className="research-item-num">{dir.index}</span>
                <div className="research-item-head">
                  <span className="research-item-dot" />
                  <h3 className="research-item-title font-display">{dir.title}</h3>
                </div>
                <p className="research-item-keywords">{dir.keywords}</p>
                <div className="research-progress">
                  <div
                    className="research-progress-bar"
                    style={{ width: `${dir.progress}%` }}
                  />
                </div>
                <div className="research-tags">
                  {dir.tags.map((t) => (
                    <span key={t} className="research-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="research-footer">
            <span className="research-status">
              <span className="research-status-dot" />
              STATUS: <span className="research-footer-val">ACTIVE</span>
            </span>
            <span>PRIORITY: <span className="research-footer-val">HIGH</span></span>
            <span>UPDATED: <span className="research-footer-val">2026</span></span>
          </div>
        </div>
      </div>
    </section>
  )
}
