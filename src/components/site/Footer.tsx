import { Link } from "@tanstack/react-router";
import { Facebook, Flame, Instagram, MapPin, Music2, Phone } from "lucide-react";
import { img } from "@/lib/media";

const SOCIALS = [
  { href: "https://www.instagram.com/ekasigrillz_sa/", label: "Instagram", Icon: Instagram },
  { href: "https://www.tiktok.com/@ekasigrillz0", label: "TikTok", Icon: Music2 },
  { href: "https://www.facebook.com/ekasi.grills/", label: "Facebook", Icon: Facebook },
] as const;

/** Site footer — pulsing neon social icons, clean link columns. */
export function Footer() {
  return (
    <footer className="relative border-t border-border bg-charcoal-deep smoke-overlay">
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src={img.logo}
                alt="Ekasi Grillz SA logo"
                className="h-12 w-12 rounded-lg object-cover ring-1 ring-border"
                loading="lazy"
              />
              <div>
                <p className="font-display text-2xl tracking-[0.12em]">
                  EKASI <span className="text-gradient-fire">GRILLZ</span> SA
                </p>
                <p className="text-xs tracking-[0.3em] text-gold">ZIYAKHIPHA!</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Flame-grilled street food from the heart of Ntuzuma, Durban. Premium taste, ekasi soul — five years of
              fire and counting.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 animate-pulse-glow hover:scale-110 hover:border-ember hover:text-ember"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-display text-lg tracking-[0.2em] text-gold">Explore</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/menu" className="transition-colors hover:text-ember">The Menu</Link></li>
              <li><Link to="/events" className="transition-colors hover:text-ember">Events & Specials</Link></li>
              <li><Link to="/gallery" className="transition-colors hover:text-ember">Gallery</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-ember">Our Story</Link></li>
              <li><Link to="/order" className="transition-colors hover:text-ember">Order & Book</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-ember">Contact</Link></li>
            </ul>
          </nav>

          <div>
            <p className="font-display text-lg tracking-[0.2em] text-gold">Find Us</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                Ntuzuma, Durban, KwaZulu-Natal
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-ember" />
                <a href="tel:+27782066150" className="transition-colors hover:text-ember">078 206 6150</a>
              </li>
              <li className="flex items-center gap-2">
                <Flame className="h-4 w-4 shrink-0 text-ember animate-flicker" />
                Tue – Sun · 10:00 – 20:00
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Ekasi Grillz SA. All rights reserved.</p>
          <p className="font-display tracking-[0.25em] text-gold/80">FLAME-GRILLED · EKASI PROUD</p>
        </div>
      </div>
    </footer>
  );
}
