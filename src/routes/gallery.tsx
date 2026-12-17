import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EmberCanvas } from "@/components/site/EmberCanvas";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { img, vid } from "@/lib/media";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Ekasi Grillz SA | Photos & Reels" },
      { name: "description", content: "Flame-grilled plates, the team, the container store and event reels — the Ekasi Grillz gallery." },
      { property: "og:title", content: "Gallery — Ekasi Grillz SA" },
      { property: "og:description", content: "Photos and reels from the Ekasi Grillz fire." },
      { property: "og:image", content: img.stackedKota },
    ],
  }),
  component: GalleryPage,
});

type Filter = "All" | "Food" | "Team & Store" | "Events";

const PHOTOS: Array<{ src: string; alt: string; cat: Exclude<Filter, "All"> }> = [
  { src: img.glazedWings, alt: "Glazed wings hot off the grill", cat: "Food" },
  { src: img.stackedKota, alt: "Triple-stacked kota", cat: "Food" },
  { src: img.platterFeast, alt: "Grill master platter", cat: "Food" },
  { src: img.boardChickenChips, alt: "Chicken and chips board", cat: "Food" },
  { src: img.kotaPlatter4, alt: "Kota platters spread", cat: "Food" },
  { src: img.curryPlate3, alt: "Durban curry plate with a view", cat: "Food" },
  { src: img.closeupBite, alt: "Close-up grill bite", cat: "Food" },
  { src: img.gourmetBurger, alt: "Ekasi burger and chips", cat: "Food" },
  { src: img.sauceBottles, alt: "Signature sauce bottles", cat: "Food" },
  { src: img.skewerGrillPlatter, alt: "Skewer and rib board", cat: "Food" },
  { src: img.teamCelebration, alt: "Team celebrating outside the store", cat: "Team & Store" },
  { src: img.chefServing, alt: "Chef serving a fresh platter", cat: "Team & Store" },
  { src: img.ownerPortrait, alt: "Founder at the container store", cat: "Team & Store" },
  { src: img.storeExterior, alt: "The Ekasi Grillz container store", cat: "Team & Store" },
  { src: img.deliveryScooter, alt: "Delivery scooter ready to roll", cat: "Team & Store" },
  { src: img.chefHoldingBoard, alt: "Grill master holding a chicken board", cat: "Team & Store" },
  { src: img.eventCrowd, alt: "Crowd at an event", cat: "Events" },
  { src: img.eventGazebo, alt: "Partner gazebo on event day", cat: "Events" },
  { src: img.radioBroadcast, alt: "Live radio broadcast", cat: "Events" },
  { src: img.anniversaryCake, alt: "5th anniversary cake", cat: "Events" },
  { src: img.drinksTakeaway, alt: "Drinks and takeaway boxes", cat: "Events" },
];

const REELS = [
  { src: vid.wingsRibs, label: "Wings & ribs plate" },
  { src: vid.chickenPlate, label: "Chicken & chips" },
  { src: vid.streetSide, label: "Street-side service" },
  { src: vid.festiveTeam, label: "Festive team shoot" },
  { src: vid.shawarmaSpecial, label: "Shawarma special" },
  { src: vid.pressFeature, label: "Press feature" },
];

const FILTERS: Filter[] = ["All", "Food", "Team & Store", "Events"];

function GalleryPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? PHOTOS : PHOTOS.filter((p) => p.cat === filter);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-charcoal-deep pt-32 pb-16">
        <EmberCanvas density={0.05} />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h1 className="font-display text-6xl text-gradient-fire sm:text-7xl">THE GALLERY</h1>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">Every photo and reel below is straight from our fire in Ntuzuma.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2 font-display tracking-[0.12em] transition-all duration-300 ${
                filter === f ? "border-ember bg-primary text-primary-foreground glow-ember" : "border-border text-muted-foreground hover:border-ember hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <Reveal stagger key={filter} className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4 [&>figure]:mb-4">
          {shown.map((p) => (
            <figure key={p.src} className="group relative break-inside-avoid overflow-hidden rounded-xl border border-border">
              <img src={p.src} alt={p.alt} loading="lazy" className="w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-charcoal-deep/95 to-transparent px-4 pb-3 pt-10 text-xs text-foreground transition-transform duration-500 group-hover:translate-y-0">
                {p.alt}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      <section className="border-t border-border bg-charcoal-deep smoke-overlay">
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading kicker="GRILL CAM" title="The Reels" description="Hover to feel the heat — live footage from the grill, events and behind the scenes." />
          <Reveal stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REELS.map((r) => (
              <figure key={r.src} className="group overflow-hidden rounded-2xl border border-border transition-shadow duration-500 hover:glow-ember">
                <video
                  src={r.src}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="aspect-[9/14] w-full object-cover"
                  onMouseEnter={(e) => void e.currentTarget.play()}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                  onClick={(e) => (e.currentTarget.paused ? void e.currentTarget.play() : e.currentTarget.pause())}
                />
                <figcaption className="bg-card px-4 py-3 font-display tracking-[0.15em] text-gold">{r.label}</figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
