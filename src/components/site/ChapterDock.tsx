import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion"

import { navLinks } from "@/data/profile"
import { cn } from "@/lib/utils"

import { useActiveSection } from "./useActiveSection"

export function ChapterDock() {
  const active = useActiveSection()
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.72)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduce ? scrollYProgress : progress }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-foreground"
      />
      <AnimatePresence>
        {visible ? (
          <motion.nav
            aria-label="Chapters"
            className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
            initial={reduce ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ul className="liquid-glass liquid-glass-menu flex flex-col rounded-full p-1">
              {navLinks.map((link) => {
                const current = active === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-label={link.label}
                      aria-current={current ? "page" : undefined}
                      className="group relative flex size-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                    >
                      <span
                        className={cn(
                          "block w-1.5 rounded-full transition-all duration-300",
                          current ? "h-5 bg-foreground" : "h-1.5 bg-white/40 group-hover:bg-white/80",
                        )}
                      />
                      <span className="liquid-glass liquid-glass-menu pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full px-3 py-1.5 text-sm text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        {link.label}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  )
}
