import { facts } from "@/content/site";

type FactKey = keyof typeof facts;

const LOOKS = [{ bg: "bg-foil", ink: "text-ink", tilt: "" }];

// Written out in full so Tailwind can see them.
const COLS = ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"];

/** The client's own published figures as quiet figure cards. */
export function FactCards({ keys, className = "" }: { keys: FactKey[]; className?: string }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${COLS[Math.min(keys.length, 4)]} ${className}`}>
      {keys.map((k, i) => {
        const f = facts[k];
        const look = LOOKS[i % LOOKS.length];
        return (
          <li
            key={k}
            className={`rounded-[var(--radius-lg)] border-t-2 border-crimson p-6 ${look.tilt} ${look.bg} ${look.ink}`}
          >
            <p className="display tabular text-[clamp(2.75rem,4.4vw,4rem)] leading-none text-crimson">{f.value}</p>
            <p className="hand mt-3 text-ink-soft">{f.unit}</p>
            <p className="mt-4 text-[1rem] leading-snug text-ink">{f.label}</p>
          </li>
        );
      })}
    </ul>
  );
}
