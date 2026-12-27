/** Stand-in for a product photo. */
export function Phone({ color = "#3f4a5c" }: { color?: string }) {
  return (
    <svg viewBox="0 0 100 200" aria-hidden="true">
      <rect x="4" y="4" width="92" height="192" rx="16" fill={color} stroke="#8b8a99" strokeWidth="2" />
      <rect x="14" y="14" width="38" height="38" rx="11" fill="#000" opacity="0.28" />
      <circle cx="25" cy="25" r="6" fill="#14131f" />
      <circle cx="41" cy="41" r="6" fill="#14131f" />
    </svg>
  );
}
