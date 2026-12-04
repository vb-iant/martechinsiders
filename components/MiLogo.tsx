// Square "MI" logo (public/mi-logo-square.svg), inlined so the lettering
// uses the site's Space Grotesk rather than a fallback font.
export function MiLogo({ className = "", title = "Martech Insiders" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label={title} className={className}>
      <rect x="0" y="0" width="300" height="300" fill="#ffffff" />
      <rect x="10.5" y="10.5" width="279" height="279" fill="#f46524" />
      <text
        x="150"
        y="154"
        fill="#ffffff"
        fontSize="100"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
      >
        MI
      </text>
    </svg>
  );
}
