import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeader } from "@/components/SectionHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — KBC Studios" },
      { name: "description", content: "Start your cinematic project with KBC Studios. Music videos, worship visuals, sound production, and storytelling." },
      { property: "og:title", content: "Contact — KBC Studios" },
      { property: "og:description", content: "Let's transform your music, story, or vision into an unforgettable cinematic experience." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-40 pb-32">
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
  );
}
