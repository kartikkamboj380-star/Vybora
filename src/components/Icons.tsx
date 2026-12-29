import type { IconName } from "@/data/site";

type IconProps = {
  name: IconName;
  className?: string;
};

/**
 * A deliberately small, consistent stroke-icon set. Every icon is drawn on the
 * same 24×24 grid with the same 1.6 stroke so the feature grid never looks like
 * a pile of icons from different families.
 */
export function Icon({ name, className = "size-5" }: IconProps) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
    focusable: false,
  };

  switch (name) {
    case "wave":
      return (
        <svg {...common}>
          <path d="M3 12h2l2-5 3 10 3-13 2 8h6" />
        </svg>
      );
    case "download":
      return (
        <svg {...common}>
          <path d="M12 4v10" />
          <path d="m8 11 4 4 4-4" />
          <path d="M4 17v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2" />
        </svg>
      );
    case "lyrics":
      return (
        <svg {...common}>
          <path d="M5 5h11a3 3 0 0 1 3 3v9a2 2 0 0 1-2 2H5z" />
          <path d="M8.5 9.5h7M8.5 13h5M8.5 16.5h3" />
        </svg>
      );
    case "library":
      return (
        <svg {...common}>
          <rect x="3.5" y="4" width="4" height="16" rx="1.4" />
          <rect x="10" y="4" width="4" height="16" rx="1.4" />
          <path d="m17.4 5.6 2.6 14.8" />
        </svg>
      );
    case "equalizer":
      return (
        <svg {...common}>
          <path d="M6 20V9M12 20V4M18 20v-7" />
          <path d="M3.5 9h5M9.5 4h5M15.5 13h5" />
        </svg>
      );
    case "cast":
      return (
        <svg {...common}>
          <path d="M4.6 6.2h14.9A1.5 1.5 0 0 1 21 7.7v8.6a1.5 1.5 0 0 1-1.5 1.5h-4.2" />
          <path d="M2.6 10.8a10.6 10.6 0 0 1 10.6 10.6" />
          <path d="M2.6 15.4a6 6 0 0 1 6 6" />
          <circle cx="2.9" cy="21.1" r=".95" fill="currentColor" stroke="none" />
        </svg>
      );
    case "together":
      return (
        <svg {...common}>
          <circle cx="9" cy="8.5" r="3.2" />
          <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
          <path d="M16 6.2a3 3 0 0 1 0 5.6M17.5 19.5a6 6 0 0 0-1.7-4.2" />
        </svg>
      );
    case "stats":
      return (
        <svg {...common}>
          <path d="M4 19V5" />
          <path d="M4 19h16" />
          <path d="M8 16v-4M12.5 16V8M17 16v-6" />
        </svg>
      );
    case "car":
      return (
        <svg {...common}>
          <path d="M4 16v-3.2L5.8 8A2 2 0 0 1 7.7 6.6h8.6A2 2 0 0 1 18.2 8L20 12.8V16" />
          <path d="M4 16h16v2.4a1 1 0 0 1-1 1h-1.4a1 1 0 0 1-1-1V18H7.4v.4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
          <circle cx="7.6" cy="13.4" r="1" fill="currentColor" stroke="none" />
          <circle cx="16.4" cy="13.4" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3.5 19 6v5.5c0 4-2.9 7.4-7 9-4.1-1.6-7-5-7-9V6z" />
          <path d="m9 12 2.2 2.2L15.5 10" />
        </svg>
      );
    case "video":
      return (
        <svg {...common}>
          <rect x="3" y="6" width="13" height="12" rx="2.4" />
          <path d="m16 11 4.2-2.6a.6.6 0 0 1 .9.5v6.2a.6.6 0 0 1-.9.5L16 13z" />
          <path d="M8.2 10.4v3.2M11.6 10.4v3.2" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <path d="M7.5 18h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1.2A3.4 3.4 0 0 0 7.5 18z" />
          <path d="M12 15.5V11" />
          <path d="m10.2 12.6 1.8-1.8 1.8 1.8" />
        </svg>
      );
  }
}

export function BrandMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Vybora">
      <defs>
        <linearGradient id="brand-gradient" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#B4A2FF" />
          <stop offset="1" stopColor="#6E52F5" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#100E19" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        fill="none"
        stroke="url(#brand-gradient)"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
      <path
        d="M16 20.5 32 47l16-26.5"
        fill="none"
        stroke="url(#brand-gradient)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="20.5" r="4.5" fill="url(#brand-gradient)" />
    </svg>
  );
}

export function ChevronDown({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ArrowUpRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  );
}

export function GithubMark({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}
