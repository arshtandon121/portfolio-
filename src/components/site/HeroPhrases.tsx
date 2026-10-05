import { useState } from "react"

import { phrases } from "@/data/profile"
import { cn } from "@/lib/utils"

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

export function HeroPhrases() {
  const [hovered, setHovered] = useState<string | null>(null)
  const [pinned, setPinned] = useState<string | null>(null)
  const active = hovered ?? pinned
  const line = phrases.find((phrase) => phrase.id === active)?.line

  return (
    <>
      <h1
        className="animate-fade-rise w-full min-w-0 max-w-7xl text-balance text-5xl leading-[0.95] font-normal tracking-[-2.46px] text-foreground sm:text-7xl md:text-8xl"
        style={displayFont}
      >
        Where{" "}
        <Phrase
          id={phrases[0].id}
          active={active}
          pinned={pinned}
          onHover={setHovered}
          onPin={setPinned}
        >
          {phrases[0].word}
        </Phrase>{" "}
        rise{" "}
        <Phrase
          id={phrases[1].id}
          active={active}
          pinned={pinned}
          onHover={setHovered}
          onPin={setPinned}
        >
          {phrases[1].word}
        </Phrase>
      </h1>
      <p className="animate-fade-rise-delay mt-8 w-full min-w-0 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
        I&apos;m designing tools for deep thinkers, bold creators, and quiet
        rebels. Amid the chaos, I build digital spaces for sharp focus and
        inspired work.
      </p>
      <p
        id="hero-phrase"
        aria-live="polite"
        className="mt-4 min-h-12 max-w-xl text-sm leading-relaxed text-foreground sm:text-base"
      >
        {line ?? "Touch a gray phrase in the title."}
      </p>
    </>
  )
}

function Phrase({
  id,
  active,
  pinned,
  onHover,
  onPin,
  children,
}: {
  id: string
  active: string | null
  pinned: string | null
  onHover: (id: string | null) => void
  onPin: (id: string | null) => void
  children: string
}) {
  const open = active === id
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls="hero-phrase"
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(id)}
      onBlur={() => onHover(null)}
      onClick={() => onPin(pinned === id ? null : id)}
      className={cn(
        "cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] leading-[inherit] tracking-[inherit] text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
        open && "text-foreground",
      )}
    >
      <em className="not-italic">{children}</em>
    </button>
  )
}
