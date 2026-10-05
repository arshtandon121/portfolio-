import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Download } from "lucide-react"
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion"

import { Button } from "@/components/ui/button"
import { manifesto, profile, signals, skillGroups } from "@/data/profile"

import { Magnetic } from "./Magnetic"
import { Reveal } from "./Reveal"

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}
    </motion.span>
  )
}

function useCount(to: number, inView: boolean) {
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)

  useEffect(() => {
    if (reduce) {
      setValue(to)
      return
    }
    if (!inView) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, reduce, to])

  return value
}

const RADIUS = 26

function arcPath(ratio: number) {
  const r = Math.min(Math.max(ratio, 0), 0.9999)
  if (r <= 0) return ""
  const angle = r * Math.PI * 2 - Math.PI / 2
  const x = 32 + RADIUS * Math.cos(angle)
  const y = 32 + RADIUS * Math.sin(angle)
  const large = r > 0.5 ? 1 : 0
  return `M 32 ${32 - RADIUS} A ${RADIUS} ${RADIUS} 0 ${large} 1 ${x.toFixed(3)} ${y.toFixed(3)}`
}

function Arc({ ratio, inView }: { ratio: number; inView: boolean }) {
  const reduce = useReducedMotion()
  const progress = useMotionValue(reduce ? ratio : 0)
  const d = useTransform(progress, arcPath)

  useEffect(() => {
    if (reduce) {
      progress.set(ratio)
      return
    }
    if (!inView) return
    const controls = animate(progress, ratio, { duration: 1.6, ease: [0.16, 1, 0.3, 1] })
    return () => controls.stop()
  }, [inView, progress, ratio, reduce])

  return (
    <svg viewBox="0 0 64 64" className="size-14 shrink-0" aria-hidden="true">
      <circle cx="32" cy="32" r={RADIUS} fill="none" stroke="hsl(0 0% 100% / 0.12)" strokeWidth="2" />
      <motion.path d={d} fill="none" stroke="hsl(0 0% 100%)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function Signal({ signal, index }: { signal: (typeof signals)[number]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const inView = useInView(ref, { once: true, margin: "-15% 0px" })
  const value = useCount(signal.value, inView)
  const ratio = signal.suffix === "%" ? signal.value / 100 : Math.min(1, signal.value / 25)

  return (
    <Reveal delay={index * 0.06} className="h-full">
      <a
        ref={ref}
        href={signal.href}
        className="group liquid-glass flex h-full min-h-44 flex-col sm:min-h-56 justify-between rounded-3xl p-6 transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="text-6xl leading-none sm:text-7xl" style={displayFont}>
            <span className="tabular-nums">{value}</span>
            <span className="text-muted-foreground">{signal.suffix}</span>
          </span>
          <Arc ratio={ratio} inView={inView} />
        </div>
        <div>
          <p className="text-base text-foreground">{signal.label}</p>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            {signal.note}
            <ArrowUpRight
              className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
              aria-hidden="true"
            />
          </p>
        </div>
      </a>
    </Reveal>
  )
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] })
  const words = manifesto.split(" ")

  return (
    <section aria-label="The practice" className="px-6 py-24 md:py-36">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">
          The practice
        </p>
        <p
          ref={ref}
          className="mt-8 max-w-6xl text-4xl leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          style={displayFont}
        >
          {words.map((word, index) => {
            const start = index / words.length
            const end = start + 1 / words.length
            return (
              <span key={`${index}-${word}`}>
                {reduce ? (
                  word
                ) : (
                  <Word progress={scrollYProgress} range={[start, end]}>
                    {word}
                  </Word>
                )}{" "}
              </span>
            )
          })}
        </p>

        <div className="mt-20 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {signals.map((signal, index) => (
              <Signal key={signal.id} signal={signal} index={index} />
            ))}
          </div>

          <Reveal delay={0.1} className="h-full">
            <div className="liquid-glass liquid-glass-menu flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <p className="text-sm tracking-[0.18em] text-muted-foreground uppercase">Résumé</p>
                <h3 className="mt-4 text-4xl leading-none sm:text-5xl" style={displayFont}>
                  One page, <span className="text-muted-foreground">current.</span>
                </h3>
                <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
                  {profile.role}. {profile.headline}. Experience, gems, education — the
                  version recruiters get.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.25}>
                  <Button asChild data-cursor="PDF">
                    <a href={profile.resume.file} download="Arsh_Deep_Resume.pdf">
                      <Download className="mr-2 size-4" aria-hidden="true" />
                      Download résumé
                    </a>
                  </Button>
                </Magnetic>
                <Button asChild variant="quiet">
                  <a href={profile.resume.drive} target="_blank" rel="noreferrer">
                    Open on Google Drive
                    <ArrowUpRight className="ml-1 size-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-4">
          <dl className="liquid-glass grid gap-x-10 gap-y-6 rounded-3xl p-6 sm:p-8 md:grid-cols-2 xl:grid-cols-5">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <dt className="text-sm text-muted-foreground">{group.label}</dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/12 px-2.5 py-1 text-sm text-foreground transition-colors hover:border-white/40"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
