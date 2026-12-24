import { AnimatedNumber } from "@/components/AnimatedNumber";

type Stat = [string, string];

const DEFAULT_STATS: Stat[] = [
  ["10+ Years", "In Operation"],
  ["1000+", "Projects Delivered"],
  ["15+", "Technology Partners"],
  ["24/7", "Security Operations Support"],
];

/* `items` is optional, so every existing <Stats /> keeps rendering exactly as before. */
export const Stats = ({
  className,
  items = DEFAULT_STATS,
  interactive = false,
  compact = false,
  boxed = false,
}: {
  className?: string;
  items?: Stat[];
  interactive?: boolean;
  compact?: boolean;
  boxed?: boolean;
}) => {
  const statItems = items.map(([a, b], index) => (
    <div
      className={`${compact ? `stat stat-compact ${boxed ? "stat-compact-boxed gborder-new" : ""}` : "card stat gborder-new"} ${interactive ? "stat-interactive" : ""} ${interactive && index === 0 ? "is-active" : ""}`}
      key={a}
    >
      <AnimatedNumber value={a} />
      <span>{b}</span>
    </div>
  ));

  return (
    <div
      className={`${compact ? "w-full px-6 sm:px-10 lg:px-16" : "wrap"} ${
        // the interactive row sits right under a page hero: 28px + the hero's 36px = the 64px mobile rhythm;
        // 32px below + the next section's 32px padding = 64px again
        interactive && !compact ? "max-sm:mt-7! max-sm:mb-8!" : ""
      } ${className ?? ""}`}
    >
      <div
        data-count={items.length}
        className={
          compact
            ? `stats stats-compact ${boxed ? "stats-compact-boxed card" : ""}`
            : "card stats"
        }
      >
        {statItems}
      </div>
    </div>
  );
};
