import { useRef, useState, type FormEvent } from "react"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

import { Button } from "@/components/ui/button"
import { navLinks, profile, topics } from "@/data/profile"
import { cn } from "@/lib/utils"

import { LocalTime } from "./LocalTime"
import { Magnetic } from "./Magnetic"
import { Reveal } from "./Reveal"
import { lenisRef } from "./SmoothScroll"

const displayFont = { fontFamily: "'Instrument Serif', serif" } as const

const fieldClass =
  "mt-2 w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-white/80"

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "LinkedIn", value: "arsh-deep", href: profile.linkedin, external: true },
  { label: "GitHub", value: "arshtandon121", href: profile.github, external: true },
  { label: "Phone", value: profile.phone, href: profile.phoneHref },
  { label: "Résumé", value: "PDF, one page", href: profile.resume.file, download: true },
] as const

export function Reach() {
  const reduce = useReducedMotion()
  const [name, setName] = useState("")
  const [topic, setTopic] = useState<(typeof topics)[number]>(topics[0])
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const footerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: footerRef, offset: ["start end", "end end"] })
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ["40%", "0%"])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (message.trim().length < 8) {
      setError("Write a short note before sending.")
      messageRef.current?.focus()
      return
    }
    setError("")
    const body = [`Name: ${name.trim() || "—"}`, `About: ${topic}`, "", message.trim()].join("\n")
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`
  }

  const toTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <section id="reach" className="scroll-mt-8 overflow-hidden px-6 pt-24 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Reach Us
        </p>
        <motion.h2
          className="mt-6 text-[15vw] leading-[0.88] font-normal tracking-[-0.03em] md:text-[10vw] xl:text-[9rem]"
          style={displayFont}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {["Let’s build", "something quiet."].map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={cn("block", index === 1 && "text-muted-foreground")}
                variants={{
                  hidden: { y: "105%" },
                  show: { y: "0%", transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <div className="mt-14 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Open to product work, collaborations, and long conversations about
            Rails and React. It&apos;s <LocalTime /> in Bengaluru right now.
          </p>
          <Magnetic strength={0.4}>
            <a
              href="#note"
              data-cursor="Write"
              onClick={() => messageRef.current?.focus({ preventScroll: true })}
              className="liquid-glass flex size-36 items-center justify-center rounded-full text-center text-base text-foreground transition-transform hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:size-44 sm:text-lg"
            >
              Write a note
            </a>
          </Magnetic>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1fr]">
          <ul className="border-t border-white/10">
            {channels.map((channel) => (
              <li key={channel.label} className="border-b border-white/10">
                <a
                  href={channel.href}
                  {...("external" in channel ? { target: "_blank", rel: "noreferrer" } : {})}
                  {...("download" in channel ? { download: "Arsh_Deep_Resume.pdf" } : {})}
                  className="group flex min-h-20 items-center justify-between gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
                >
                  <span className="text-sm text-muted-foreground">{channel.label}</span>
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="truncate text-lg transition-transform duration-500 ease-out group-hover:-translate-x-2 sm:text-2xl">
                      {channel.value}
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 transition-transform duration-500 group-hover:rotate-45"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <Reveal>
            <form
              id="note"
              onSubmit={submit}
              noValidate
              className="liquid-glass scroll-mt-24 rounded-3xl p-6 sm:p-8"
            >
              <p className="text-sm text-muted-foreground">
                Opens your email app with the note written. Nothing is stored here.
              </p>
              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Topic">
                {topics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={topic === item}
                    onClick={() => setTopic(item)}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
                      topic === item
                        ? "bg-foreground text-primary-foreground"
                        : "border border-white/15 text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="mt-5">
                <label htmlFor="note-name" className="text-sm text-muted-foreground">
                  Name
                </label>
                <input
                  id="note-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={fieldClass}
                  placeholder="Your name"
                />
              </div>
              <div className="mt-5">
                <label htmlFor="note-message" className="text-sm text-muted-foreground">
                  Note
                </label>
                <textarea
                  id="note-message"
                  name="message"
                  ref={messageRef}
                  required
                  rows={5}
                  value={message}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "note-error" : undefined}
                  onChange={(event) => {
                    setMessage(event.target.value)
                    if (error) setError("")
                  }}
                  className={fieldClass}
                  placeholder="What should we talk about?"
                />
                {error ? (
                  <p id="note-error" className="mt-2 text-sm text-foreground" role="alert">
                    {error}
                  </p>
                ) : null}
              </div>
              <Button type="submit" className="mt-6">
                Open email
              </Button>
            </form>
          </Reveal>
        </div>
      </div>

      <footer ref={footerRef} className="mt-32 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name} · Built with React, Vite, and a lot of quiet.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={toTop}
              className="liquid-glass inline-flex size-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
              <span className="sr-only">Back to top</span>
            </button>
          </nav>
        </div>
        <div aria-hidden="true" className="overflow-hidden">
          <motion.p
            style={reduce ? undefined : { y: wordmarkY }}
            className="text-outline select-none whitespace-nowrap text-center text-[21vw] leading-[0.78] tracking-[-0.04em]"
          >
            <span style={displayFont}>Arsh Deep</span>
          </motion.p>
        </div>
      </footer>
    </section>
  )
}
