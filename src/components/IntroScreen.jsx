import { useState, useEffect } from "react"
import { profile, heroReadouts, stats } from "../data/content"
import "./IntroScreen.css"

export default function IntroScreen({ onEnter }) {
  const [visible, setVisible] = useState(true)
  const [exiting, setExiting] = useState(false)

  const handleEnter = () => {
    if (exiting) return
    setExiting(true)
    setTimeout(() => {
      setVisible(false)
      onEnter()
    }, 700)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      if (visible && !exiting) handleEnter()
    }, 15000)
    return () => clearTimeout(timer)
  }, [visible, exiting])

  useEffect(() => {
    const onKey = (e) => {
      if (!exiting) handleEnter()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [exiting])

  if (!visible) return null

  const scrollTo = (id) => {
    handleEnter()
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }, 800)
  }

  return (
    <div className={`intro-screen ${exiting ? "intro-exit" : ""}`} onClick={handleEnter}>
      <div className="intro-bg">
        <img src={`${import.meta.env.BASE_URL}green-cyber-hero.jpg`} alt="" />
      </div>
      <div className="intro-bg-overlay" />
      <div className="intro-bg-vignette" />

      <div className="intro-scanline" />

      <div className="intro-bubbles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="intro-bubble"
            style={{
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              '--x': `${5 + Math.random() * 90}%`,
              '--delay': `${i * 0.9}s`,
              '--duration': `${10 + Math.random() * 10}s`,
              '--scale': `${0.8 + Math.random() * 0.4}`,
            }}
          />
        ))}
      </div>

      <div className="intro-readouts" aria-hidden="true">
        <span className="intro-readout intro-readout-tl">
          <span className="intro-readout-pulse" /> {heroReadouts[0]}
        </span>
        <span className="intro-readout intro-readout-tr">
          <span className="intro-readout-pulse" /> {heroReadouts[1]}
        </span>
        <span className="intro-readout intro-readout-bl">
          {heroReadouts[2]}
        </span>
        <span className="intro-readout intro-readout-br">
          SYS.v2.0 · 2026
        </span>
      </div>

      <div className="intro-corner-brackets" aria-hidden="true">
        <span className="intro-cb intro-cb-tl" />
        <span className="intro-cb intro-cb-tr" />
        <span className="intro-cb intro-cb-bl" />
        <span className="intro-cb intro-cb-br" />
      </div>

      {/* Code stream effect */}
      <div className="intro-code-stream" aria-hidden="true">
        {[...Array(15)].map((_, i) => (
          <span key={i} className="intro-code-line" style={{
            '--delay': `${i * 0.4}s`,
            '--left': `${3 + i * 6.5}%`,
          }}>
            <span className="intro-code-tag">{'{'}</span>
            <span className="intro-code-prop">{['model', 'train', 'vision', 'world_model', 'embodied', 'diffusion', 'data_centric', 'perception'][i % 8]}</span>
            <span className="intro-code-colon">:</span>
            <span className="intro-code-val">{['active', '95%', 'encoding', 'learning', 'v0.2', 'stable', 'optimizing', 'ready'][i % 8]}</span>
            <span className="intro-code-tag">{'}'}</span>
          </span>
        ))}
      </div>

      <div className="intro-main">
        <div className="intro-content">
          <div className="intro-eyebrow">
            <span className="intro-eyebrow-line" />
            <span className="intro-eyebrow-dot" />
            <span>AI RESEARCHER · PORTFOLIO / 2026</span>
          </div>

          <div className="intro-name-block">
            <h1 className="intro-name-title">
              {profile.name}
            </h1>
            <div className="intro-name-meta">
              <span className="intro-name-en">{profile.nameEn}</span>
              <span className="intro-name-divider" />
              <div className="intro-mini-photo">
                <img src={`${import.meta.env.BASE_URL}id-photo.jpg`} alt={profile.name} />
                <div className="intro-mini-photo-ring" />
              </div>
            </div>
          </div>

          <div className="intro-role-row">
            <span className="intro-role-tag">{profile.role}</span>
            <span className="intro-role-x">×</span>
            <span className="intro-role-tag">{profile.roleEn}</span>
          </div>

          <div className="intro-tagline-block">
            <p className="intro-tagline">{profile.tagline}</p>
            <p className="intro-tagline-en">{profile.taglineEn}</p>
          </div>

          <div className="intro-stats-row">
            {stats.slice(0, 3).map((s) => (
              <div className="intro-stat-item" key={s.label}>
                <span className="intro-stat-val">{s.value}</span>
                <span className="intro-stat-label">{s.labelEn}</span>
              </div>
            ))}
          </div>

          <div className="intro-actions">
            <button className="intro-btn intro-btn-primary" onClick={(e) => { e.stopPropagation(); scrollTo("projects"); }}>
              <span className="intro-btn-arrow">→</span>
              <span className="intro-btn-text">查看项目</span>
              <span className="intro-btn-sub">VIEW PROJECTS</span>
            </button>
            <button className="intro-btn intro-btn-ghost" onClick={(e) => { e.stopPropagation(); scrollTo("contact"); }}>
              <span className="intro-btn-text">联系合作</span>
              <span className="intro-btn-sub">CONTACT</span>
            </button>
          </div>

          <div className="intro-skill-tags">
            <span>AI Perception</span>
            <span>Full-Stack</span>
            <span>Algorithms</span>
          </div>
        </div>

        <div className="intro-research-panel">
          <div className="intro-research-inner">
            <div className="intro-panel-glow" aria-hidden="true" />

            <div className="intro-research-header">
              <div className="intro-research-header-left">
                <div className="intro-research-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v6m0 6v6m4.22-13.22l4.24 4.24M1.54 18.24l4.24-4.24M20.46 18.24l-4.24-4.24M1.54 5.76l4.24 4.24" />
                  </svg>
                </div>
                <div>
                  <p className="intro-research-label">RESEARCH</p>
                  <p className="intro-research-sublabel">研究方向</p>
                </div>
              </div>
              <span className="intro-research-count">03</span>
            </div>

            <div className="intro-research-divider" />

            <div className="intro-research-items">
              <div className="intro-research-item">
                <div className="intro-research-item-header">
                  <span className="intro-research-num">01</span>
                  <div className="intro-research-item-title">
                    <span className="intro-research-dot" />
                    空间具身智能
                  </div>
                </div>
                <p className="intro-research-item-keywords">世界模型 · 三维生成 · 具身VLA大模型</p>
                <div className="intro-research-progress">
                  <div className="intro-research-progress-bar" style={{ width: "95%" }} />
                </div>
              </div>

              <div className="intro-research-item">
                <div className="intro-research-item-header">
                  <span className="intro-research-num">02</span>
                  <div className="intro-research-item-title">
                    <span className="intro-research-dot" />
                    开放世界机器学习
                  </div>
                </div>
                <p className="intro-research-item-keywords">分布外泛化 · 脑启发持续学习 · 测试时自适应</p>
                <div className="intro-research-progress">
                  <div className="intro-research-progress-bar" style={{ width: "88%" }} />
                </div>
              </div>

              <div className="intro-research-item">
                <div className="intro-research-item-header">
                  <span className="intro-research-num">03</span>
                  <div className="intro-research-item-title">
                    <span className="intro-research-dot" />
                    以数据为中心的人工智能
                  </div>
                </div>
                <p className="intro-research-item-keywords">数据价值评估 · 扩散模型 · 合成数据 · 主动学习</p>
                <div className="intro-research-progress">
                  <div className="intro-research-progress-bar" style={{ width: "92%" }} />
                </div>
              </div>
            </div>

            <div className="intro-research-tags">
              <span className="intro-research-tag">World Model</span>
              <span className="intro-research-tag">3D Gen</span>
              <span className="intro-research-tag">VLA</span>
              <span className="intro-research-tag">OOD</span>
              <span className="intro-research-tag">Diffusion</span>
              <span className="intro-research-tag">Active Learn</span>
            </div>

            <div className="intro-research-footer">
              <span className="intro-research-status">
                <span className="intro-status-dot" />
                ACTIVE
              </span>
              <span className="intro-research-priority">priority: HIGH</span>
            </div>
          </div>
        </div>
      </div>

      <div className="intro-side-indicator" aria-hidden="true">
        <span className="intro-side-text">VISUAL ACADEMIC PROFILE</span>
        <span className="intro-side-line" />
        <span className="intro-side-year">2026</span>
      </div>

      <div className="intro-bottom">
        <div className="intro-data-strip">
          <div className="intro-data-cell">
            <span className="intro-data-icon">🎓</span>
            <div className="intro-data-text">
              <span className="intro-data-key">DEGREE</span>
              <span className="intro-data-val">计算机科学 · 硕士</span>
            </div>
          </div>
          <div className="intro-data-sep" />
          <div className="intro-data-cell">
            <span className="intro-data-icon">🧠</span>
            <div className="intro-data-text">
              <span className="intro-data-key">FIELD</span>
              <span className="intro-data-val">Embodied AI / World Model</span>
            </div>
          </div>
          <div className="intro-data-sep" />
          <div className="intro-data-cell">
            <span className="intro-data-icon">🎯</span>
            <div className="intro-data-text">
              <span className="intro-data-key">FOCUS</span>
              <span className="intro-data-val">3D Gen · Diffusion · Data-Centric</span>
            </div>
          </div>
          <div className="intro-data-online-badge">
            <span className="intro-online-dot" />
            <span>ONLINE</span>
          </div>
        </div>
      </div>

      <div className="intro-enter-hint">
        <span className="intro-enter-text">点击任意位置进入</span>
        <span className="intro-enter-arrow">↓</span>
      </div>

      <div className="intro-particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className={`intro-particle ${i % 4 === 0 ? "intro-particle-lg" : ""}`}
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${8 + Math.random() * 12}s`,
              animationDelay: `${Math.random() * 10}s`,
              opacity: 0.1 + Math.random() * 0.3,
            }}
          />
        ))}
      </div>
    </div>
  )
}
