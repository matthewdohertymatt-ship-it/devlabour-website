import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ArrowUpRight(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...line} strokeWidth={2} {...p}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function Plus(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...line} strokeWidth={1.6} {...p}>
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

export function Star(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" {...p}>
      <path d="m12 2.5 2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.2l-6 3.3 1.4-6.6L2.5 9.4l6.6-.7z" />
    </svg>
  );
}

export function Stars({ size = 22 }: { size?: number }) {
  return (
    <div className="stars" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} width={size} height={size} />
      ))}
    </div>
  );
}

export function Quote(p: P) {
  return (
    <svg viewBox="0 0 32 24" width="26" height="20" fill="currentColor" {...p}>
      <path d="M0 24V14C0 6 4 1.3 12 0l1.3 3.2C8.8 4.6 6.6 7.4 6.4 11H12v13zm18 0V14c0-8 4-12.7 12-14l1.3 3.2c-4.5 1.4-6.7 4.2-6.9 7.8H30v13z" />
    </svg>
  );
}

export function Instagram(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...line} strokeWidth={1.8} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
    </svg>
  );
}

export function Facebook(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" {...p}>
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z" />
    </svg>
  );
}

export function LinkedIn(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" {...p}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" />
    </svg>
  );
}

export function HardHat(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...line} strokeWidth={1.8} {...p}>
      <path d="M3 17h18M4 17v-2a8 8 0 0 1 16 0v2M10 7.2V5h4v2.2M9 7.5 10 13M15 7.5 14 13" />
    </svg>
  );
}

/* Line icons for the services */
export function ServiceIcon({ name }: { name: string }) {
  const props = { viewBox: "0 0 56 56", width: 56, height: 56, ...line };
  switch (name) {
    case "labour":
      // hard hat
      return (
        <svg {...props}>
          <path d="M6 40h44M9 40v-4c0-10.5 8.5-19 19-19s19 8.5 19 19v4" />
          <path d="M23 18v-6h10v6M22 19l2 13M34 19l-2 13" />
          <path d="M6 40c0 3 2 5 5 5h34c3 0 5-2 5-5" />
        </svg>
      );
    case "trades":
      // hammer and saw
      return (
        <svg {...props}>
          <path d="M10 46 32 24" />
          <path d="M28 14l8-6 12 12-6 8-4-4-6 6-4-4 6-6z" />
          <path d="M8 22l14 14M8 22l4-4 14 14-4 4M11 25l2-2M14 28l2-2M17 31l2-2M20 34l2-2" />
        </svg>
      );
    case "plant":
      // excavator
      return (
        <svg {...props}>
          <rect x="6" y="38" width="28" height="8" rx="4" />
          <circle cx="11" cy="42" r="1.5" />
          <circle cx="29" cy="42" r="1.5" />
          <path d="M10 38V28h14l4 10M24 28v-6h-8v6" />
          <path d="M28 30 38 14l10 8" />
          <path d="M48 22l2 8-8 2" />
        </svg>
      );
    case "fifo":
      // plane over mine hills
      return (
        <svg {...props}>
          <path d="M8 22l10-2 12-12c2-2 5-2 5 0s0 3-2 5L21 25l-2 10-3 1-2-8-8-2z" />
          <path d="M4 50l12-14 8 8 10-12 18 18z" />
          <path d="M28 50l6-8" />
        </svg>
      );
    case "demo":
      // wrecking ball and rubble
      return (
        <svg {...props}>
          <path d="M8 6h28M14 6v8M14 14 36 6" />
          <path d="M36 6v14" />
          <circle cx="36" cy="26" r="6" />
          <path d="M6 50h44M10 50l4-8 6 2 4-6 6 4 4-3 6 5 4 6" />
        </svg>
      );
    case "traffic":
    default:
      // traffic cone
      return (
        <svg {...props}>
          <path d="M22 10h12l10 34H12z" />
          <path d="M18 24h20M15 34h26" />
          <path d="M6 44h44v6H6z" />
        </svg>
      );
  }
}
