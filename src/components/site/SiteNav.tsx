import { useState } from "react"
import { Download, Menu, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { navLinks, profile } from "@/data/profile"
import { cn } from "@/lib/utils"

import { useActiveSection } from "./useActiveSection"

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

export function SiteNav() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  return (
    <div className="relative z-10">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6"
      >
        <a
          href="#home"
          className="text-3xl tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          style={displayFont}
        >
          {profile.mark}
          <sup className="text-xs">®</sup>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href={profile.resume.file}
            download="Arsh_Deep_Resume.pdf"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 lg:hidden"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Résumé
          </a>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
                active === link.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            size="icon"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </Button>
          <Button asChild className="hidden lg:inline-flex" variant="quiet" data-cursor="PDF">
            <a href={profile.resume.file} download="Arsh_Deep_Resume.pdf">
              <Download className="mr-2 size-4" aria-hidden="true" />
              Résumé
            </a>
          </Button>
          <Button asChild>
            <a href="#studio">Begin Journey</a>
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            className="liquid-glass liquid-glass-menu mx-8 mb-2 flex flex-col rounded-3xl p-3 md:hidden"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full px-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
                  active === link.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.resume.file}
              download="Arsh_Deep_Resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              onClick={() => setOpen(false)}
            >
              <Download className="size-4" aria-hidden="true" />
              Download résumé
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
