import { useEffect, useState } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"

import { useMediaQuery } from "@/hooks/useMediaQuery"

const interactive = "[data-cursor], a, button, input, textarea, select, label"

export function Cursor() {
  const fine = useMediaQuery("(pointer: fine)")
  const reduce = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.4 })
  const [label, setLabel] = useState<string | null>(null)
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const enabled = fine && !reduce

  useEffect(() => {
    if (!enabled) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
    }
    const over = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest(interactive) : null
      setHover(Boolean(target))
      setLabel(target?.getAttribute("data-cursor") ?? null)
    }
    const leave = () => setVisible(false)

    window.addEventListener("pointermove", move, { passive: true })
    document.addEventListener("pointerover", over)
    document.documentElement.addEventListener("pointerleave", leave)
    return () => {
      window.removeEventListener("pointermove", move)
      document.removeEventListener("pointerover", over)
      document.documentElement.removeEventListener("pointerleave", leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const size = label ? 84 : hover ? 46 : 10

  return (
    <motion.div
      aria-hidden="true"
      className={label ? "pointer-events-none fixed left-0 top-0 z-[70]" : "pointer-events-none fixed left-0 top-0 z-[70] mix-blend-difference"}
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-medium text-primary-foreground"
        animate={{ width: size, height: size, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        {label}
      </motion.div>
    </motion.div>
  )
}
