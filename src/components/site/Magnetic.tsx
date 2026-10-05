import { useRef, type ReactNode } from "react"
import { motion, useReducedMotion, useSpring } from "framer-motion"

import { useMediaQuery } from "@/hooks/useMediaQuery"
import { cn } from "@/lib/utils"

export function Magnetic({
  children,
  className,
  strength = 0.3,
}: {
  children: ReactNode
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useMediaQuery("(pointer: fine)")
  const reduce = useReducedMotion()
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.3 })
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.3 })
  const on = fine && !reduce

  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={on ? { x, y } : undefined}
      onPointerMove={(event) => {
        if (!on || !ref.current) return
        const rect = ref.current.getBoundingClientRect()
        x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
        y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
