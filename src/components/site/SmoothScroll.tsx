import { useEffect } from "react"
import Lenis from "lenis"
import { useReducedMotion } from "framer-motion"

export const lenisRef: { current: Lenis | null } = { current: null }

export function SmoothScroll() {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ anchors: true, lerp: 0.1, autoRaf: true })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduce])

  return null
}
