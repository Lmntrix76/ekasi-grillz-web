import { useEffect, useState } from "react";

interface CountdownProps {
  /** Target date — defaults to next Saturday 12:00 local (weekend Shisanyama session). */
  target?: Date;
}

function nextSaturdayNoon(): Date {
  const now = new Date();
  const d = new Date(now);
  const day = d.getDay(); // 6 = Saturday
  let add = (6 - day + 7) % 7;
  if (add === 0 && now.getHours() >= 12) add = 7;
  d.setDate(d.getDate() + add);
  d.setHours(12, 0, 0, 0);
  return d;
}

interface Parts {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

function diffParts(target: Date): Parts {
  const ms = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    mins: Math.floor(ms / 60000) % 60,
    secs: Math.floor(ms / 1000) % 60,
  };
}

/** Glowing-ember countdown timer. */
export function Countdown({ target }: CountdownProps) {
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const t = target ?? nextSaturdayNoon();
    setParts(diffParts(t));
    const id = setInterval(() => setParts(diffParts(t)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const cells: Array<[string, number]> = [
    ["Days", parts?.days ?? 0],
    ["Hours", parts?.hours ?? 0],
    ["Mins", parts?.mins ?? 0],
    ["Secs", parts?.secs ?? 0],
  ];

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5" role="timer" aria-label="Countdown to the next event">
      {cells.map(([label, value]) => (
        <div
          key={label}
          className="flex min-w-[68px] flex-col items-center rounded-xl border border-border bg-card px-3 py-3 animate-pulse-glow sm:min-w-[84px] sm:px-4 sm:py-4"
        >
          <span className="font-display text-3xl text-gradient-fire tabular-nums sm:text-4xl">
            {String(value).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">{label}</span>
        </div>
      ))}
    </div>
  );
}
