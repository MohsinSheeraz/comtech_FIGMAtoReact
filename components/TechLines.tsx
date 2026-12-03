type Pt = [number, number];
type Link = { a: Pt; b: Pt; k?: number };

// Stage space (1262 x 570), same as before. Sphere centre / radius from your reference.
const W = 1262;
const H = 570;
const CX = 644;
const CY = 280;

/* ---- card edge anchors (stage units) ----
   Derived from the card widths/gaps in TechnologySection.tsx (1cqw = 12.62 units, card height ~95).
   If a line doesn't meet a card edge exactly, nudge the matching number here. */
const L1R: Pt = [262, 142], L2R: Pt = [377, 285], L3R: Pt = [321, 428]; // left cards, right edge
const R1L: Pt = [998, 142], R2L: Pt = [941, 285], R3L: Pt = [1022, 428]; // right cards, left edge
const C1L: Pt = [479, 206], C1R: Pt = [783, 206], C1B: Pt = [631, 254]; // Collaboration
const C2L: Pt = [469, 363], C2R: Pt = [793, 363], C2T: Pt = [631, 316]; // Wireless

const LINKS: Link[] = [
  // left cards -> centre cards
  { a: L1R, b: C1L },
  { a: L2R, b: C1L, k: 0.6 },
  { a: L2R, b: C2L, k: 0.6 },
  { a: L3R, b: C2L },
  // centre cards -> right cards
  { a: C1R, b: R1L },
  { a: C1R, b: R2L, k: 0.6 },
  { a: C2R, b: R2L, k: 0.6 },
  { a: C2R, b: R3L },
  // centre cards to each other
  { a: C1B, b: C2T },
  // stacked cards on each side
  { a: [50, 190], b: [50, 237] },
  { a: [50, 333], b: [50, 380] },
  { a: [1212, 190], b: [1212, 237] },
  { a: [1212, 333], b: [1212, 380] },
];

// smooth cubic between two anchors: horizontal S-curve for wide links, vertical for tall ones
function ctrl(l: Link): [Pt, Pt, Pt, Pt] {
  const [ax, ay] = l.a;
  const [bx, by] = l.b;
  const dx = bx - ax;
  const dy = by - ay;
  const k = l.k ?? 0.5;
  return Math.abs(dx) >= Math.abs(dy)
    ? [l.a, [ax + dx * k, ay], [bx - dx * k, by], l.b]
    : [l.a, [ax, ay + dy * 0.5], [bx, by - dy * 0.5], l.b];
}

const d = ([p0, p1, p2, p3]: [Pt, Pt, Pt, Pt]) =>
  `M${p0[0]} ${p0[1]} C${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} ${p3[0]} ${p3[1]}`;

const built = LINKS.map((link) => d(ctrl(link)));

// de-duplicated port dots where lines meet the cards
const ports: Pt[] = Array.from(new Map(LINKS.flatMap((l) => [l.a, l.b]).map((p) => [p.join(), p])).values());

const ORBITS = [
  { rx: 300, ry: 98, rot: -20 },
  { rx: 272, ry: 90, rot: 24 },
];

export function TechLines() {
  const common = { fill: "none", strokeLinecap: "round" as const, vectorEffect: "non-scaling-stroke" as const };

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      data-anim-gate
      className="pointer-events-none absolute inset-0 hidden h-full w-full min-[1101px]:block"
      // own layer + containment: its animation repaints only this box, not the page around it
      style={{ filter: "drop-shadow(0 0 5px rgba(139,92,246,.4))", contain: "layout paint style", willChange: "transform" }}
    >
      <defs>
        {/* purple on the left -> blue on the right, across the whole stage */}
        <linearGradient id="tech-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
          <stop offset="0" stopColor="#b392ff" />
          <stop offset="0.5" stopColor="#7c6cf5" />
          <stop offset="1" stopColor="#5aa9ff" />
        </linearGradient>
        <radialGradient id="tech-core">
          <stop offset="0" stopColor="#7c3aed" stopOpacity="0.35" />
          <stop offset="0.6" stopColor="#4c1fc4" stopOpacity="0.12" />
          <stop offset="1" stopColor="#4c1fc4" stopOpacity="0" />
        </radialGradient>

        {built.map((path, i) => (
          <path
            key={`link${i}`}
            id={`tech-link-${i}`}
            d={path}
            fill="none"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </defs>

      {/* breathing energy core behind everything */}
      <circle className="tech-breathe" cx={CX} cy={CY} r={300} fill="url(#tech-core)" />

      {/* orbit rings around the sphere */}
      {ORBITS.map((o, i) => (
        <g key={`o${i}`} transform={`rotate(${o.rot} ${CX} ${CY})`}>
          <ellipse cx={CX} cy={CY} rx={o.rx} ry={o.ry} stroke="url(#tech-grad)" strokeWidth={1} strokeOpacity={0.22} {...common} />
        </g>
      ))}

      {/* smooth links between the cards */}
      {built.map((_, i) => {
        const href = `#tech-link-${i}`;
        return (
          <g key={i}>
            <use href={href} stroke="url(#tech-grad)" strokeWidth={5} strokeOpacity={0.1} />
            <use href={href} stroke="url(#tech-grad)" strokeWidth={1.5} strokeOpacity={0.55} />
          </g>
        );
      })}

      {/* glowing ports where the lines meet the cards (cards sit above, so only the outer half shows) */}
      {ports.map(([x, y], i) => (
        <g key={`p${i}`}>
          <circle cx={x} cy={y} r={7} fill="#7c6cf5" opacity={0.25} />
          <circle cx={x} cy={y} r={3} fill="#e4dbff" />
        </g>
      ))}
    </svg>
  );
}