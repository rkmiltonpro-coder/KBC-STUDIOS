import { useEffect, useState } from "react";
import { ArrowRight, Calendar, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const CALENDLY_URL = "https://calendly.com/kbcstuidos/creative-discovery-session";

declare global {
  interface Window {
    Calendly?: any;
  }
}

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [showCalendly, setShowCalendly] = useState(false);
  const [booked, setBooked] = useState(false);

  // Load Calendly script once when widget is opened
  useEffect(() => {
    if (!showCalendly) return;
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://assets.calendly.com/assets/external/widget.js"]'
    );
    if (!existing) {
      const s = document.createElement("script");
      s.src = "https://assets.calendly.com/assets/external/widget.js";
      s.async = true;
      document.body.appendChild(s);
    }
    const link = document.querySelector(
      'link[href="https://assets.calendly.com/assets/external/widget.css"]'
    );
    if (!link) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(l);
    }
  }, [showCalendly]);

  // Listen for Calendly booking completion
  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (
        e.data?.event &&
        typeof e.data.event === "string" &&
        e.data.event.indexOf("calendly") === 0
      ) {
        if (e.data.event === "calendly.event_scheduled") {
          setBooked(true);
          toast.success("Creative session scheduled.");
        }
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!booked) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent. We'll be in touch soon.");
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  const inputCls =
    "w-full bg-transparent border border-border/80 rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/70 focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--gold)_25%,transparent)] transition-all";

  return (
    <form
      onSubmit={onSubmit}
      className="glass-strong rounded-2xl p-6 md:p-10 max-w-3xl mx-auto shadow-elegant"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground">Name</span>
          <input required name="name" className={`${inputCls} mt-2`} placeholder="Your full name" />
        </label>
        <label className="block">
          <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground">Email</span>
          <input required type="email" name="email" className={`${inputCls} mt-2`} placeholder="you@studio.com" />
        </label>
        <label className="block md:col-span-2">
          <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground">Project Type</span>
          <select required name="type" className={`${inputCls} mt-2`} defaultValue="">
            <option value="" disabled>Select a project type</option>
            <option>Music Production</option>
            <option>Cinematic Visuals</option>
            <option>Worship Media</option>
            <option>Brand Film</option>
            <option>Social Media Content</option>
            <option>Creative Consultation</option>
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground">Message</span>
          <textarea required name="message" rows={5} className={`${inputCls} mt-2 resize-none`} placeholder="Tell us about your vision…" />
        </label>
      </div>

      {/* Schedule Your Creative Session box */}
      <div className="mt-8 rounded-2xl border border-border/70 bg-gradient-to-b from-card/60 to-background/40 p-6 md:p-8 backdrop-blur-md">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-[220px]">
            <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
              Schedule Your <span className="text-gradient-gold">Creative Session</span>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-xl">
              Choose a suitable time to discuss your vision, production goals, music, or cinematic project.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCalendly((v) => !v)}
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_-8px_var(--gold)]"
            style={{ background: "var(--gradient-gold)" }}
          >
            <Calendar className="h-4 w-4" />
            {showCalendly ? "Hide Calendar" : "Book a Session"}
          </button>
        </div>

        {/* Calendly inline embed with smooth expand */}
        <div
          className={`grid transition-all duration-700 ease-out ${
            showCalendly ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0 mt-0"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className="calendly-inline-widget rounded-xl overflow-hidden border border-border/60"
              data-url={`${CALENDLY_URL}?hide_gdpr_banner=1&background_color=0b0b0d&text_color=f5f5f5&primary_color=d4af37`}
              style={{ minWidth: "280px", height: "700px" }}
            />
          </div>
        </div>

        {booked && (
          <div className="mt-5 flex items-center gap-2 text-sm text-primary animate-fade-in">
            <CheckCircle2 className="h-4 w-4" />
            Creative session successfully scheduled. You can now submit your project details.
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={loading || !booked}
          aria-disabled={!booked}
          title={booked ? "Send your message" : "Please book a creative session first"}
          className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium text-primary-foreground transition-all duration-500 ${
            booked
              ? "opacity-100 blur-0 hover:scale-[1.02] cursor-pointer animate-scale-in"
              : "opacity-40 blur-[2px] cursor-not-allowed pointer-events-none"
          }`}
          style={{ background: "var(--gradient-gold)" }}
        >
          {loading ? "Sending…" : "Send Message"}
          <ArrowRight className="h-4 w-4" />
        </button>
        {!booked && (
          <span className="text-xs text-muted-foreground/80">
            Book a session above to unlock submission.
          </span>
        )}
      </div>
    </form>
  );
}
