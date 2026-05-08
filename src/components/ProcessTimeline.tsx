import { Reveal } from "./Reveal";

const steps = [
  { n: "01", t: "Vision & Concept", d: "Creative direction and emotional storytelling development." },
  { n: "02", t: "Music & Sound", d: "Professional composition, arrangement, and sonic production." },
  { n: "03", t: "Visual Development", d: "Advanced cinematic scene creation and visual experimentation." },
  { n: "04", t: "Editing & Color", d: "Film editing, cinematic transitions, color grading, and visual polish." },
  { n: "05", t: "Final Delivery", d: "Multi-platform cinematic delivery for digital, streaming, and live." },
];

export function ProcessTimeline() {
  return (
    <div className="relative">
      {/* Film strip top sprockets */}
      <div className="hidden md:flex justify-between mb-3 px-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="h-3 w-5 rounded-sm bg-foreground/10" />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 100}>
            <div className="relative h-full glass rounded-xl p-6 group hover:border-primary/40 transition-colors overflow-hidden">
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(ellipse at top, color-mix(in oklab, var(--gold) 14%, transparent), transparent 70%)" }}
              />
              <div className="relative">
                <div className="font-display text-5xl text-gradient-gold">{s.n}</div>
                <h3 className="mt-4 font-display text-xl tracking-wide">{s.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
              <span className="absolute bottom-4 right-4 h-1.5 w-1.5 rounded-full bg-primary/60 group-hover:bg-primary transition-colors shadow-[0_0_10px_var(--gold)]" />
            </div>
          </Reveal>
        ))}
      </div>

      <div className="hidden md:flex justify-between mt-3 px-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="h-3 w-5 rounded-sm bg-foreground/10" />
        ))}
      </div>
    </div>
  );
}
