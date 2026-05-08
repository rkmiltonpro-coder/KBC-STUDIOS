import portrait from "@/assets/rk-milton.jpg";
import { Reveal } from "./Reveal";

export function TeamDossier() {
  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Pin */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-4 z-20">
        <div className="h-5 w-5 rounded-full bg-destructive shadow-[0_0_12px_oklch(0.65_0.22_25)] ring-4 ring-background" />
      </div>
      <Reveal>
        <div
          className="glass-strong rounded-2xl p-6 md:p-10 grid md:grid-cols-[280px_1fr] gap-8 items-start shadow-elegant"
          style={{
            backgroundImage:
              "linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, transparent), color-mix(in oklab, var(--card) 60%, transparent)), url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence baseFrequency='0.7' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.1'/></svg>\")",
            transform: "rotate(-0.6deg)",
          }}
        >
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-xl gold-border">
              <img src={portrait} alt="RK Milton portrait" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <span className="absolute -top-2 -left-2 px-2 py-1 text-[9px] tracking-[0.3em] uppercase bg-destructive text-destructive-foreground rounded">
              Founder
            </span>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-primary/90">Dossier · 001</p>
            <h3 className="mt-2 font-display text-5xl md:text-6xl tracking-tight">RK MILTON</h3>
            <p className="mt-2 text-muted-foreground tracking-wide">
              Founder · Music Producer · Creative Director
            </p>

            <div className="my-6 h-px bg-gradient-to-r from-primary/60 via-foreground/20 to-transparent" />

            <p className="text-base leading-relaxed text-foreground/85">
              With over <span className="text-primary">10+ years</span> of experience in music
              production and cinematic storytelling, RK Milton leads KBC Studios with a vision
              focused on emotional impact, cinematic quality, and immersive creative experiences.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-4 text-sm">
              {[
                ["Years", "10+"],
                ["Disciplines", "Music · Film"],
                ["Vision", "Cinematic"],
              ].map(([k, v]) => (
                <div key={k} className="glass rounded-lg p-4">
                  <dt className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">{k}</dt>
                  <dd className="mt-1 font-display text-xl text-gradient-gold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
