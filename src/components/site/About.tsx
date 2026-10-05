import { useState } from "react"
import { ArrowUpRight, Download } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { profile, projects, skills } from "@/data/profile"
import { cn } from "@/lib/utils"

import { LocalTime } from "./LocalTime"
import { useProject } from "./ProjectDialog"
import { Reveal } from "./Reveal"
import { SplitTitle } from "./SplitTitle"

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

export function About() {
  const reduce = useReducedMotion()
  const { open } = useProject()
  const [openId, setOpenId] = useState<string>(skills[0].id)

  return (
    <section id="about" className="scroll-mt-8 px-6 py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-16 lg:self-start">
          <p className="text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">
            About
          </p>
          <SplitTitle
            text={`${profile.name}, software engineer.`}
            muted={["software", "engineer."]}
            className="mt-4 text-5xl leading-[0.95] tracking-tight sm:text-7xl"
          />
          <Reveal delay={0.1}>
            <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>{profile.summary}</p>
              <p>
                I&apos;m in {profile.location}, currently at Easyship. Before that, two
                years at PlanetSpark on scheduling and course systems, and a start at
                Code Garage Tech. {profile.education.credential}, MIMIT,{" "}
                {profile.education.years}.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href={profile.resume.file} download="Arsh_Deep_Resume.pdf" data-cursor="PDF">
                  <Download className="mr-2 size-4" aria-hidden="true" />
                  Download résumé
                </a>
              </Button>
              <Button asChild variant="quiet">
                <a href={profile.resume.drive} target="_blank" rel="noreferrer">
                  Google Drive
                  <ArrowUpRight className="ml-1 size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
            <dl className="liquid-glass mt-8 grid grid-cols-2 gap-6 rounded-3xl p-6 sm:p-8">
              <div>
                <dt className="text-sm text-muted-foreground">Now</dt>
                <dd className="mt-1 text-lg">Easyship</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Local time</dt>
                <dd className="mt-1 text-lg">
                  <LocalTime />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Based in</dt>
                <dd className="mt-1 text-lg">Bengaluru</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Elsewhere</dt>
                <dd className="mt-1 flex gap-4 text-lg">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    GitHub
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">
            The toolkit — open a line to see where it shows up.
          </p>
          <ul className="mt-6 border-t border-white/10">
            {skills.map((skill, index) => {
              const expanded = openId === skill.id
              const related = projects.filter((project) =>
                project.skillIds.some((skillId) => skillId === skill.id),
              )
              const panelId = `skill-panel-${skill.id}`
              return (
                <li key={skill.id} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenId(expanded ? "" : skill.id)}
                    className="group relative flex w-full cursor-pointer items-center justify-between gap-6 overflow-hidden py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 origin-left bg-white/[0.04] transition-transform duration-500 ease-out",
                        expanded ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                    <span className="relative flex items-baseline gap-5">
                      <span className="w-6 text-sm tabular-nums text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "text-3xl transition-transform duration-500 ease-out sm:text-5xl",
                          expanded ? "translate-x-2" : "group-hover:translate-x-2",
                        )}
                        style={displayFont}
                      >
                        {skill.name}
                      </span>
                    </span>
                    <span className="relative text-sm text-muted-foreground">
                      {related.length} {related.length === 1 ? "build" : "builds"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-label={skill.name}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-11">
                          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                            {skill.detail}
                          </p>
                          {related.length > 0 ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {related.map((project) => (
                                <button
                                  key={project.id}
                                  type="button"
                                  aria-haspopup="dialog"
                                  onClick={() => open(project.id)}
                                  className="liquid-glass inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                                >
                                  {project.name}
                                  <ArrowUpRight className="size-4" aria-hidden="true" />
                                </button>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
