import { profile } from "../data/content"
import { useReveal } from "../hooks/useReveal"
import "./Contact.css"

export default function Contact() {
  const ref = useReveal()

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <section className="section contact" id="contact" ref={ref}>
      {/* Viewfinder frame around the closing screen */}
      <div className="contact-frame brackets-4" aria-hidden="true">
        <span /><span /><span /><span />
      </div>

      <div className="container contact-inner">
        <div className="reveal">
          <span className="eyebrow">
            <span className="accent">05</span> / 05 &nbsp;·&nbsp; CONTACT
          </span>
        </div>

        <h2 className="contact-title font-display reveal reveal-delay-1">
          Let's build something
          <br />
          <span className="contact-title-accent">intelligent.</span>
        </h2>

        <p className="contact-sub reveal reveal-delay-2">
          有项目合作、研究方向或想法？
          <br />
          欢迎随时联系——让我们把看不见的，做成可见的。
        </p>

        {/* Primary contact channels */}
        <div className="contact-channels reveal reveal-delay-2">
          <a className="contact-channel" href={`mailto:${profile.email}`}>
            <span className="contact-channel-key">EMAIL</span>
            <span className="contact-channel-val font-display">{profile.email}</span>
            <span className="contact-channel-arrow">↗</span>
          </a>
          <a className="contact-channel" href={`tel:${profile.phone}`}>
            <span className="contact-channel-key">PHONE</span>
            <span className="contact-channel-val font-display">{profile.phone}</span>
            <span className="contact-channel-arrow">↗</span>
          </a>
          <div className="contact-channel">
            <span className="contact-channel-key">LOCATION</span>
            <span className="contact-channel-val font-display">{profile.location}</span>
            <span className="contact-channel-arrow">●</span>
          </div>
        </div>

        {/* Footer row */}
        <div className="contact-foot reveal reveal-delay-3">
          <button className="contact-top" onClick={toTop}>
            ↑ BACK TO TOP
          </button>

          <div className="contact-sign">
            <span className="contact-sign-dot" />
            {profile.name} · {profile.role} · {profile.nameEn.toUpperCase()}
          </div>

          <div className="contact-copy">
            © {new Date().getFullYear()} — ALL SYSTEMS NOMINAL
          </div>
        </div>
      </div>
    </section>
  )
}
