"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Tone = "crimson" | "ink" | "white" | "foil" | "wine";

/** One solid button: label and arrow in a single block, with a plain colour change on hover. */
const tones: Record<Tone, string> = {
  crimson: "bg-crimson text-white hover:bg-crimson-deep",
  ink: "bg-ink text-white hover:bg-press",
  white: "bg-white text-ink hover:bg-foil",
  foil: "bg-foil text-ink hover:bg-foil-2",
  wine: "bg-wine text-white hover:bg-wine-2",
};

const shell =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[var(--radius-sm)] px-5 text-[0.98rem] font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-55";

function Parts({ children, plain }: { children: ReactNode; plain?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {!plain && (
        <ArrowRight aria-hidden className="size-[1.05rem] shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5" strokeWidth={2.4} />
      )}
    </>
  );
}

type LinkProps = Omit<ComponentProps<typeof Link>, "className"> & { tone?: Tone; children: ReactNode; className?: string; plain?: boolean };

export function ButtonLink({ tone = "crimson", children, className = "", plain, ...rest }: LinkProps) {
  return (
    <Link className={`${shell} ${tones[tone]} ${className}`} {...rest}>
      <Parts plain={plain}>
        {children}
      </Parts>
    </Link>
  );
}

type BtnProps = ComponentProps<"button"> & { tone?: Tone; plain?: boolean };

export function Button({ tone = "crimson", children, className = "", plain, ...rest }: BtnProps) {
  return (
    <button className={`${shell} ${tones[tone]} ${className}`} {...rest}>
      <Parts plain={plain}>
        {children}
      </Parts>
    </button>
  );
}

type TextLinkProps = Omit<ComponentProps<typeof Link>, "className"> & { tone?: "ink" | "white"; children: ReactNode; className?: string };

/** The quieter second action beside a button, as on the home hero: underlined text with a full 44px tap height. */
export function TextLink({ tone = "ink", children, className = "", ...rest }: TextLinkProps) {
  const ink = tone === "white" ? "text-white decoration-white/50 hover:decoration-white" : "text-ink decoration-ink/30 hover:decoration-ink";
  return (
    <Link className={`inline-flex min-h-11 items-center font-semibold underline underline-offset-4 transition-colors ${ink} ${className}`} {...rest}>
      {children}
    </Link>
  );
}
