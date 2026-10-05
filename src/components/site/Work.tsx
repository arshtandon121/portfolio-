import { useLayoutEffect, useRef, useState } from "react"
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"

import { lanes, projects, type Lane } from "@/data/profile"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { cn } from "@/lib/utils"

import { ProjectCover } from "./ProjectCover"
import { useProject } from "./ProjectDialog"
import { SplitTitle } from "./SplitTitle"
import { StackIcon, stackLabel } from "./StackIcon"

type Project = (typeof projects)[number]

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

export function Work() {
  const reduce = useReducedMotion()
  const wide = useMediaQuery("(min-width: 1024px)")
  const [lane, setLane] = useState<Lane>("All")
  const visible = projects.filter((project) => lane === "All" || project.lane === lane)
  const header = <WorkHeader lane={lane} onLane={setLane} count={visible.length} />

  return (
    <section id="studio" aria-label="Studio" className="relative">
      {wide && !reduce ? (
        <PinnedTrack items={visible} header={header} />
      ) : (
        <div className="px-6 py-24 md:py-32">
          <div className="mx-auto max-w-7xl">
            {header}
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {visible.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={projects.indexOf(project)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function WorkHeader({
  lane,
  onLane,
  count,
}: {
  lane: Lane
  onLane: (lane: Lane) => void
  count: number
}) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Studio — Selected work
        </p>
        <SplitTitle
          text="Work that stays quiet until it has to move."
          muted={["quiet", "move."]}
          className="mt-4 max-w-2xl text-4xl leading-[0.95] tracking-tight sm:text-6xl"
        />
      </div>
      <div>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 lg:flex-nowrap">
          {lanes.map((item) => {
            const total =
              item === "All"
                ? projects.length
                : projects.filter((project) => project.lane === item).length
            const pressed = lane === item
            return (
              <button
                key={item}
                type="button"
                aria-pressed={pressed}
                onClick={() => onLane(item)}
                className={cn(
                  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
                  pressed
                    ? "bg-foreground text-primary-foreground"
                    : "liquid-glass text-muted-foreground hover:text-foreground",
                )}
              >
                {item}
                <span className={pressed ? "text-primary-foreground/70" : "text-muted-foreground"}>
                  {total}
                </span>
              </button>
            )
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {count} {count === 1 ? "project" : "projects"} in {lane}
        </p>
      </div>
    </div>
  )
}

function PinnedTrack({ items, header }: { items: Project[]; header: React.ReactNode }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [position, setPosition] = useState(1)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener("resize", measure)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [items.length])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const smoothX = useSpring(x, { stiffness: 120, damping: 30, mass: 0.4 })
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(items.length, Math.max(1, Math.round(value * (items.length - 1)) + 1))
    setPosition(next)
  })

  return (
    <div ref={sectionRef} className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden py-10">
        <div className="mx-auto w-full max-w-7xl px-6">{header}</div>
        <motion.div
          ref={trackRef}
          style={{ x: smoothX }}
          className="mt-10 flex w-max gap-6 pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] pr-[18vw]"
        >
          {items.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={projects.indexOf(project)}
              className="w-[min(32vw,480px)]"
            />
          ))}
        </motion.div>
        <div className="mx-auto mt-8 flex w-full max-w-7xl items-center gap-6 px-6">
          <span className="text-sm tabular-nums text-muted-foreground">
            {String(position).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <div className="h-px flex-1 bg-white/10">
            <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-foreground" />
          </div>
          <span className="text-sm text-muted-foreground">Keep scrolling</span>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  index,
  className,
}: {
  project: Project
  index: number
  className?: string
}) {
  const { open } = useProject()
  const reduce = useReducedMotion()
  const fine = useMediaQuery("(pointer: fine)")
  const rotateX = useSpring(0, { stiffness: 160, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 160, damping: 18 })
  const tilt = fine && !reduce

  return (
    <motion.article
      style={tilt ? { rotateX, rotateY, transformPerspective: 1100 } : undefined}
      onPointerMove={(event) => {
        if (!tilt) return
        const rect = event.currentTarget.getBoundingClientRect()
        rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 10)
        rotateX.set(-((event.clientY - rect.top) / rect.height - 0.5) * 10)
      }}
      onPointerLeave={() => {
        rotateX.set(0)
        rotateY.set(0)
      }}
      className={cn("group liquid-glass shrink-0 rounded-[28px] p-3", className)}
    >
      <button
        type="button"
        data-cursor="Open"
        aria-haspopup="dialog"
        onClick={() => open(project.id)}
        className="block w-full cursor-pointer rounded-[22px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]">
          <ProjectCover project={project} index={index} />
          <span
            className="liquid-glass liquid-glass-menu absolute right-3 top-3 flex size-9 items-center justify-center rounded-full text-foreground"
            title={stackLabel(project.stack)}
          >
            <StackIcon stack={project.stack} decorative={false} className="size-4" />
          </span>
          {"live" in project ? (
            <span className="liquid-glass liquid-glass-menu absolute left-3 top-3 rounded-full px-3 py-1 text-xs text-foreground">
              Live
            </span>
          ) : null}
        </div>
        <div className="px-3 pb-3 pt-5">
          <p className="text-sm text-muted-foreground">
            {String(index + 1).padStart(2, "0")} · {project.lane}
          </p>
          <h3 className="mt-2 text-3xl font-normal" style={displayFont}>
            {project.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>
      </button>
    </motion.article>
  )
}
