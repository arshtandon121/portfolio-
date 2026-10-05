import { lazy, Suspense, useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

import { Button } from "@/components/ui/button"
import { useMediaQuery } from "@/hooks/useMediaQuery"

import { About } from "./About"
import { ChapterDock } from "./ChapterDock"
import { Cursor } from "./Cursor"
import { HeroFilm } from "./HeroFilm"
import { HeroPhrases } from "./HeroPhrases"
import { Journal } from "./Journal"
import { Magnetic } from "./Magnetic"
import { Manifesto } from "./Manifesto"
import { Marquee } from "./Marquee"
import { ProjectProvider } from "./ProjectDialog"
import { Reach } from "./Reach"
import { SiteNav } from "./SiteNav"
import { SmoothScroll } from "./SmoothScroll"
import { Work } from "./Work"

const Starfield = lazy(() => import("./Starfield"))

function HeroStage() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88])
  const radius = useTransform(scrollYProgress, [0, 0.4], [0, 40])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <div ref={ref} className="relative z-10">
      <motion.div
        style={reduce ? undefined : { scale, borderRadius: radius }}
        className="relative min-h-svh origin-top overflow-hidden bg-background"
      >
        <HeroFilm />
        <SiteNav />
        <motion.section
          id="home"
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
          className="relative z-10 flex min-h-[calc(100svh-5.75rem)] flex-col items-center justify-center px-6 pb-40 pt-32 text-center"
        >
          <HeroPhrases />
          <div className="animate-fade-rise-delay-2 mt-8">
            <Magnetic>
              <Button asChild size="lg" data-cursor="Enter">
                <a href="#studio">Begin Journey</a>
              </Button>
            </Magnetic>
          </div>
        </motion.section>
      </motion.div>
    </div>
  )
}

export function Portfolio() {
  const reduce = useReducedMotion()
  const wide = useMediaQuery("(min-width: 768px)")

  return (
    <ProjectProvider>
      <SmoothScroll />
      <Cursor />
      <div className="text-foreground">
        <a
          href="#studio"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to work
        </a>

        <Suspense fallback={null}>
          <Starfield still={Boolean(reduce)} dense={wide} />
        </Suspense>

        <HeroStage />

        <main className="relative z-[2]">
          <Marquee />
          <Manifesto />
          <Work />
          <About />
          <Journal />
          <Reach />
        </main>
        <ChapterDock />
      </div>
    </ProjectProvider>
  )
}
