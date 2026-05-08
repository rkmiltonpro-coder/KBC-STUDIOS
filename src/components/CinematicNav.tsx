import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Volume2, VolumeX, Menu, X } from "lucide-react";

const links = [
  { to: "/work", label: "Work" },
  { to: "/process", label: "Process" },
  { to: "/capabilities", label: "Capabilities" },
  { to: "/music", label: "Music" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
] as const;

export function CinematicNav() {
  const [scrolled, setScrolled] = useState(false);
  const [sound, setSound] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1280px,calc(100%-2rem))] transition-all duration-500 ${
        scrolled ? "scale-[0.98]" : ""
      }`}
    >
      <div
        className={`glass rounded-2xl px-4 md:px-6 py-3 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "shadow-elegant" : ""
        }`}
      >
        <Link to="/" className="group flex items-center gap-2">
          <span className="font-display text-xl md:text-2xl tracking-wider">
            KBC <span className="text-gradient-gold">Studios</span>
          </span>
          
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors relative group"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={() => setSound((s) => !s)}
            className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-full glass"
            aria-label="Toggle sound"
          >
            {sound ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">Sound {sound ? "On" : "Off"}</span>
          </button>
          <Link
            to="/contact"
            className="relative inline-flex items-center px-4 md:px-5 py-2 md:py-2.5 rounded-full text-sm font-medium text-primary-foreground overflow-hidden group"
            style={{ background: "var(--gradient-gold)" }}
          >
            <span className="relative z-10">Book a Call</span>
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ boxShadow: "0 0 40px -5px var(--gold)" }}
            />
          </Link>
          <button
            type="button"
            className="lg:hidden p-2 text-foreground"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1 animate-fade-in">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-xl text-foreground hover:bg-secondary/60 transition"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
