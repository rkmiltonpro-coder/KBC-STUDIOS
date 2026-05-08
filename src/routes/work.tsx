import { createFileRoute } from "@tanstack/react-router";
import { ProjectGrid } from "@/components/ProjectGrid";
import { SectionHeader } from "@/components/SectionHeader";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — KBC Studios" },
      { name: "description", content: "Selected cinematic music videos, worship visuals, trailers, and brand films by KBC Studios." },
      { property: "og:title", content: "Work — KBC Studios" },
      { property: "og:description", content: "Selected cinematic projects across music, ministry, brand, and storytelling." },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-40 pb-32">
      <div className="mb-14">
        <SectionHeader
          eyebrow="Selected Work"
          title={<>A REEL OF <span className="text-gradient-gold">CINEMATIC WORLDS</span></>}
          subtitle="Music films, worship visuals, brand cinematics, and immersive trailers — every project is its own universe."
        />
      </div>
      <ProjectGrid />
    </section>
  );
}
