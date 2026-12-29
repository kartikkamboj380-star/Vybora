import { useEffect, useState } from "react";
import { BrandMark, GithubMark } from "@/components/Icons";
import { navLinks, repoUrl } from "@/data/site";
import { cn } from "@/utils/cn";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-line-soft bg-ink/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Vybora home">
          <BrandMark className="size-8" />
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-text">Vybora</span>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm text-text-muted transition-colors hover:bg-white/5 hover:text-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden h-10 items-center gap-2 rounded-full border border-line bg-surface/60 px-4 text-sm font-medium text-text transition hover:border-accent/40 sm:inline-flex"
          >
            <GithubMark className="size-4" />
            Source
          </a>
          <a
            href="#install"
            className="inline-flex h-10 items-center rounded-full bg-accent px-4 text-sm font-semibold text-ink transition hover:bg-accent-bright"
          >
            Download
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-text md:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
              {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line-soft bg-ink/95 md:hidden">
          <nav aria-label="Sections" className="shell grid gap-1 py-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm text-text-muted hover:bg-white/5 hover:text-text"
              >
                {link.label}
              </a>
            ))}
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-xl px-3 py-2.5 text-sm text-text-muted hover:bg-white/5 hover:text-text"
            >
              Source on GitHub
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
