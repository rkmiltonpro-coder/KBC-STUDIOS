import { Reveal } from "./Reveal";
import worship from "@/assets/proj-worship.jpg";
import musicfilm from "@/assets/proj-musicfilm.jpg";
import story from "@/assets/proj-story.jpg";
import commercial from "@/assets/proj-commercial.jpg";
import trailer from "@/assets/proj-trailer.jpg";
import film from "@/assets/proj-film.jpg";

const projects = [
  { title: "Cinematic Worship Videos", tone: "Spiritual · Emotional", category: "Worship", img: worship },
  { title: "Music Films", tone: "Anthemic · Stylized", category: "Music", img: musicfilm },
  { title: "Visual Storytelling", tone: "Atmospheric · Bold", category: "Story", img: story },
  { title: "Cinematic Commercials", tone: "Luxury · Premium", category: "Brand", img: commercial },
  { title: "Trailer Experiences", tone: "Epic · Immersive", category: "Trailer", img: trailer },
  { title: "Digital Film Production", tone: "Future-driven · Crafted", category: "Film", img: film },
];

export function ProjectGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <Reveal key={p.title} delay={i * 80}>
          <article className="group relative overflow-hidden rounded-2xl glass shadow-elegant aspect-[4/5] cursor-pointer">
            <img
              src={p.img}
              alt={p.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ boxShadow: "inset 0 0 80px -10px var(--gold)" }}
            />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="inline-block text-[10px] tracking-[0.25em] uppercase text-primary/90 mb-3">
                {p.category}
              </span>
              <h3 className="font-display text-2xl md:text-3xl leading-tight">{p.title}</h3>
              <p className="mt-2 text-xs text-muted-foreground">{p.tone}</p>
            </div>
            <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--gold)]" />
          </article>
        </Reveal>
      ))}
    </div>
  );
}
