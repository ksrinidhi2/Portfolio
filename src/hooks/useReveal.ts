import { useEffect } from 'react'

/**
 * Adds "is-visible" to elements with the "reveal" class as they scroll into view.
 * Pass a key that changes when the page changes, so new elements are picked up.
 * With reduced motion, or without IntersectionObserver, everything shows at once.
 */
export function useReveal(pageKey: string) {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pageKey])
}
