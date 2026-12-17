import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu as MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { img } from "@/lib/media";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "Our Story" },
  { to: "/order", label: "Order & Book" },
  { to: "/contact", label: "Contact" },
] as const;

/** Sticky glowing navigation bar with neon hover effects. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-charcoal-deep/90 shadow-[0_8px_40px_-12px_color-mix(in_oklab,var(--ember)_30%,transparent)] backdrop-blur-xl"
          : "bg-gradient-to-b from-charcoal-deep/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" aria-label="Ekasi Grillz SA — Home">
          <img
            src={img.logo}
            alt="Ekasi Grillz SA logo"
            className="h-10 w-10 rounded-full border border-gold/40 object-cover glow-ember transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
          />
          <span className="font-display text-2xl tracking-[0.12em] text-foreground">
            EKASI <span className="text-gradient-fire">GRILLZ</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className={`nav-link ${pathname === l.to ? "nav-link-active" : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild className="hidden font-display tracking-[0.12em] glow-ember sm:inline-flex">
            <Link to="/order">Order Now</Link>
          </Button>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <MenuIcon className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-border bg-charcoal-deep">
              <nav className="mt-10 flex flex-col gap-6 px-2" aria-label="Mobile navigation">
                {LINKS.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`nav-link text-xl ${pathname === l.to ? "nav-link-active" : ""}`}
                  >
                    {l.label}
                  </Link>
                ))}
                <Button asChild className="mt-4 font-display tracking-[0.12em] glow-ember">
                  <Link to="/order" onClick={() => setOpen(false)}>
                    Order Now
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
