import { Reveal } from "./Reveal";
import studio from "@/assets/studio-music.jpg";
import { Music2, Mic, Disc3, Wand2, Headphones, Radio, Layers, Drum, AudioLines } from "lucide-react";

const services = [
  { i: Music2, t: "Composition" },
  { i: Layers, t: "Arrangement" },
  { i: Disc3, t: "Mixing & Mastering" },
  { i: Mic, t: "Worship Production" },
  { i: Wand2, t: "Background Scoring" },
  { i: Radio, t: "Trailer Music" },
  { i: Headphones, t: "Vocal Production" },
  { i: Drum, t: "Instrumental Production" },
  { i: AudioLines, t: "Sound Design" },
];

export function MusicSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={studio} alt="Recording studio" loading="lazy" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/85 to-background" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-32">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-primary/90 mb-4">Music Production</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight max-w-4xl">
            SOUND THAT
            <br />
            <span className="text-gradient-gold">MOVES PEOPLE.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            More than visuals — powerful music crafted with emotion, depth, and cinematic impact.
            Led by RK Milton with <span className="text-foreground">10+ years</span> of professional studio
            experience in music production and cinematic sound development.
          </p>
        </Reveal>

        {/* Waveform */}
        <Reveal delay={220}>
          <div className="mt-14 glass rounded-2xl p-6 md:p-8">
            <div className="flex items-end gap-1 h-24 md:h-32">
              {Array.from({ length: 80 }).map((_, i) => {
                const h = 20 + Math.abs(Math.sin(i * 0.45) * 50) + Math.abs(Math.cos(i * 0.13) * 30);
                return (
                  <span
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background: "var(--gradient-gold)",
                      animation: `glow-pulse ${3 + (i % 5)}s ease-in-out ${i * 0.04}s infinite`,
                      opacity: 0.45 + (i % 5) / 10,
                    }}
                  />
                );
              })}
            </div>
            <div className="mt-4 flex items-center justify-between text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
              <span>00:00</span>
              <span>Live Mix · Studio Master</span>
              <span>04:32</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={i * 50}>
              <div className="glass rounded-xl p-5 flex items-center gap-4 hover:border-primary/40 transition-colors group">
                <div className="h-11 w-11 rounded-lg grid place-items-center" style={{ background: "var(--gradient-gold)" }}>
                  <s.i className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-display text-lg tracking-wide">{s.t}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
