import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EmberCanvas } from "@/components/site/EmberCanvas";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { img } from "@/lib/media";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Community — Ekasi Grillz SA, Ntuzuma Durban" },
      { name: "description", content: "Find Ekasi Grillz in Ntuzuma, Durban. Call 078 206 6150, follow @ekasigrillz_sa, or send us a message." },
      { property: "og:title", content: "Contact & Community — Ekasi Grillz SA" },
      { property: "og:description", content: "Find us in Ntuzuma, Durban. Call 078 206 6150." },
      { property: "og:image", content: img.storeExterior },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    toast.success(`Message sent, ${String(data.get("name") || "friend")}!`, {
      description: "The Grill Master will get back to you soon. 🔥",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-charcoal-deep pt-32 pb-16">
        <EmberCanvas density={0.05} />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h1 className="font-display text-6xl text-gradient-fire sm:text-7xl">CONTACT & COMMUNITY</h1>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">Pull up to the container store, give us a call, or slide into the DMs.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact info */}
          <Reveal>
            <img src={img.storeExterior} alt="The bright orange Ekasi Grillz container store in Ntuzuma" loading="lazy" className="rounded-2xl border border-border object-cover glow-ember" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a href="tel:+27782066150" className="surface-card flex items-center gap-3 p-4">
                <Phone className="h-6 w-6 shrink-0 text-ember" />
                <div><p className="font-display text-lg tracking-wide">Call Us</p><p className="text-sm text-muted-foreground">078 206 6150</p></div>
              </a>
              <a href="https://maps.google.com/?q=Ntuzuma,+Durban" target="_blank" rel="noreferrer" className="surface-card flex items-center gap-3 p-4">
                <MapPin className="h-6 w-6 shrink-0 text-gold" />
                <div><p className="font-display text-lg tracking-wide">Find Us</p><p className="text-sm text-muted-foreground">Ntuzuma, Durban, KZN</p></div>
              </a>
              <a href="https://www.instagram.com/ekasigrillz_sa/" target="_blank" rel="noreferrer" className="surface-card flex items-center gap-3 p-4">
                <Instagram className="h-6 w-6 shrink-0 text-neon" />
                <div><p className="font-display text-lg tracking-wide">Follow</p><p className="text-sm text-muted-foreground">@ekasigrillz_sa</p></div>
              </a>
              <div className="surface-card flex items-center gap-3 p-4">
                <Clock className="h-6 w-6 shrink-0 text-ember" />
                <div><p className="font-display text-lg tracking-wide">Hours</p><p className="text-sm text-muted-foreground">Tue – Sun · 10:00 – 20:00</p></div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <SectionHeading align="left" kicker="SAY SAWUBONA" title="Send a Message" description="Catering quotes, event bookings, collabs or just love for the grill — we read everything." />
            <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl border border-border bg-card p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required placeholder="Your name" className="input-glow" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email or phone</Label>
                  <Input id="email" name="email" required placeholder="How do we reach you?" className="input-glow" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" required rows={6} placeholder="What's cooking?" className="input-glow" />
              </div>
              <Button type="submit" size="lg" className="w-full font-display text-lg tracking-[0.15em] glow-ember hover:scale-[1.02] transition-transform">
                <Send className="mr-2 h-5 w-5" /> Send Message
              </Button>
            </form>
          </Reveal>
        </div>

        {/* Community */}
        <Reveal className="mt-20 grid items-center gap-10 rounded-2xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-2">
          <img src={img.communityMatric} alt="Ekasi Grillz congratulating the matric class — free chicken wraps for every pass" loading="lazy" className="rounded-xl border border-border object-cover" />
          <div>
            <p className="font-display tracking-[0.3em] text-gold">COMMUNITY FIRST</p>
            <h2 className="mt-3 text-4xl text-gradient-fire">We Cook for the Kasi</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Free chicken wraps for matric passes, men's conferences around the braai, live community radio from the store — Ekasi Grillz gives back to the township that built it. Follow us to be part of the next drop.
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
