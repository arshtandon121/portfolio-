import { useRef } from "react"
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion"

import { cn } from "@/lib/utils"

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

function wrap(min: number, max: number, value: number) {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

function Row({ items, speed, outline }: { items: readonly string[]; speed: number; outline?: boolean }) {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false })
  const direction = useRef(1)
  const x = useTransform(base, (value) => `${wrap(-50, -25, value)}%`)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const boost = factor.get()
    if (boost < 0) direction.current = -1
    else if (boost > 0) direction.current = 1
    const move = direction.current * speed * (delta / 1000)
    base.set(base.get() + move + move * Math.abs(boost))
  })

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex shrink-0" style={reduce ? undefined : { x }}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span
                  className={cn(
                    "px-6 text-6xl leading-none sm:text-8xl md:text-[9rem]",
                    outline ? "text-outline" : "text-foreground",
                  )}
                  style={displayFont}
                >
                  {item}
                </span>
                <span aria-hidden="true" className="text-2xl text-muted-foreground">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function Marquee() {
  return (
    <section aria-label="What I work with" className="relative overflow-hidden py-16 md:py-24">
      <Row items={["Ruby on Rails", "React", "TypeScript", "SQL", "APIs"]} speed={-3} />
      <div className="mt-4">
        <Row items={["Quiet systems", "Sharp focus", "Shipped work", "Bengaluru"]} speed={3} outline />
      </div>
    </section>
  )
}
