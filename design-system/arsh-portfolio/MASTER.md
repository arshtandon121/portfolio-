# Arsh Portfolio — Master

Verified against the requested cinematic hero. The design-system generator suggested a pink light theme and mono developer type. Those recommendations were rejected because they conflict with the specified navy film, Instrument Serif, and liquid-glass controls.

## Pattern

Scroll-told single page. The film hero scales into a rounded frame as you leave it, revealing a Three.js starfield that continues the film's night sky behind every later chapter. Order: Hero, skill marquee, manifesto and stats, Studio (pinned horizontal gallery), About (skill index), Journal (scroll-drawn timeline), Reach Us and footer wordmark.

## Style

Minimal, dark, cinematic. Liquid glass is limited to navigation controls, buttons, and content cards. No decorative blobs, radial gradients, or scrim overlays on the film. Outline type (`.text-outline`) is reserved for oversized background numerals, years, and the footer wordmark.

## Color

| Token | HSL |
| --- | --- |
| background | 201 100% 13% |
| foreground | 0 0% 100% |
| muted-foreground | 240 4% 66% |
| primary | 0 0% 100% |
| primary-foreground | 0 0% 4% |
| secondary / muted / accent | 0 0% 10% |
| border / input | 0 0% 18% |

## Typography

- Display: Instrument Serif
- Body: Inter 400 / 500
- `--font-display` and `--font-body` on `:root`
- Headings set `fontFamily: 'Instrument Serif', serif`

## Motion

Hero uses `fade-rise` at 0s, 0.2s, and 0.4s. Headings rise word by word from a mask, triggered on the heading, not the clipped word. Only one section pins: Studio, at 1024px and wider. Smaller screens get a vertical grid. Lenis smooths scroll. A custom cursor and magnetic buttons appear only for fine pointers. Honor `prefers-reduced-motion` and `prefers-reduced-transparency`. The background film autoplays muted, and pauses when reduced motion is requested. A visible pause control stays available.

## Stack

React, Vite, Tailwind CSS v3, TypeScript, shadcn/ui `Button` and `Dialog` (Radix), framer-motion, Lenis, React Three Fiber.
