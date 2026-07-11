import { useEffect, useRef } from "react"

/**
 * useReveal — scroll-triggered reveal via IntersectionObserver.
 * Observes the container element AND all .reveal descendants within it.
 * Respects prefers-reduced-motion (global CSS disables the transition).
 *
 * Usage:
 *   const ref = useReveal()          // section/container element
 *   <section ref={ref}>
 *     <div className="reveal">...</div>
 *     <div className="reveal reveal-delay-1">...</div>
 *   </section>
 */
export function useReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // If IO unsupported, just show everything.
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in")
      el.querySelectorAll(".reveal").forEach((child) => child.classList.add("is-in"))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in")
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px", ...options }
    )

    // Observe the container itself if it has .reveal
    if (el.classList.contains("reveal")) {
      io.observe(el)
    }

    // Observe all .reveal descendants
    const revealEls = el.querySelectorAll(".reveal")
    revealEls.forEach((child) => io.observe(child))

    return () => io.disconnect()
  }, [])

  return ref
}
