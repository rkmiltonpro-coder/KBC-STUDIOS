import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-cinematic.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Cinematic film studio with volumetric light"
          className="h-full w-full object-cover scale-110 animate-[float_20s_ease-in-out_infinite]"
          width={1920}
          height={1088}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/40" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/60"
            style={{
              left: `${(i * 41) % 100}%`,
              top: `${(i * 17) % 100}%`,
              opacity: 0.2 + ((i * 7) % 6) / 10,
              animation: `float ${6 + (i % 5)}s ease-in-out ${i * 0.3}s infinite`,
              filter: "blur(0.5px)",
            }}
          />
        ))}
      </div>

      <div className="absolute top-1/3 -left-32 h-[40rem] w-[40rem] rounded-full"
        style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--gold) 18%, transparent), transparent 60%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-40 w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-8 animate-[fade-up_0.8s_ease-out_both]">
          <Sparkles className="h-3 w-3 text-primary" />
          <span className="text-xs tracking-[0.25em] uppercase">KBC Studios</span>
        </div>

        <h1
          className="font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95] tracking-tight max-w-5xl"
          style={{ animation: "fade-up 1s cubic-bezier(0.22,1,0.36,1) 0.1s both" }}
        >
          CINEMATIC MUSIC
          <br />
          & VISUAL PRODUCTION
          <br />
          <span className="text-gradient-gold">WITHOUT LIMITS</span>
        </h1>

        <p
          className="mt-8 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed"
          style={{ animation: "fade-up 1s ease-out 0.4s both" }}
        >
          We craft cinematic music videos, immersive visual experiences, worship visuals,
          powerful sound production, and emotionally driven storytelling for artists,
          ministries, creators, and visionary brands.
        </p>

        <div
          className="mt-10 flex flex-wrap items-center gap-4"
          style={{ animation: "fade-up 1s ease-out 0.6s both" }}
        >
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium text-primary-foreground"
            style={{ background: "var(--gradient-gold)" }}
          >
            Explore Projects
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm glass hover:border-primary/60 transition-colors"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
}
