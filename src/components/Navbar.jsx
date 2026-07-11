import { useEffect, useState } from "react"
import { nav, profile } from "../data/content"
import "./Navbar.css"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  // Highlight the section currently in view
  useEffect(() => {
    const ids = nav.map((n) => n.id)
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (!sections.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""} ${menuOpen ? "nav-menu-open" : ""}`}>
      <div className="container nav-inner">
        <button className="nav-logo" onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }) }}>
          <div className="nav-monogram">
            <span className="nav-monogram-inner">HS</span>
            <span className="nav-monogram-ring" />
            <span className="nav-monogram-ring nav-monogram-ring-2" />
          </div>
          <div className="nav-logo-text">
            <span className="nav-name font-display">{profile.name}</span>
            <span className="nav-name-en">{profile.nameEn}</span>
          </div>
        </button>

        <nav className="nav-links">
          {nav.map((n) => (
            <button
              key={n.id}
              className={`nav-link ${active === n.id ? "nav-link-active" : ""}`}
              onClick={() => scrollTo(n.id)}
            >
              <span className="nav-link-cn">{n.label}</span>
              <span className="nav-link-en font-mono">{n.labelEn}</span>
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="nav-cta" onClick={() => scrollTo("contact")}>
            <span className="nav-cta-dot" />
            联系我
          </button>

          <button
            className={`nav-burger ${menuOpen ? "nav-burger-open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="菜单"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <div className={`nav-mobile ${menuOpen ? "nav-mobile-open" : ""}`}>
        <nav className="nav-mobile-links">
          {nav.map((n) => (
            <button
              key={n.id}
              className={`nav-mobile-link ${active === n.id ? "nav-mobile-link-active" : ""}`}
              onClick={() => scrollTo(n.id)}
            >
              <span className="nav-mobile-link-cn">{n.label}</span>
              <span className="nav-mobile-link-en font-mono">{n.labelEn}</span>
              <span className="nav-mobile-link-arrow">→</span>
            </button>
          ))}
        </nav>
        <div className="nav-mobile-foot">
          <span className="nav-mobile-foot-dot" />
          SYSTEM ONLINE · 2026
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && <div className="nav-backdrop" onClick={() => setMenuOpen(false)} />}
    </header>
  )
}
