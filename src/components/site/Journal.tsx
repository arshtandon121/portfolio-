import { useRef } from "react"
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion"

import { experiences, profile } from "@/data/profile"
import { cn } from "@/lib/utils"

import { Reveal } from "./Reveal"
import { SplitTitle } from "./SplitTitle"

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

type Role = (typeof experiences)[number]

function RoleEntry({ role }: { role: Role }) {
  const ref = useRef<HTMLElement>(null)
  const passed = useInView(ref, { margin: "0px 0px -45% 0px" })

  return (
    <article
      ref={ref}
      id={`role-${role.id}`}
      className="relative scroll-mt-16 pb-20 pl-10 md:pl-20"
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute -left-[6px] top-2 size-[13px] rounded-full border border-white/40 transition-colors duration-500",
          passed ? "bg-foreground" : "bg-background",
        )}
      />
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -top-6 right-0 hidden select-none text-[9rem] leading-none md:block lg:text-[12rem]"
        style={displayFont}
      >
        {role.year}
      </span>
      <Reveal>
        <p className="text-sm text-muted-foreground">
          {role.date} · {role.location}
        </p>
        <h3 className="mt-3 text-4xl font-normal sm:text-5xl" style={displayFont}>
          {role.title}
        </h3>
        <p className="mt-2 text-lg text-foreground">
          <a
            href={role.url}
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            {role.company}
          </a>
          <span className="text-muted-foreground"> — {role.summary}</span>
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <ul className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground">
          {role.points.map((point) => (
            <li key={point} className="flex gap-4">
              <span aria-hidden="true" className="mt-3 h-px w-6 shrink-0 bg-white/30" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </article>
  )
}

export function Journal() {
  const reduce = useReducedMotion()
  const listRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.6", "end 0.6"] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="journal" className="scroll-mt-8 px-6 py-24 md:py-36">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Journal
        </p>
        <SplitTitle
          text="Roles, in the order they happened."
          muted={["in", "the", "order"]}
          className="mt-4 max-w-4xl text-5xl leading-[0.95] tracking-tight sm:text-7xl"
        />
        <div ref={listRef} className="relative mt-20">
          <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-white/10" />
          <motion.div
            aria-hidden="true"
            style={reduce ? undefined : { scaleY: fill }}
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-foreground"
          />
          {experiences.map((role) => (
            <RoleEntry key={role.id} role={role} />
          ))}
          <article className="relative pl-10 md:pl-20">
            <span
              aria-hidden="true"
              className="absolute -left-[6px] top-2 size-[13px] rounded-full border border-white/40 bg-background"
            />
            <span
              aria-hidden="true"
              className="text-outline pointer-events-none absolute -top-6 right-0 hidden select-none text-[9rem] leading-none md:block lg:text-[12rem]"
              style={displayFont}
            >
              2019
            </span>
            <Reveal>
              <p className="text-sm text-muted-foreground">{profile.education.years} · Malout, Punjab</p>
              <h3 className="mt-3 text-4xl font-normal sm:text-5xl" style={displayFont}>
                {profile.education.credential}
              </h3>
              <p className="mt-2 text-lg text-foreground">{profile.education.school}</p>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Coursework: {profile.education.coursework}.
              </p>
            </Reveal>
          </article>
        </div>
      </div>
    </section>
  )
}
