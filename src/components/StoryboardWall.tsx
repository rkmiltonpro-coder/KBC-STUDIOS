import { Reveal } from "./Reveal";
import a from "@/assets/proj-worship.jpg";
import b from "@/assets/proj-musicfilm.jpg";
import c from "@/assets/proj-story.jpg";
import d from "@/assets/proj-commercial.jpg";
import e from "@/assets/proj-trailer.jpg";
import f from "@/assets/proj-film.jpg";

const tiles = [
  { img: a, span: "md:col-span-2 md:row-span-2", label: "Worship · Light" },
  { img: e, span: "", label: "Trailer · Scale" },
  { img: c, span: "", label: "Story · Mood" },
  { img: b, span: "md:col-span-2", label: "Music · Stage" },
  { img: d, span: "", label: "Brand · Luxury" },
  { img: f, span: "", label: "Set · Craft" },
];

export function StoryboardWall() {
  return (
    <div className="grid gap-3 md:grid-cols-4 md:auto-rows-[180px]">
      {tiles.map((t, i) => (
        <Reveal key={i} delay={i * 60} className={`${t.span}`}>
          <div className="group relative h-full min-h-[180px] overflow-hidden rounded-xl glass">
            <img
              src={t.img}
              alt={t.label}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 text-[10px] tracking-[0.3em] uppercase text-foreground/80">
              {t.label}
            </span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
