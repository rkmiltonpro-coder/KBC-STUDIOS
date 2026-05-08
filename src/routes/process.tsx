import { createFileRoute } from "@tanstack/react-router";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { SectionHeader } from "@/components/SectionHeader";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — KBC Studios" },
      { name: "description", content: "Our cinematic production process: vision, music, visuals, editing, and delivery." },
      { property: "og:title", content: "Process — KBC Studios" },
      { property: "og:description", content: "A film-production workflow built for emotion, atmosphere, and cinematic precision." },
    ],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-40 pb-32">
      <div className="mb-16">
        <SectionHeader
          eyebrow="Process"
          title={<>HOW WE CRAFT <span className="text-gradient-gold">CINEMATIC EXPERIENCES</span></>}
          subtitle="From a single creative spark to a fully delivered cinematic universe — every step engineered for emotional impact."
        />
      </div>
      <ProcessTimeline />
    </section>
  );
}
