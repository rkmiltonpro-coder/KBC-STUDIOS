import { createFileRoute } from "@tanstack/react-router";
import { TeamDossier } from "@/components/TeamDossier";
import { SectionHeader } from "@/components/SectionHeader";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — KBC Studios" },
      { name: "description", content: "Meet RK Milton, founder and creative director of KBC Studios — 10+ years of cinematic music and visual production." },
      { property: "og:title", content: "The Team — KBC Studios" },
      { property: "og:description", content: "Led by RK Milton — Founder, Music Producer, and Creative Director." },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-40 pb-32">
      <div className="mb-16 text-center">
        <SectionHeader
          align="center"
          eyebrow="The Studio"
          title={<>BEHIND THE <span className="text-gradient-gold">VISION</span></>}
          subtitle="A creative team led by RK Milton — designing cinematic worlds with sound and story."
        />
      </div>
      <TeamDossier />
    </section>
  );
}
