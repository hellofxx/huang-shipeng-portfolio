import { awards } from "../data/content"
import { useReveal } from "../hooks/useReveal"
import "./Awards.css"

export default function Awards() {
  const ref = useReveal()

  return (
    <section className="section awards" id="awards" ref={ref}>
      <div className="container">
        <div className="sec-head reveal">
          <div className="sec-head-left">
            <span className="eyebrow"><span className="accent">04</span> / 05 &nbsp;·&nbsp; AWARDS</span>
            <h2 className="sec-title font-display">荣誉奖项</h2>
          </div>
          <p className="sec-sub font-mono">HONORS · RECOGNITION</p>
        </div>

        <div className="awards-grid">
          {awards.map((a, i) => (
            <div key={a.index} className={`award-card reveal reveal-delay-${(i % 2) + 1}`}>
              <span className="award-corner award-corner-tr" />
              <span className="award-corner award-corner-bl" />
              <div className="award-top">
                <span className="award-index">{a.index}</span>
                <span className="award-year">{a.year}</span>
              </div>
              <h3 className="award-title font-display">{a.title}</h3>
              <p className="award-title-en">{a.titleEn}</p>
              <p className="award-desc">{a.desc}</p>
              <p className="award-desc-en">{a.descEn}</p>
              <div className="award-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
