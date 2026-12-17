import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Flame, Radio, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/site/Countdown";
import { EmberCanvas } from "@/components/site/EmberCanvas";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { img, vid } from "@/lib/media";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & Specials — Ekasi Grillz SA" },
      { name: "description", content: "Weekend shisanyama sessions, shawarma specials, live radio broadcasts and community events at Ekasi Grillz, Ntuzuma." },
      { property: "og:title", content: "Events & Specials — Ekasi Grillz SA" },
      { property: "og:description", content: "Weekend shisanyama sessions, specials and community events in Ntuzuma." },
      { property: "og:image", content: img.poster5Years },
    ],
  }),
  component: EventsPage,
});

const HIGHLIGHTS = [
  { title: "5 Years Celebration", desc: "Live broadcast with Izwi Lomzansi 98.0FM ft. DJ Flymotion — full chicken specials from R99.99.", image: img.poster5Years, icon: Sparkles },
  { title: "#BodlamLisa Men's Conference", desc: "An around-the-braai space for men to speak, share and grow together.", image: img.posterMensConference, icon: CalendarDays },
  { title: "The Lunch Time Fix — Inanda 88.4FM", desc: "Entrepreneurship corner live from Ekasi Grillz with Luyanda Biyela.", image: img.posterLunchtimeFix, icon: Radio },
];

const MOMENTS = [
  { image: img.anniversaryCake, caption: "5th anniversary cake" },
  { image: img.radioBroadcast, caption: "Live radio broadcast at the store" },
  { image: img.eventGazebo, caption: "Partner activations on site" },
  { image: img.eventCrowd, caption: "The crowd pulling up" },
];

function EventsPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-charcoal-deep pt-32 pb-20">
        <EmberCanvas density={0.06} />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h1 className="font-display text-6xl text-gradient-fire sm:text-7xl">EVENTS & SPECIALS</h1>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">Next weekend shisanyama session fires up in:</p>
          <div className="mt-8"><Countdown /></div>
          <Button asChild size="lg" className="mt-9 font-display text-lg tracking-[0.15em] glow-ember animate-pulse-glow hover:scale-105 transition-transform">
            <Link to="/order">RSVP / Book a Spot</Link>
          </Button>
        </div>
      </section>

      {/* Shawarma special */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="grid items-center gap-10 rounded-2xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-2">
          <video src={vid.shawarmaSpecial} muted loop playsInline autoPlay preload="metadata" className="mx-auto w-full max-w-md rounded-xl border border-border" />
          <div>
            <p className="inline-flex items-center gap-2 font-display tracking-[0.3em] text-gold"><Flame className="h-4 w-4 animate-flicker" /> RUNNING SPECIAL</p>
            <h2 className="mt-3 text-5xl text-gradient-fire">Shawarma Special — R30</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Buy one shawarma and get a <span className="text-gold">free drink</span>. Plus: full chicken R99.99, full chicken & salad R129.99, full chicken & chips R129.99, shawarma & energy drink R40.
            </p>
            <Button asChild className="mt-6 font-display tracking-[0.15em] glow-ember"><Link to="/order">Order This Special</Link></Button>
          </div>
        </Reveal>
      </section>

      {/* Event highlights */}
      <section className="border-y border-border bg-charcoal-deep smoke-overlay">
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading kicker="ON THE CALENDAR" title="Event Highlights" description="From live radio broadcasts to community conferences — the grill is always the centre of the party." />
          <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map((e) => (
              <article key={e.title} className="surface-card group overflow-hidden">
                <div className="relative h-80 overflow-hidden">
                  <img src={e.image} alt={`${e.title} poster`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="flex items-center gap-2 font-display text-2xl tracking-wide"><e.icon className="h-5 w-5 text-ember" /> {e.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{e.desc}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Moments */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading kicker="GOOD TIMES" title="Moments From the Fire" />
        <Reveal stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MOMENTS.map((m) => (
            <figure key={m.caption} className="group overflow-hidden rounded-xl border border-border">
              <img src={m.image} alt={m.caption} loading="lazy" className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <figcaption className="bg-card px-4 py-3 text-xs tracking-wide text-muted-foreground">{m.caption}</figcaption>
            </figure>
          ))}
        </Reveal>
      </section>
    </div>
  );
}
