import type { Metadata } from "next";
import { ChapterFilm, type ChapterData } from "@/components/experience/ChapterFilm";
import { DepthStrip } from "@/components/experience/DepthStrip";
import { FacilitiesList } from "@/components/experience/FacilitiesList";
import { SceneNight } from "@/components/film/SceneNight";
import { FinalCTA } from "@/components/home/FinalCTA";
import { PageHero } from "@/components/ui/PageHero";
import { business } from "@/data/business";
import { gallery } from "@/data/gallery";
import { photos, slots } from "@/data/media";

export const metadata: Metadata = {
  title: "The Experience — The Road Doesn't Have to Be Rushed",
  description:
    "Arrive from the highway, refresh, sip a coffee, sit outside as the evening settles in, and continue your journey. The Highway Nest experience, open 24 hours.",
  alternates: { canonical: "/experience" },
  openGraph: { url: "/experience", title: "The Highway Nest Experience" },
};

const chapters: ChapterData[] = [
  {
    label: "Arrive",
    title: "Off the highway, into the Nest.",
    body: `Hours of tarmac, toll booths and trucks. Then, near ${business.highway.landmark}, the indicator ticks and the road finally gives you a reason to slow down.`,
    photo: photos.highwayTruck,
  },
  {
    label: "Refresh",
    title: "Stretch. Breathe. Reset.",
    body: "Step out of the car, roll your shoulders, breathe a little. Five minutes here changes the next five hours.",
    photo: photos.roadShade,
  },
  {
    label: "Coffee",
    title: "A proper cup, any hour.",
    body: "Strong coffee or a glass of hot chai — made fresh, whether it's noon or three in the morning.",
    photo: photos.latteArt,
  },
  {
    label: "Food",
    title: "Something to keep you going.",
    body: "Snacks and quick food that travel well — eat at a table, or take it with you through the drive-through.",
    photo: photos.samosaBasket,
  },
  {
    label: "Sit",
    title: "Sit a little longer.",
    body: "Pull up a chair outside. Watch the traffic roll past without being part of it for a while.",
    photo: photos.seatingDay,
  },
  {
    label: "Evening",
    title: "When the sky turns amber.",
    body: "The lights come on, the heat drops away, and the highway hum becomes background music. This is the hour to stay.",
    photo: photos.seatingEvening,
  },
  {
    label: "Together",
    title: "Room for everyone on the trip.",
    body: "Families on a holiday, friends on a road trip, long-haul drivers on the night shift — the Nest is for anyone who needs a pause.",
    photo: photos.milkTea,
  },
  {
    label: "Continue",
    title: "Back on the road, better.",
    body: "Refilled, refreshed and ready. The highway is still there — you're just in a better state to meet it.",
    photo: photos.roadSunset,
  },
];

export default function ExperiencePage() {
  const strip = ["g-chai", "g-night-chai", "g-lamps"].map((id) => gallery.find((g) => g.id === id)).filter((g) => g !== undefined);

  return (
    <>
      <PageHero
        eyebrow="More than a coffee stop"
        title="The road doesn't have to be rushed."
        description={<p>Highway Nest is where the journey pauses — not where it ends. Here&apos;s what a break here feels like.</p>}
        photo={slots.experienceHero}
      />
      <ChapterFilm chapters={chapters} title="Eight moments of one stop." />
      <SceneNight length={2.6} index={{ label: "Because the road doesn't keep office hours" }} />
      <FacilitiesList />
      <DepthStrip items={strip} title="Moments from the road." />
      <FinalCTA title="Come see it for yourself." secondary={{ href: "/visit", label: "Plan your visit" }} />
    </>
  );
}
