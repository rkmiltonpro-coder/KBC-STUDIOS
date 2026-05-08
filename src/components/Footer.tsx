import { Link } from "@tanstack/react-router";
import { Youtube, Instagram, Linkedin } from "lucide-react";

const tools = ["Runway", "Kling", "Veo", "Midjourney", "Leonardo", "ElevenLabs", "Suno", "Krea"];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border/60">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="font-display text-3xl tracking-wider">
                KBC <span className="text-gradient-gold">Studios</span>
              </span>
              
            </div>
            <p className="mt-5 max-w-md text-muted-foreground leading-relaxed">
              A cinematic music and visual production house — crafting emotional stories,
              immersive worship visuals, and future-driven filmmaking for visionary creators.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Instagram, href: "#" },
                { Icon: Youtube, href: "#" },
                { Icon: Linkedin, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="h-10 w-10 grid place-items-center rounded-full glass hover:border-primary/60 transition-colors"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Studio</h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/work" className="hover:text-primary transition-colors">Work</Link></li>
              <li><Link to="/process" className="hover:text-primary transition-colors">Process</Link></li>
              <li><Link to="/capabilities" className="hover:text-primary transition-colors">Capabilities</Link></li>
              <li><Link to="/music" className="hover:text-primary transition-colors">Music</Link></li>
              <li><Link to="/team" className="hover:text-primary transition-colors">Team</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Creative Tools & Technology
            </h4>
            <p className="mt-3 text-xs text-muted-foreground/80">
              Part of our intelligent cinematic workflow.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {tools.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-full text-xs glass border border-border/60 hover:border-primary/50 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} KBC Studios. Cinematic visuals without limits.</p>
          <p className="font-display tracking-[0.3em]">FOUNDED BY RK MILTON</p>
        </div>
      </div>
    </footer>
  );
}
