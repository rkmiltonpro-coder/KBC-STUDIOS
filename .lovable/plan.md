
# KBC Studios ✝️ — Cinematic Production Website

A dark, luxury, cinematic multi-page experience for RK Milton's music + visual production studio. Apple keynote / A24 / luxury film-house aesthetic — graphite blacks, silver, warm gold accents, glassmorphism, film grain, ambient glow, massive cinematic typography.

## Design System (src/styles.css)

Replace tokens with a dark cinematic palette (oklch):
- `--background` deep graphite black
- `--foreground` near-white silver
- `--card` charcoal w/ slight warmth
- `--primary` warm gold accent (CTA + glow)
- `--accent` cool silver highlight
- `--muted` graphite
- `--border` subtle silver at low opacity
- New tokens: `--gradient-cinematic`, `--gradient-gold`, `--shadow-glow`, `--shadow-elegant`, `--grain-opacity`
- Fonts: Inter for body, a display serif/condensed (Bebas Neue or Anton via Google Fonts) for massive cinematic headings
- Global film-grain overlay (SVG noise) + subtle vignette
- Smooth scroll behavior

Default to dark mode (apply `.dark` on `<html>` via root component or token-only dark palette in `:root`).

## Routes (TanStack Start, separate files)

```
src/routes/
  __root.tsx          (nav + footer + grain overlay + meta)
  index.tsx           (Home: hero + featured projects teaser + music teaser)
  work.tsx            (Featured Projects grid)
  process.tsx         (Film-strip 5-step process)
  capabilities.tsx    (Services + Storyboard wall + Tools)
  music.tsx           (Music section deep-dive)
  team.tsx            (RK Milton dossier + team)
  contact.tsx         (Glass form + Book a Call)
```

Each route gets unique `head()` meta (title, description, og:title, og:description).

## Shared Components (src/components/)

- `CinematicNav.tsx` — floating glass navbar, blur-on-scroll, Sound toggle, glowing "Book a Call"
- `Footer.tsx` — dark footer w/ logo, brand statement, socials (YouTube, Instagram, Email, WhatsApp), tools row
- `GrainOverlay.tsx` — fixed SVG noise layer
- `Hero.tsx` — fullscreen cinematic hero w/ layered gradient/video bg, particle layer, parallax text reveal, floating scroll indicator
- `ProjectCard.tsx` — glow-border card, hover zoom, category tag
- `ProcessTimeline.tsx` — horizontal film-strip with 5 steps, sprocket-hole aesthetic
- `StoryboardWall.tsx` — floating thumbnail grid, hover zoom
- `HangingServiceCard.tsx` — suspended card with subtle sway animation
- `MusicSection.tsx` — animated SVG waveform, studio mood, services list
- `TeamCard.tsx` — pinned dossier-style card w/ paper texture + tape
- `ContactForm.tsx` — glassmorphism form, glowing focus borders
- `SectionReveal.tsx` — IntersectionObserver fade/translate wrapper

## Hero Content

- Eyebrow: "KBC STUDIOS ✝️"
- H1: "CINEMATIC MUSIC & VISUAL PRODUCTION WITHOUT LIMITS"
- Sub: full provided copy
- CTAs: Explore Projects → /work, Start Your Project → /contact
- Background: layered cinematic image (generated) + animated particles + radial glow

## Sections per spec

1. **Featured Projects** — 6 categories (Cinematic Worship, Music Films, Visual Storytelling, Commercials, Trailer Experiences, Digital Film Production)
2. **Process** — 5 steps as film-strip
3. **Storyboard Wall** — floating moodboard grid w/ caption
4. **Services** — 11 hanging cards
5. **Music** — "Sound That Moves People", RK Milton 10+ yrs, 9 music services, waveform viz
6. **Team** — RK Milton featured dossier
7. **Contact** — glass form (Name, Email, Project Type, Message) + Book a Call
8. **Footer** — logo, statement, socials, Tools & Technology row (Runway, Kling, Veo, Midjourney, Leonardo, ElevenLabs, Suno, Krea — listed elegantly, no AI hype)

## Generated Assets (imagegen)

- `hero-cinematic.jpg` — futuristic cinematic landscape (premium tier for hero)
- `studio-music.jpg` — atmospheric recording studio
- `rk-milton-portrait.jpg` — cinematic portrait silhouette
- 6 project thumbnails — cinematic stills
- 6 storyboard thumbnails — moody film stills

## Animations

- CSS keyframes + Tailwind utilities: `animate-float`, `animate-shimmer`, `animate-grain`, `animate-sway`
- IntersectionObserver-based reveal (no heavy libs)
- Parallax via `transform: translateY(scrollY * factor)` in a small hook
- Smooth scroll via CSS `scroll-behavior: smooth`

## Copy Rules

- NEVER say "AI", "AI-powered", "Artificial Intelligence"
- USE: next-generation visuals, advanced visual generation, futuristic filmmaking, intelligent cinematic workflows, immersive visual engineering, etc.
- Music production framed as REAL professional studio work, 10+ yrs experience

## Out of Scope (this pass)

- No backend / Lovable Cloud (contact form is presentation-only with toast on submit)
- No real video files (use cinematic still + CSS motion; can swap to video later)
- No auth, no DB

## Deliverable

A polished, world-class cinematic site across 8 routes with consistent dark luxury design tokens, generated hero/section imagery, smooth reveals, and premium motion — ready to publish.
