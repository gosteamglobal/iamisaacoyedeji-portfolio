// The Isaac Oyedeji mark: a crowned I with the S-O sitting on it.
// Geometry matches the master files in Downloads/isaac older/brand.

const SO_O =
  "M134 100 A38 35 0 1 1 134 170 A38 35 0 1 1 134 100 Z M134 104 A18 31 0 1 0 134 166 A18 31 0 1 0 134 104 Z";
const SO_S =
  "M164 76 C150 63 126 61 113 69 C101 77 99 94 115 101 C118 104 120 108 126 108 C140 106 150 106 161 110 L150 112 C140 104 126 102 118 96 C112 90 112 80 120 74 C132 66 152 68 166 80 Z";
const COUNTER = "M-50 0 H220 V200 H-50 Z M134 104 A18 31 0 1 0 134 166 A18 31 0 1 0 134 104 Z";

export function Mark({
  id,
  className,
  gold = "#D4AF37",
  letters = "#F5F0E6",
  title,
}: {
  /** Unique per page: used for the SVG mask and clip ids. */
  id: string;
  className?: string;
  gold?: string;
  letters?: string;
  title?: string;
}) {
  const so = (fill: string, stroke?: boolean) => (
    <g
      transform="translate(-30 0)"
      fill={fill}
      {...(stroke ? { stroke: "#000", strokeWidth: 5, strokeLinejoin: "round" as const } : {})}
    >
      <path fillRule="evenodd" d={SO_O} />
      <path clipPath={`url(#${id}-c)`} d={SO_S} />
      <circle cx="167" cy="81" r="6" />
    </g>
  );
  return (
    <svg
      viewBox="20 12 145 166"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <clipPath id={`${id}-c`}>
          <path clipRule="evenodd" d={COUNTER} />
        </clipPath>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width="220" height="200">
          <rect width="220" height="200" fill="#fff" />
          {so("#000", true)}
        </mask>
      </defs>
      <g fill={gold}>
        <path d="M42 62 L45 38 L55 50 L64 30 L73 50 L83 38 L86 62 Z" />
        <circle cx="45" cy="34" r="3.5" />
        <circle cx="64" cy="25.5" r="4.5" />
        <circle cx="83" cy="34" r="3.5" />
      </g>
      <g mask={`url(#${id}-m)`} fill={letters}>
        <rect x="52" y="70" width="24" height="100" />
        <rect x="42" y="70" width="44" height="4" />
        <rect x="42" y="166" width="44" height="4" />
      </g>
      {so(letters)}
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-medium uppercase tracking-[0.22em] ${className}`}>Isaac Oyedeji</span>
  );
}
