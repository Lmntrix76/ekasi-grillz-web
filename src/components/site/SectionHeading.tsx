import { Flame } from "lucide-react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

/** Consistent section header: gold kicker, fire-gradient display title. */
export function SectionHeading({ kicker, title, description, align = "center" }: SectionHeadingProps) {
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <Reveal className={`flex flex-col gap-3 ${alignCls}`}>
      <span className="inline-flex items-center gap-2 font-display text-sm tracking-[0.3em] text-gold text-glow-gold">
        <Flame className="h-4 w-4 animate-flicker" aria-hidden="true" />
        {kicker}
      </span>
      <h2 className="text-4xl text-gradient-fire sm:text-5xl lg:text-6xl">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
      ) : null}
    </Reveal>
  );
}
