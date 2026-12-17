import { Flame } from "lucide-react";

interface SpiceFlamesProps {
  /** 0 (mild) to 3 (ziyakhipha hot) */
  level: number;
}

const LABELS = ["Mild", "Warm", "Hot", "Ziyakhipha!"];

/** Spice indicator — hotter dishes glow brighter. */
export function SpiceFlames({ level }: SpiceFlamesProps) {
  return (
    <span
      className="inline-flex items-center gap-1"
      title={`Spice: ${LABELS[Math.min(level, 3)]}`}
      aria-label={`Spice level: ${LABELS[Math.min(level, 3)]}`}
    >
      {[0, 1, 2].map((i) => (
        <Flame
          key={i}
          className={
            i < level
              ? `h-4 w-4 text-ember ${level >= 3 ? "animate-flicker drop-shadow-[0_0_8px_var(--ember)]" : ""}`
              : "h-4 w-4 text-border"
          }
          fill={i < level ? "currentColor" : "none"}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
