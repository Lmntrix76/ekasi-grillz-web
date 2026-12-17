import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EmberCanvas } from "@/components/site/EmberCanvas";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SpiceFlames } from "@/components/site/SpiceFlames";
import { img } from "@/lib/media";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Ekasi Grillz SA | Flame-Grilled Chicken, Kotas & Shawarma" },
      { name: "description", content: "Full flame-grilled chicken from R99.99, stacked kotas, shawarma specials, Durban curry plates and signature sauces." },
      { property: "og:title", content: "The Ekasi Grillz Menu" },
      { property: "og:description", content: "Flame-grilled chicken, kotas, shawarma and more — straight off the coals in Ntuzuma." },
      { property: "og:image", content: img.platterFeast },
    ],
  }),
  component: MenuPage,
});

type Category = "All" | "Grills" | "Kotas & Street" | "Plates" | "Sauces & Sides";

interface Dish {
  name: string;
  price: string;
  desc: string;
  image: string;
  spice: number;
  category: Exclude<Category, "All">;
}

const DISHES: Dish[] = [
  { name: "Full Flame-Grilled Chicken", price: "R99.99", desc: "Whole bird over open coals with our signature ember baste.", image: img.flameChickenChips, spice: 2, category: "Grills" },
  { name: "Full Chicken & Chips", price: "R129.99", desc: "The full bird plus golden township-style chips.", image: img.boardChickenChips, spice: 2, category: "Grills" },
  { name: "Glazed Grill Wings", price: "R69.99", desc: "Sticky, smoky wings finished with a metallic-gold honey glaze.", image: img.glazedWings, spice: 2, category: "Grills" },
  { name: "Grill Master Platter", price: "R199.99", desc: "Ribs, wings, quarter chicken and chips — built for the crew.", image: img.platterFeast, spice: 3, category: "Grills" },
  { name: "Skewer & Rib Board", price: "R149.99", desc: "Char-grilled skewers and glazed ribs with double chips.", image: img.skewerGrillPlatter, spice: 2, category: "Grills" },
  { name: "Triple-Stack Kota", price: "R65", desc: "Township legend — layered, loaded and stacked to the sky.", image: img.stackedKota, spice: 1, category: "Kotas & Street" },
  { name: "Classic Loaded Kota", price: "R45", desc: "Fresh quarter loaf packed with grill favourites and ekasi sauce.", image: img.kotaPlatter1, spice: 1, category: "Kotas & Street" },
  { name: "Kota Party Platter", price: "R120", desc: "Sliced and drizzled for sharing — perfect for the squad.", image: img.kotaPlatter3, spice: 1, category: "Kotas & Street" },
  { name: "Ekasi Beef Burger & Chips", price: "R70", desc: "Flame-grilled patty, melted cheese, toasted brioche.", image: img.gourmetBurger, spice: 1, category: "Kotas & Street" },
  { name: "Shawarma & Energy Drink", price: "R40", desc: "Our famous shawarma combo — the lunchtime fix.", image: img.kotaPlatter2, spice: 2, category: "Kotas & Street" },
  { name: "Durban Curry Plate", price: "R85", desc: "Rich township curry with dombolo and fresh salsa.", image: img.curryPlate1, spice: 3, category: "Plates" },
  { name: "Curry & Dombolo Special", price: "R95", desc: "Sunday-style plate with steamed bread and all the gravy.", image: img.curryPlate2, spice: 3, category: "Plates" },
  { name: "Grill Bite Board", price: "R75", desc: "Char-cut bites with dipping sauce, straight off the fire.", image: img.closeupBite, spice: 2, category: "Plates" },
  { name: "Ekasi Signature Sauces", price: "R60", desc: "Mild, Hot & Ziyakhipha — bottled in-house. Take the fire home.", image: img.sauceBottles, spice: 3, category: "Sauces & Sides" },
  { name: "Cold Drinks & Combos", price: "from R15", desc: "Ice-cold drinks and takeaway combos for the road.", image: img.drinksTakeaway, spice: 0, category: "Sauces & Sides" },
];

const CATEGORIES: Category[] = ["All", "Grills", "Kotas & Street", "Plates", "Sauces & Sides"];

function MenuPage() {
  const [cat, setCat] = useState<Category>("All");
  const shown = cat === "All" ? DISHES : DISHES.filter((d) => d.category === cat);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-charcoal-deep pt-32 pb-16">
        <EmberCanvas density={0.05} />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h1 className="font-display text-6xl text-gradient-fire sm:text-7xl">THE MENU</h1>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Everything grilled over real coals. Spice flames show the heat — three flames means <span className="text-gold">Ziyakhipha!</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-5 py-2 font-display tracking-[0.12em] transition-all duration-300 ${
                cat === c
                  ? "border-ember bg-primary text-primary-foreground glow-ember"
                  : "border-border text-muted-foreground hover:border-ember hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <Reveal stagger key={cat} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((d) => (
            <article key={d.name} className="surface-card group overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/80 to-transparent" />
                <span className="absolute bottom-3 right-3 rounded-full bg-charcoal-deep/85 px-3 py-1 font-display text-lg text-gold text-glow-gold">{d.price}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl tracking-wide">{d.name}</h3>
                  <SpiceFlames level={d.spice} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
              </div>
            </article>
          ))}
        </Reveal>

        <Reveal className="mt-16 grid items-center gap-8 rounded-2xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-2">
          <img src={img.menuBoard} alt="The in-store Ekasi Grillz menu board" loading="lazy" className="rounded-xl border border-border object-cover" />
          <div>
            <h2 className="text-4xl text-gradient-fire">The Board at the Store</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              This is the real menu board hanging at our container store in Ntuzuma — burgers, hot dips, wings, kotas, shawarmas and more. Call <a href="tel:+27782066150" className="text-ember hover:underline">078 206 6150</a> to order ahead.
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
