"use client";
import { useRef } from "react";
import { ScrollConnector, useScrollProgress } from "@/components/Scrollconnector";
import { ScrollReveal } from "@/components/Scrollreveal";

type Step = [string, string, string];

// Card centre (% of stage) + restrained tilt. A 5th card extends the zigzag and ends on the left.
const slots = [
    "min-[1101px]:left-[22.7%] min-[1101px]:top-[18.3%] min-[1101px]:rotate-[-3deg]",
    "min-[1101px]:left-[78%] min-[1101px]:top-[34.1%] min-[1101px]:rotate-[3deg]",
    "min-[1101px]:left-[22.7%] min-[1101px]:top-[61.5%] min-[1101px]:rotate-[3deg]",
    "min-[1101px]:left-[72%] min-[1101px]:top-[81.2%] min-[1101px]:rotate-[-3deg]",
];
const slots5 = [
    "min-[1101px]:left-[22.7%] min-[1101px]:top-[15%] min-[1101px]:rotate-[-3deg]",
    "min-[1101px]:left-[78%] min-[1101px]:top-[28%] min-[1101px]:rotate-[3deg]",
    "min-[1101px]:left-[22.7%] min-[1101px]:top-[50.4%] min-[1101px]:rotate-[3deg]",
    "min-[1101px]:left-[72%] min-[1101px]:top-[66.6%] min-[1101px]:rotate-[-3deg]",
    "min-[1101px]:left-[22.7%] min-[1101px]:top-[86%] min-[1101px]:rotate-[-3deg]",
];

// Path nodes in the stage space (card edges where the dotted line attaches)
const nodes4: [number, number][] = [
    [185.5, 59],
    [317.5, 112],
    [194.5, 219],
    [276.5, 302],
];
const nodes5: [number, number][] = [...nodes4, [194.5, 397]];

// Same line as before, as a path, plus how far along it each node sits (0..1) so a node lights up
// exactly when the drawing line reaches it.
const build = (nodes: [number, number][]) => {
    const pathD = nodes.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
    const segLen = nodes.slice(1).map(([x, y], i) => Math.hypot(x - nodes[i][0], y - nodes[i][1]));
    const total = segLen.reduce((a, b) => a + b, 0);
    const nodeDots = nodes.map(([x, y], i) => ({ x, y, at: segLen.slice(0, i).reduce((a, b) => a + b, 0) / total }));
    return { pathD, nodeDots };
};
const cfg4 = build(nodes4);
const cfg5 = build(nodes5);

// The line finishes drawing at LINE_END of the scroll progress (the rest is breathing room so the last card
// can finish fading in). Card i appears the moment the line reaches its node, then fades in over FADE.
const LINE_END = 0.85;
const FADE = 0.08;

export function HowWeWork({
    steps,
    compact = false,
}: {
    steps: Step[];
    compact?: boolean;
}) {
    const stageRef = useRef<HTMLDivElement>(null);
    const progress = useScrollProgress(stageRef, 0.8, 0.5); // shared by the line and the cards
    const five = steps.length >= 5;
    const { pathD, nodeDots } = five ? cfg5 : cfg4;
    const slotList = five ? slots5 : slots;
    const H = five ? 500 : 410;
    const cardFrom = nodeDots.map((n) => n.at * LINE_END);

    return (
        // Stage: every size inside is in cqw, so the whole zigzag scales as one piece.
        // Change max-w-[1000px] to make it bigger or smaller.
        <div
            ref={stageRef}
            className={`@container relative mx-auto mt-10 w-full ${five ? "min-[1101px]:aspect-[500/500]" : "min-[1101px]:aspect-[500/410]"} ${
                compact ? "max-w-[900px]" : "max-w-[1000px]"
            }`}
        >
            {/* dotted path + nodes, drawn in code (desktop only), above the cards like Figma. Draws with scroll. */}
            <svg
                aria-hidden
                viewBox={`0 0 500 ${H}`}
                className="pointer-events-none absolute inset-0 z-0 hidden size-full min-[1101px]:block"
            >
                <ScrollConnector
                    d={pathD}
                    color="#7a52f0"
                    width={500}
                    height={H}
                    stroke={1.3}
                    dash="5 4"
                    linecap="round"
                    linejoin="round"
                    dots={nodeDots.slice(0, -1)}
                    dotStyle={{ outer: 9, inner: 5, outerFill: "#3a2388", innerFill: "#7a52f0" }}
                    progress={progress}
                    range={[0, LINE_END]}
                />
            </svg>

            <div className="grid gap-6 sm:grid-cols-2 min-[1101px]:contents">
                {steps.map(([n, t, d], i) => (
                    // Desktop only: the card stays hidden until the line reaches it. Scroll up = it hides again.
                    <ScrollReveal
                        key={n}
                        progress={progress}
                        from={i === 0 ? -1 : cardFrom[i]}
                        to={i === 0 ? 0 : cardFrom[i] + FADE}
                        className={`flex flex-col items-center justify-center rounded-[28px] border-[5px] border-black bg-[#6b43e2] px-6 py-8 text-center min-[1101px]:[opacity:var(--rv,1)] min-[1101px]:[scale:var(--rs,1)] min-[1101px]:absolute min-[1101px]:z-10 ${compact ? "min-[1101px]:h-[31cqw] min-[1101px]:w-[34cqw]" : "min-[1101px]:h-[28cqw] min-[1101px]:w-[31cqw]"} min-[1101px]:-translate-x-1/2 min-[1101px]:-translate-y-1/2 min-[1101px]:rounded-[2.8cqw] min-[1101px]:border-[0.55cqw] min-[1101px]:px-[2.2cqw] min-[1101px]:py-[1.8cqw] ${slotList[i]}`}
                    >
                        <span className="text-[34px] font-medium leading-none text-white min-[1101px]:text-[4.4cqw]">
                            {n}
                        </span>
                        <h3 className="mt-2 text-[24px] font-medium leading-tight tracking-normal text-white min-[1101px]:mt-[0.6cqw] min-[1101px]:text-[2.6cqw]">
                            {t}
                        </h3>
                        <p className="mt-2 text-[18px] leading-[1.55] tracking-normal text-white/95 min-[1101px]:mt-[0.8cqw] min-[1101px]:text-[1.8cqw]">
                            {d}
                        </p>
                    </ScrollReveal>
                ))}
            </div>
        </div>
    );
}