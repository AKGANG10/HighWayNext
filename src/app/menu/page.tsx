import type { Metadata } from "next";
import { Disc } from "@/components/film/Disc";
import { DemoNotice } from "@/components/menu/DemoNotice";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { OpenBadge } from "@/components/ui/Badge";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Menu — Coffee, Tea, Snacks & Quick Food",
  description: "Browse the Highway Nest menu: coffee, chai, snacks, quick food and cold drinks. Add to your order and send it on WhatsApp.",
  alternates: { canonical: "/menu" },
  openGraph: { url: "/menu", title: "Highway Nest Menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Menu"
        title="Fuel for the next stretch."
        description="Hot cups, cold drinks and quick bites. Pick what you like, add it to your order and send it to us on WhatsApp."
        aside={
          <div aria-hidden="true" className="relative mx-auto h-[440px] max-w-md">
            <div className="absolute right-0 top-0 w-[64%]">
              <Disc src="/photos/menu/masala-chai.jpg" alt="" sizes="300px" priority />
            </div>
            <div className="absolute bottom-[2%] left-0 w-[44%]">
              <Disc src="/photos/menu/veg-puff.jpg" alt="" sizes="200px" />
            </div>
            <div className="absolute bottom-[18%] left-[40%] w-[24%]">
              <Disc src="/photos/menu/cold-coffee.jpg" alt="" sizes="120px" />
            </div>
          </div>
        }
      >
        <div className="flex flex-col items-start gap-4">
          <OpenBadge />
          <DemoNotice className="max-w-xl" />
        </div>
      </PageHero>
      <MenuBrowser />
    </>
  );
}
