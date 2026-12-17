import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bike, CalendarCheck, Flame, Phone, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { EmberCanvas } from "@/components/site/EmberCanvas";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SpiceFlames } from "@/components/site/SpiceFlames";
import { img } from "@/lib/media";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Order & Book — Ekasi Grillz SA" },
      { name: "description", content: "Order flame-grilled food ahead, arrange delivery in Ntuzuma, or book a table for the weekend shisanyama session." },
      { property: "og:title", content: "Order & Book — Ekasi Grillz SA" },
      { property: "og:description", content: "Order ahead, get delivery or book a spot at the grill." },
      { property: "og:image", content: img.deliveryScooter },
    ],
  }),
  component: OrderPage,
});

const SPICE_LABELS = ["Mild", "Warm", "Hot", "Ziyakhipha!"];

function OrderPage() {
  const [spice, setSpice] = useState(2);
  const [submitting, setSubmitting] = useState(false);

  const handleBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const data = new FormData(e.currentTarget);
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Booking request sent, ${String(data.get("name") || "friend")}!`, {
        description: "We'll confirm on WhatsApp shortly. Ziyakhipha! 🔥",
      });
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-charcoal-deep pt-32 pb-16">
        <EmberCanvas density={0.05} />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h1 className="font-display text-6xl text-gradient-fire sm:text-7xl">ORDER & BOOK</h1>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">Call ahead, get it delivered, or book your spot at the fire.</p>
        </div>
      </section>

      {/* Order channels */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal stagger className="grid gap-6 sm:grid-cols-3">
          <a href="tel:+27782066150" className="surface-card group p-6 text-center">
            <Phone className="mx-auto h-10 w-10 text-ember transition-transform duration-300 group-hover:scale-110" />
            <h3 className="mt-4 font-display text-2xl tracking-wide">Call & Collect</h3>
            <p className="mt-2 text-sm text-muted-foreground">078 206 6150 — order ahead, skip the queue.</p>
          </a>
          <a href="https://wa.me/27782066150" target="_blank" rel="noreferrer" className="surface-card group p-6 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-gold transition-transform duration-300 group-hover:scale-110" />
            <h3 className="mt-4 font-display text-2xl tracking-wide">WhatsApp Order</h3>
            <p className="mt-2 text-sm text-muted-foreground">Send your order on WhatsApp and we'll fire it up.</p>
          </a>
          <div className="surface-card group p-6 text-center">
            <Bike className="mx-auto h-10 w-10 text-neon transition-transform duration-300 group-hover:scale-110" />
            <h3 className="mt-4 font-display text-2xl tracking-wide">Local Delivery</h3>
            <p className="mt-2 text-sm text-muted-foreground">Our scooters run hot around Ntuzuma & surrounds.</p>
          </div>
        </Reveal>

        <Reveal className="mt-10 overflow-hidden rounded-2xl border border-border">
          <img src={img.deliveryScooter} alt="Ekasi Grillz delivery scooter outside the container store" loading="lazy" className="max-h-96 w-full object-cover" />
        </Reveal>
      </section>

      {/* Spice picker + booking */}
      <section className="border-t border-border bg-charcoal-deep smoke-overlay">
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <SectionHeading align="left" kicker="DIAL IN THE HEAT" title="How Hot Can You Go?" description="Slide to set your default spice level — we baste accordingly." />
            <div className="mt-10 rounded-2xl border border-border bg-card p-8">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl text-gradient-fire">{SPICE_LABELS[spice]}</span>
                <SpiceFlames level={spice} />
              </div>
              <Slider value={[spice]} onValueChange={(v) => setSpice(v[0])} min={0} max={3} step={1} className="mt-8" aria-label="Spice level" />
              <div className="mt-3 flex justify-between text-xs tracking-widest text-muted-foreground">
                <span>MILD</span><span>ZIYAKHIPHA!</span>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Flame className={`h-4 w-4 text-ember ${spice === 3 ? "animate-flicker" : ""}`} />
                {spice === 3 ? "Respect. The grill master salutes you." : "Solid choice — you can always go hotter."}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading align="left" kicker="RESERVE THE FIRE" title="Book a Spot" description="Weekend shisanyama sessions fill up fast — lock in your table." />
            <form onSubmit={handleBooking} className="mt-10 space-y-5 rounded-2xl border border-border bg-card p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required placeholder="Your name" className="input-glow" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" required placeholder="07X XXX XXXX" className="input-glow" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" name="date" type="date" required className="input-glow" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guests">Guests</Label>
                  <Input id="guests" name="guests" type="number" min={1} max={30} defaultValue={4} className="input-glow" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Special requests</Label>
                <Textarea id="notes" name="notes" placeholder="Birthday platter? Extra Ziyakhipha sauce?" className="input-glow" />
              </div>
              <Button type="submit" disabled={submitting} size="lg" className="w-full font-display text-lg tracking-[0.15em] glow-ember hover:scale-[1.02] transition-transform">
                <CalendarCheck className="mr-2 h-5 w-5" /> {submitting ? "Sending..." : "Request Booking"}
              </Button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
