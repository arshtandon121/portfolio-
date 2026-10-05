import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

import { Button } from "@/components/ui/button"

const FILM_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"

export function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")

    const apply = () => {
      if (!video) return
      if (media.matches) {
        video.pause()
        setPaused(true)
      }
    }

    apply()
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play()
      setPaused(false)
      return
    }
    video.pause()
    setPaused(true)
  }

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        src={FILM_SRC}
      />
      <Button
        type="button"
        size="default"
        className="absolute bottom-6 left-6 z-20 sm:left-8"
        aria-pressed={paused}
        onClick={toggle}
      >
        {paused ? (
          <Play className="mr-2 size-4" aria-hidden="true" />
        ) : (
          <Pause className="mr-2 size-4" aria-hidden="true" />
        )}
        {paused ? "Play film" : "Pause film"}
      </Button>
    </>
  )
}
