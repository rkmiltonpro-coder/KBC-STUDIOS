import { createFileRoute } from "@tanstack/react-router";
import { HangingServices } from "@/components/HangingServices";
import { StoryboardWall } from "@/components/StoryboardWall";
import { SectionHeader } from "@/components/SectionHeader";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "Capabilities — KBC Studios" },
      { name: "description", content: "Cinematic music videos, visual film production, worship visuals, mixing, motion graphics, and more." },
      { property: "og:title", content: "Capabilities — KBC Studios" },
      { property: "og:description", content: "A full-spectrum cinematic studio for visuals and professional sound." },
    ],
  }),
  component: CapabilitiesPage,
});

function CapabilitiesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pt-40 pb-20">
        <SectionHeader
          eyebrow="Capabilities"
          title={<>EVERYTHING WE <span className="text-gradient-gold">CRAFT</span></>}
          subtitle="From intimate worship moments to large-scale cinematic productions — built end to end inside the studio."
        />
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-32">
        <HangingServices />
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="mb-10">
          <SectionHeader
            eyebrow="Visual Wall"
            title={<>MOODS, FRAMES <span className="text-gradient-gold">& ATMOSPHERES</span></>}
          />
        </div>
        <StoryboardWall />
      </section>
    </>
  );
}
