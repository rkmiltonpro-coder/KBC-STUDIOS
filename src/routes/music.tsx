import { createFileRoute } from "@tanstack/react-router";
import { MusicSection } from "@/components/MusicSection";

export const Route = createFileRoute("/music")({
  head: () => ({
    meta: [
      { title: "Music — KBC Studios" },
      { name: "description", content: "Professional studio music production by RK Milton — composition, mixing, mastering, and worship production with 10+ years of experience." },
      { property: "og:title", content: "Sound That Moves People — KBC Studios" },
      { property: "og:description", content: "10+ years of professional music production. Composition, mixing, mastering, worship and trailer music." },
    ],
  }),
  component: MusicPage,
});

function MusicPage() {
  return (
    <div className="pt-24">
      <MusicSection />
    </div>
  );
}
