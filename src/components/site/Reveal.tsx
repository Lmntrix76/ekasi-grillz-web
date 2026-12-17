import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RevealProps {
  children: ReactNode;
  /** Extra delay in seconds */
  delay?: number;
  /** Initial vertical offset in px */
  y?: number;
  /** Stagger direct children instead of animating the wrapper */
  stagger?: boolean;
  className?: string;
}

/**
 * GSAP ScrollTrigger reveal — fades content up as it enters the viewport.
 * Use `stagger` to cascade direct children (cards in a grid, list items...).
 */
export function Reveal({ children, delay = 0, y = 36, stagger = false, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);

    const targets = stagger ? Array.from(el.children) : el;
    const tween = gsap.fromTo(
      targets,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        delay,
        stagger: stagger ? 0.12 : 0,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, y, stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
