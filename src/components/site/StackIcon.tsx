import type { ComponentProps } from "react"
import {
  SiJavascript,
  SiPython,
  SiReact,
  SiRuby,
  SiRubyonrails,
  SiTypescript,
} from "react-icons/si"

import type { Stack } from "@/data/profile"

const icons = {
  ruby: { Icon: SiRuby, label: "Ruby" },
  rails: { Icon: SiRubyonrails, label: "Ruby on Rails" },
  react: { Icon: SiReact, label: "React" },
  python: { Icon: SiPython, label: "Python" },
  typescript: { Icon: SiTypescript, label: "TypeScript" },
  javascript: { Icon: SiJavascript, label: "JavaScript" },
} as const

export function stackLabel(stack: Stack) {
  return icons[stack].label
}

export function StackIcon({
  stack,
  decorative = true,
  ...props
}: { stack: Stack; decorative?: boolean } & ComponentProps<"svg">) {
  const { Icon, label } = icons[stack]
  return (
    <Icon
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : label}
      role={decorative ? undefined : "img"}
      {...props}
    />
  )
}
