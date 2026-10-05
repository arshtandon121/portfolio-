import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { projects } from "@/data/profile"

import { ProjectCover } from "./ProjectCover"
import { lenisRef } from "./SmoothScroll"
import { stackLabel } from "./StackIcon"

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

const ProjectContext = createContext<{ open: (id: string) => void } | null>(null)

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<string | null>(null)
  const index = projects.findIndex((project) => project.id === id)
  const project = index >= 0 ? projects[index] : null

  useEffect(() => {
    if (project) lenisRef.current?.stop()
    else lenisRef.current?.start()
  }, [project])

  return (
    <ProjectContext.Provider value={{ open: setId }}>
      {children}
      <Dialog open={project !== null} onOpenChange={(open) => !open && setId(null)}>
        {project ? (
          <DialogContent>
            <div className="aspect-[16/9] overflow-hidden rounded-t-[28px]">
              <ProjectCover
                project={project}
                index={index}
                alt={
                  "image" in project
                    ? `Screenshot of ${project.name}`
                    : `${stackLabel(project.stack)} logo for ${project.name}`
                }
              />
            </div>
            <div className="p-6 sm:p-10">
              <p className="text-sm tracking-[0.18em] text-muted-foreground uppercase">
                {String(index + 1).padStart(2, "0")} · {project.lane}
              </p>
              <DialogTitle className="mt-3 text-4xl sm:text-5xl" style={displayFont}>
                {project.name}
              </DialogTitle>
              <DialogDescription className="mt-5 text-base leading-relaxed sm:text-lg">
                {project.summary} {project.detail}
              </DialogDescription>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/15 px-3 py-1.5 text-sm">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <a href={project.source} target="_blank" rel="noreferrer">
                    {"sourceLabel" in project ? `View on ${project.sourceLabel}` : "View source"}
                  </a>
                </Button>
                {"live" in project ? (
                  <Button asChild variant="quiet">
                    <a href={project.live} target="_blank" rel="noreferrer">
                      {"liveLabel" in project ? `Open on ${project.liveLabel}` : "Open live site"}
                      <ArrowUpRight className="ml-1 size-4" aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </ProjectContext.Provider>
  )
}

export function useProject() {
  const context = useContext(ProjectContext)
  if (!context) throw new Error("useProject must be used inside ProjectProvider.")
  return context
}
