import { projects } from "@/data/profile"
import { cn } from "@/lib/utils"

import { StackIcon, stackLabel } from "./StackIcon"

type Project = (typeof projects)[number]

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

export function ProjectCover({
  project,
  index,
  className,
  alt = "",
}: {
  project: Project
  index: number
  className?: string
  alt?: string
}) {
  if ("image" in project) {
    return (
      <img
        src={project.image}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn(
          "h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]",
          className,
        )}
      />
    )
  }

  return (
    <div
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={cn(
        "cover-grid relative flex h-full w-full items-center justify-center overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.04]",
        className,
      )}
    >
      <span
        className="text-outline absolute -bottom-8 -right-2 text-[10rem] leading-none"
        style={displayFont}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="absolute bottom-5 left-5 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {stackLabel(project.stack)}
      </span>
      <span className="liquid-glass flex size-28 items-center justify-center rounded-full text-foreground transition-transform duration-700 ease-out group-hover:scale-110 sm:size-32 [.dialog-content_&]:size-40">
        <StackIcon stack={project.stack} className="size-12 sm:size-14 [.dialog-content_&]:size-20" />
      </span>
    </div>
  )
}
