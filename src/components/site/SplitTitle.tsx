import { Fragment } from "react"
import { motion, useReducedMotion, type Variants } from "framer-motion"

import { cn } from "@/lib/utils"

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}

const word: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

export function SplitTitle({
  text,
  className,
  muted = [],
}: {
  text: string
  className?: string
  muted?: string[]
}) {
  const reduce = useReducedMotion()
  const words = text.split(" ")

  return (
    <motion.h2
      className={cn("font-normal", className)}
      style={displayFont}
      variants={container}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px" }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((item, index) => (
          <Fragment key={`${index}-${item}`}>
            <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span
                variants={word}
                className={cn("inline-block", muted.includes(item) && "text-muted-foreground")}
              >
                {item}
              </motion.span>
            </span>
            {index < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </motion.h2>
  )
}
