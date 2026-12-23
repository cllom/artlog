const FILLS = ["#1b1a18", "#8a3b2e", "#2f5d50", "#274060", "#b07a2a", "#5b4a6b"];
const SIZES = { 1: 36, 2: 26, 3: 21, 4: 16, 5: 13 };

// A placeholder logo drawn from the gallery's initials. It is not the gallery's real logo.
export default function GalleryLogo({ gallery, size = 56 }) {
  const shape = gallery.seed % 4;
  const fill = FILLS[gallery.seed % FILLS.length];
  const outline = { fill, stroke: "currentColor", strokeOpacity: 0.2 };
  return (
    <svg className="venue-logo" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      {shape === 0 && <circle cx="32" cy="32" r="30" {...outline} />}
      {shape === 1 && <rect x="2" y="2" width="60" height="60" {...outline} />}
      {shape === 2 && <path d="M2 62V32a30 30 0 0 1 60 0v30z" {...outline} />}
      {shape === 3 && <rect x="2" y="2" width="60" height="60" rx="15" {...outline} />}
      <text
        x="32"
        y={shape === 2 ? 38 : 33}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#f6f2ea"
        fontFamily="Jost, Avenir Next, Helvetica Neue, Arial, sans-serif"
        fontWeight="500"
        fontSize={SIZES[gallery.mark.length] || 13}
        letterSpacing="-0.02em"
      >
        {gallery.mark}
      </text>
    </svg>
  );
}
