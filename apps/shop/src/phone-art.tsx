/** Drawn stand-in for a product photo, in the phone's own color. */
export function PhoneArt({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 150 210" aria-hidden="true">
      <g>
        <rect
          x="48"
          y="5"
          width="96"
          height="200"
          rx="18"
          fill="#0d0e12"
          stroke="#8b8a99"
          strokeWidth="1.5"
        />
        <rect x="53" y="10" width="86" height="190" rx="14" fill={color} />
        <path
          d="M53 130c30-34 56 22 86-22v78a14 14 0 0 1-14 14H67a14 14 0 0 1-14-14Z"
          fill="#14131f"
          opacity="0.32"
        />
        <circle cx="96" cy="19" r="3" fill="#0d0e12" />
      </g>
      <g>
        <rect x="6" y="14" width="96" height="191" rx="18" fill={color} stroke="#8b8a99" strokeWidth="1.5" />
        <rect x="14" y="22" width="40" height="40" rx="12" fill="#14131f" opacity="0.28" />
        <circle cx="26" cy="34" r="6.5" fill="#14131f" />
        <circle cx="42" cy="50" r="6.5" fill="#14131f" />
      </g>
    </svg>
  );
}
