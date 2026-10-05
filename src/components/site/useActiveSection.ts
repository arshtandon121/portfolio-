import { useEffect, useState } from "react"

import { navLinks } from "@/data/profile"

export function useActiveSection() {
  const [active, setActive] = useState<string>("home")

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.35
      let current = "home"
      for (const link of navLinks) {
        const section = document.getElementById(link.id)
        if (!section) continue
        const rect = section.getBoundingClientRect()
        if (rect.top <= marker && rect.bottom > marker) current = link.id
      }
      setActive(current)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return active
}
