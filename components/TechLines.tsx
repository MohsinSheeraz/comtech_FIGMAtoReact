type Pt = [number, number];

// Stage space (1262 x 570). Must match the card layout in TechnologySection.tsx
// (cards are sized in cqw: 1cqw = 12.62 units).
const W = 1262;
const H = 570;
const CX = W / 2; // globe + glow are centred on the stage
const CY = H / 2;

const CARD_H = 87; // 6.9cqw
const GAP = 63; // 5cqw
const TOP = (H - (4 * CARD_H + 3 * GAP)) / 2; // stack is vertically centred
const X_L = 45; // left edge of the first/last left cards (3.6cqw)
const X_R = W - 45; // right edge of the right cards

const SWING = 7; // gentle bow, nearly straight

// One big arc per side, like "(" and ")". It starts at the centre of the first
// card, bows outward behind the middle cards and ends at the same x in the last
// card. The cards are opaque, so the line only shows in the gaps.
const CARD_W = 315.5; // 25cqw
const Y0 = TOP + CARD_H / 2;
const Y1 = TOP + 4 * CARD_H + 3 * GAP - CARD_H / 2;
const BOW = 90; // how far the arc swings outward at its middle

const xAt = (side: "l" | "r", y: number) => {
  const dir = side === "l" ? -1 : 1;
  const xs = side === "l" ? X_L + CARD_W / 2 : X_R - CARD_W / 2;
  return xs + dir * BOW * Math.sin((Math.PI * (y - Y0)) / (Y1 - Y0));
};

const arc = (side: "l" | "r") => {
  const n = 60;
  let d = "";
  for (let k = 0; k <= n; k++) {
    const t = k / n;
    const y = Y0 + (Y1 - Y0) * t;
    const x = xAt(side, y);
    d += `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
};

const LINKS = (["l", "r"] as const).map((side) => ({ d: arc(side) }));

// glowing ports in each gap, where the line meets a card edge
const ports: Pt[] = (["l", "r"] as const).flatMap((side) =>
  [0, 1, 2].flatMap((i): Pt[] => {
    const y1 = TOP + i * (CARD_H + GAP) + CARD_H;
    const y2 = y1 + GAP;
    return [
      [xAt(side, y1), y1],
      [xAt(side, y2), y2],
    ];
  }),
);

export function TechLines() {
  const common = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, vectorEffect: "non-scaling-stroke" as const };

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      data-anim-gate
      className="pointer-events-none absolute inset-0 hidden h-full w-full min-[1101px]:block"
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
      </defs>

      {/* breathing energy core behind the globe (no orbit rings any more) */}
      <circle className="tech-breathe" cx={CX} cy={CY} r={300} fill="url(#tech-core)" />

      {/* ( and ) connectors: soft glow + crisp core */}
      {LINKS.map((l, i) => (
        <g key={`b${i}`}>
          <path d={l.d} stroke="url(#tech-grad)" strokeWidth={5} strokeOpacity={0.1} {...common} />
          <path d={l.d} stroke="url(#tech-grad)" strokeWidth={1.5} strokeOpacity={0.6} {...common} />
        </g>
      ))}

      {/* glowing ports where the line meets the cards */}
      {ports.map(([x, y], i) => (
        <g key={`p${i}`}>
          <circle cx={x} cy={y} r={6} fill="#7c6cf5" opacity={0.25} />
          <circle cx={x} cy={y} r={2.6} fill="#e4dbff" />
        </g>
      ))}
    </svg>
  );
}