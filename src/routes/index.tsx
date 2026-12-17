import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmberCanvas } from "@/components/site/EmberCanvas";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SpiceFlames } from "@/components/site/SpiceFlames";
import { img, vid } from "@/lib/media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ekasi Grillz SA — Flame-Grilled Street Food, Ntuzuma Durban" },
      { name: "description", content: "Premium flame-grilled chicken, kotas and shawarmas from the heart of Ntuzuma, Durban. Ziyakhipha!" },
      { property: "og:title", content: "Ekasi Grillz SA — Flame-Grilled Street Food" },
      { property: "og:description", content: "Premium flame-grilled chicken, kotas and shawarmas from Ntuzuma, Durban." },
      { property: "og:image", content: img.glazedWings },
    ],
  }),
  component: HomePage,
});

const MARQUEE = ["FLAME-GRILLED", "SHISANYAMA", "KOTAS", "SHAWARMA", "EKASI PROUD", "ZIYAKHIPHA!"];

const FEATURED = [
  { name: "Full Flame-Grilled Chicken", price: "R99.99", image: img.flameChickenChips, spice: 2, desc: "Whole bird over open coals, basted in our signature ember glaze." },
  { name: "Triple-Stack Kota", price: "R65", image: img.stackedKota, spice: 1, desc: "Township legend — layered, loaded and stacked to the sky." },
  { name: "Grill Master Platter", price: "R199.99", image: img.platterFeast, spice: 3, desc: "Ribs, wings, chicken and chips. Built for the whole crew." },
];

function HomePage() {
  return (
    <div>
      {/* ===== Cinematic hero ===== */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <img src={img.glazedWings} alt="Flame-glazed wings hot off the Ekasi Grillz braai" className="absolute inset-0 h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep/80 via-charcoal-deep/60 to-background" />
        <EmberCanvas density={0.08} />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <Reveal>
            <p className="font-display text-sm tracking-[0.5em] text-gold text-glow-gold sm:text-base">NTUZUMA · DURBAN · KZN</p>
            <h1 className="mt-4 font-display text-7xl leading-[0.9] text-foreground sm:text-8xl lg:text-9xl">
              EKASI <span className="text-gradient-fire text-glow">GRILLZ</span>
            </h1>
            <p className="mt-2 font-display text-2xl tracking-[0.35em] text-gold animate-flicker sm:text-3xl">ZIYAKHIPHA!</p>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Luxury street-food fusion from the heart of the township. Five years of fire, flavour and community — flame-grilled the ekasi way.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="font-display text-lg tracking-[0.15em] glow-ember hover:scale-105 transition-transform">
                <Link to="/menu">Explore the Menu <ArrowRight className="ml-1 h-5 w-5" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-display text-lg tracking-[0.15em] hover:border-gold hover:text-gold transition-colors">
                <Link to="/order">Book a Spot</Link>
              </Button>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-float text-muted-foreground" aria-hidden="true">
          <Flame className="h-6 w-6 text-ember animate-flicker" />
        </div>
      </section>

      {/* ===== Fire marquee ===== */}
      <div className="overflow-hidden border-y border-border bg-charcoal-deep py-4">
        <div className="flex w-max animate-marquee gap-10">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-xl tracking-[0.3em] text-muted-foreground">
              {t} <Flame className="h-4 w-4 text-ember" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* ===== Featured dishes ===== */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading kicker="OFF THE COALS" title="Crowd Favourites" description="The plates that built our name — grilled over real fire, served with ekasi soul." />
        <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((d) => (
            <article key={d.name} className="surface-card group overflow-hidden">
              <div className="relative h-60 overflow-hidden">
                <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/80 to-transparent" />
                <span className="absolute bottom-3 right-3 rounded-full bg-charcoal-deep/85 px-3 py-1 font-display text-lg text-gold text-glow-gold">{d.price}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl tracking-wide">{d.name}</h3>
                  <SpiceFlames level={d.spice} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
              </div>
            </article>
          ))}
        </Reveal>
        <Reveal className="mt-10 text-center">
          <Button asChild variant="outline" className="font-display tracking-[0.15em] hover:border-ember hover:text-ember">
            <Link to="/menu">See the Full Menu <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </Reveal>
      </section>

      {/* ===== Story teaser ===== */}
      <section className="relative smoke-overlay border-y border-border bg-charcoal-deep">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <img src={img.teamCelebration} alt="The Ekasi Grillz team celebrating outside the container store" loading="lazy" className="rounded-2xl border border-border object-cover glow-ember" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-display text-sm tracking-[0.3em] text-gold">FIVE YEARS OF FIRE</p>
            <h2 className="mt-3 text-5xl text-gradient-fire sm:text-6xl">Born Ekasi. Built on Flame.</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              From a container kitchen in Ntuzuma to a township food landmark — Ekasi Grillz is proof that world-class flavour lives ekasi. Radio broadcasts, community drives, five-year celebrations: this is more than a grill, it's a movement.
            </p>
            <Button asChild className="mt-7 font-display tracking-[0.15em] glow-ember">
              <Link to="/about">Read Our Story <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ===== Reel teaser ===== */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading kicker="FROM THE GRILL CAM" title="Watch It Sizzle" description="Straight from our kitchen to your screen — tap a reel to feel the heat." />
        <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-3">
          {[vid.wingsRibs, vid.chickenPlate, vid.streetSide].map((src, i) => (
            <video key={i} src={src} muted loop playsInline autoPlay preload="metadata" className="aspect-[9/14] w-full rounded-2xl border border-border object-cover transition-transform duration-500 hover:scale-[1.02] hover:glow-ember" />
          ))}
        </Reveal>
        <Reveal className="mt-10 text-center">
          <Button asChild variant="outline" className="font-display tracking-[0.15em] hover:border-gold hover:text-gold">
            <Link to="/gallery">Visit the Gallery <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </Reveal>
      </section>
    </div>
  );
}
