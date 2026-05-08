import { createFileRoute, Link } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { StoryboardWall } from "@/components/StoryboardWall";
import { MusicSection } from "@/components/MusicSection";
import { TeamDossier } from "@/components/TeamDossier";
import { ContactForm } from "@/components/ContactForm";
import { HangingServices } from "@/components/HangingServices";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KBC Studios ✝ — Cinematic Music & Visual Production" },
      {
        name: "description",
        content:
          "Cinematic music videos, worship visuals, sound production, and immersive storytelling by RK Milton and KBC Studios.",
      },
      { property: "og:title", content: "KBC Studios — Cinematic Visuals Without Limits" },
      { property: "og:description", content: "Premium cinematic music + visual production for artists, ministries, and visionary creators." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* Featured Projects */}
      <section className="mx-auto max-w-7xl px-6 py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            eyebrow="Selected Work"
            title={<>FEATURED <span className="text-gradient-gold">PROJECTS</span></>}
            subtitle="A glimpse into the cinematic universes we craft for artists, brands, and ministries."
          />
          <Reveal delay={200}>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <ProjectGrid />
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-6 py-32 bg-cinematic rounded-[3rem]">
        <div className="mb-14">
          <SectionHeader
            eyebrow="Process"
            title={<>HOW WE CREATE <br /><span className="text-gradient-gold">CINEMATIC EXPERIENCES</span></>}
            subtitle="A film-production workflow refined for emotion, atmosphere, and immersive storytelling."
          />
        </div>
        <ProcessTimeline />
      </section>

      {/* Storyboard */}
      <section className="mx-auto max-w-7xl px-6 py-32">
        <div className="mb-14">
          <SectionHeader
            eyebrow="Visual Wall"
            title={<>FRAMES <span className="text-gradient-gold">& MOODS</span></>}
            subtitle="Every frame is designed to create atmosphere, emotion, and unforgettable cinematic storytelling."
          />
        </div>
        <StoryboardWall />
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-32">
        <div className="mb-20 text-center">
          <SectionHeader
            align="center"
            eyebrow="Capabilities"
            title={<>WHAT WE <span className="text-gradient-gold">CRAFT</span></>}
            subtitle="A full-spectrum studio for cinematic visuals and professional sound."
          />
        </div>
        <HangingServices />
      </section>

      {/* Music */}
      <MusicSection />

      {/* Team */}
      <section className="mx-auto max-w-7xl px-6 py-32">
        <div className="mb-16 text-center">
          <SectionHeader
            align="center"
            eyebrow="The Studio"
            title={<>BEHIND THE <span className="text-gradient-gold">VISION</span></>}
          />
        </div>
        <TeamDossier />
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-32">
        <div className="mb-12 text-center">
          <SectionHeader
            align="center"
            eyebrow="Contact"
            title={<>READY TO CREATE <br /><span className="text-gradient-gold">SOMETHING POWERFUL?</span></>}
            subtitle="Let's transform your music, story, or vision into an unforgettable cinematic experience."
          />
        </div>
        <ContactForm />
      </section>
    </>
  );
}
