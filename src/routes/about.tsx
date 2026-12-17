import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame, GraduationCap, Newspaper, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmberCanvas } from "@/components/site/EmberCanvas";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { img, vid } from "@/lib/media";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Ekasi Grillz SA | Born Ekasi, Built on Flame" },
      { name: "description", content: "From a container kitchen in Ntuzuma to a township landmark — the five-year story of Ekasi Grillz SA." },
      { property: "og:title", content: "Our Story — Ekasi Grillz SA" },
      { property: "og:description", content: "From a container kitchen in Ntuzuma to a township landmark." },
      { property: "og:image", content: img.teamCelebration },
    ],
  }),
  component: AboutPage,
});

const TIMELINE = [
  { year: "2020", title: "The First Flame", text: "Ekasi Grillz fires up in Ntuzuma — a container kitchen, a grill, and a dream to bring premium flavour ekasi." },
  { year: "2023", title: "Signature Sauces", text: "Our Mild, Hot and Ziyakhipha sauces get bottled — the fire goes home with our customers." },
  { year: "2024", title: "In the Press", text: "Featured in the papers as a township business uplifting lokishini life, and backing local matric learners." },
  { year: "2025", title: "Five Years of Fire", text: "5th anniversary celebrated live on air with Izwi Lomzansi 98.0FM and Inanda 88.4FM broadcasts from the store." },
];

function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-charcoal-deep pt-32 pb-20">
        <EmberCanvas density={0.06} />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h1 className="font-display text-6xl text-gradient-fire sm:text-7xl">OUR STORY</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Born ekasi, built on flame. This is the journey of a container kitchen in Ntuzuma that became a Durban township landmark.
          </p>
        </div>
      </section>

      {/* Founder */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <img src={img.ownerPortrait} alt="The founder of Ekasi Grillz at the container store" loading="lazy" className="rounded-2xl border border-border object-cover glow-ember" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-display tracking-[0.3em] text-gold">THE GRILL MASTER</p>
            <h2 className="mt-3 text-5xl text-gradient-fire">Premium Taste, Ekasi Soul</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Ekasi Grillz was built on a simple belief: world-class food shouldn't need a postcode in the suburbs. From the bright orange container store in Ntuzuma, our team grills over real coals daily — chicken, kotas, shawarmas and curry plates that pull people from across KwaZulu-Natal.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <span className="text-gold font-display tracking-widest">"ZIYAKHIPHA!"</span> isn't just a slogan — it's the sound of the township showing up, showing off and eating well.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-y border-border bg-charcoal-deep smoke-overlay">
        <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading kicker="THE JOURNEY" title="Five Years of Fire" />
          <div className="relative mt-14 space-y-10 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-ember before:via-gold before:to-transparent sm:before:left-1/2">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} className={`relative flex gap-6 sm:w-1/2 ${i % 2 ? "sm:ml-auto sm:pl-10" : "sm:flex-row-reverse sm:pr-10 sm:text-right"}`}>
                <span className="absolute left-2.5 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary glow-ember sm:left-auto sm:right-auto" style={{ [i % 2 ? "left" : "right"]: "-10px" } as React.CSSProperties}>
                  <Flame className="h-3 w-3 text-primary-foreground" />
                </span>
                <div className="ml-10 sm:ml-0">
                  <p className="font-display text-3xl text-gold text-glow-gold">{t.year}</p>
                  <h3 className="mt-1 font-display text-2xl tracking-wide">{t.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team + community */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading kicker="MORE THAN A GRILL" title="Team & Community" description="Radio broadcasts, men's conferences, free chicken wraps for matric learners — we cook for the community that raised us." />
        <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <figure className="surface-card overflow-hidden">
            <img src={img.chefServing} alt="Chef serving a fresh platter with a smile" loading="lazy" className="h-72 w-full object-cover" />
            <figcaption className="flex items-center gap-2 p-4 text-sm text-muted-foreground"><Flame className="h-4 w-4 text-ember" /> The team that keeps the coals burning</figcaption>
          </figure>
          <figure className="surface-card overflow-hidden">
            <img src={img.communityMatric} alt="Ekasi Grillz congratulating the matric class with free chicken wraps" loading="lazy" className="h-72 w-full object-cover" />
            <figcaption className="flex items-center gap-2 p-4 text-sm text-muted-foreground"><GraduationCap className="h-4 w-4 text-gold" /> Free wraps for every matric pass in Ntuzuma</figcaption>
          </figure>
          <figure className="surface-card overflow-hidden">
            <img src={img.radioBroadcast} alt="Live radio broadcast from the store" loading="lazy" className="h-72 w-full object-cover" />
            <figcaption className="flex items-center gap-2 p-4 text-sm text-muted-foreground"><Radio className="h-4 w-4 text-ember" /> Live on air with KZN's community stations</figcaption>
          </figure>
        </Reveal>

        <Reveal className="mt-14 grid items-center gap-10 rounded-2xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 font-display tracking-[0.3em] text-gold"><Newspaper className="h-4 w-4" /> IN THE PRESS</p>
            <h2 className="mt-3 text-4xl text-gradient-fire">"Uplifting Lokishini Life"</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Featured in national press for building a business that improves township life — proof that ekasi excellence travels.
            </p>
            <Button asChild className="mt-6 font-display tracking-[0.15em] glow-ember"><Link to="/contact">Get In Touch</Link></Button>
          </div>
          <video src={vid.pressFeature} muted loop playsInline autoPlay preload="metadata" className="mx-auto w-full max-w-sm rounded-xl border border-border" />
        </Reveal>
      </section>
    </div>
  );
}
