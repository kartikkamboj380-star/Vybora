import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Section({
  id,
  children,
  className,
  divider = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  divider?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-24 py-20 sm:py-24", divider && "border-t border-line-soft", className)}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <header className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.02em] text-text sm:text-[2.1rem]">
        {title}
      </h2>
      {body ? <p className="mt-4 text-base leading-relaxed text-text-muted">{body}</p> : null}
    </header>
  );
}

export function Pill({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "accent" | "mint";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        tone === "default" && "border-line bg-surface/80 text-text-muted",
        tone === "accent" && "border-accent/30 bg-accent/10 text-accent-bright",
        tone === "mint" && "border-mint/25 bg-mint/10 text-mint",
        className
      )}
    >
      {children}
    </span>
  );
}

export function PrimaryLink({
  href,
  children,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-ink",
        "shadow-[0_10px_30px_-12px_rgba(146,123,255,0.75)] transition hover:bg-accent-bright active:translate-y-px",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent-bright",
        className
      )}
      {...rest}
    >
      {children}
    </a>
  );
}

export function GhostLink({
  href,
  children,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface/60 px-6 text-sm font-semibold text-text",
        "transition hover:border-accent/40 hover:bg-surface-2 active:translate-y-px",
        className
      )}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Screenshot-shaped placeholder that is explicitly labelled, never a fake UI. */
export function ScreenshotSlot({ label }: { label: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-dashed border-line bg-surface/40">
      <div className="flex aspect-[9/19] flex-col items-center justify-center gap-2 p-4 text-center">
        <span className="font-mono text-[10px] tracking-[0.2em] text-text-dim uppercase">TODO</span>
        <figcaption className="text-xs font-medium text-text-muted">{label}</figcaption>
      </div>
    </figure>
  );
}
