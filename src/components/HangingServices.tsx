import { Reveal } from "./Reveal";

const services = [
  "Cinematic Music Videos",
  "Visual Film Production",
  "Music Production",
  "Mixing & Mastering",
  "Worship Visuals",
  "Trailer Music",
  "Soundtrack Production",
  "Cinematic Editing",
  "Motion Graphics",
  "Short Films",
  "Social Visual Content",
];

export function HangingServices() {
  return (
    <div className="relative pt-12">
      {/* Hanging rail */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-foreground/30 to-transparent" />
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {services.map((s, i) => {
          const sway = (i % 2 === 0 ? "" : "[animation-delay:-2.5s]");
          return (
            <Reveal key={s} delay={i * 60}>
              <div className="relative flex flex-col items-center pt-2">
                {/* string */}
                <span className="h-10 w-px bg-foreground/30" />
                {/* pin */}
                <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--gold)] -mt-1" />
                <div
                  className={`mt-2 w-full glass rounded-lg p-6 origin-top hover:scale-[1.03] transition-transform shadow-elegant ${sway}`}
                  style={{
                    animation: "sway 6s ease-in-out infinite",
                    background:
                      "linear-gradient(180deg, color-mix(in oklab, var(--card) 75%, transparent), color-mix(in oklab, var(--card) 60%, transparent))",
                  }}
                >
                  <p className="font-display text-xl tracking-wide leading-tight">{s}</p>
                  <p className="mt-3 text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                    KBC · Service
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
