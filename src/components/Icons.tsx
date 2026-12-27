const base = {
  "aria-hidden": true,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ChevronRight({ size = 16 }: { size?: number }) {
  return (
    <svg {...base} className="chev" width={size} height={size}>
      <path d="M6 3l5 5-5 5" />
    </svg>
  );
}

export function ChevronDown({ size = 16 }: { size?: number }) {
  return (
    <svg {...base} className="chev-down" width={size} height={size}>
      <path d="M3 6l5 5 5-5" />
    </svg>
  );
}

export function Flag() {
  return (
    <svg {...base} width={14} height={14}>
      <path d="M3 14V2M3 3h9l-2 3 2 3H3" />
    </svg>
  );
}

export function Sun() {
  return (
    <svg {...base} className="sun" width={18} height={18}>
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M13 3l-1 1M4 12l-1 1" />
    </svg>
  );
}

export function Moon() {
  return (
    <svg {...base} className="moon" width={18} height={18}>
      <path d="M13.5 9.5A6 6 0 0 1 6.5 2.5a6 6 0 1 0 7 7z" />
    </svg>
  );
}
