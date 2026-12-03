export type FaqRow = { q: string; a: string };

/* FAQ block rendered in the same position as it appears in the article editor. */
export function PostFaq({
  items,
  className = "my-5",
}: {
  items: FaqRow[];
  className?: string;
}) {
  const completeItems = items.filter(({ q, a }) => q.trim() && a.trim());
  if (completeItems.length === 0) return null;
  return (
    <section aria-label="FAQ" className={className}>
      <p
        className="text-lg font-medium uppercase tracking-wide text-white/60"
      >
        FAQ
      </p>
      <div className="mt-3 divide-y divide-white/10">
        {completeItems.map(({ q, a }, i) => (
          <details key={i} className="group py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium leading-[26px] tracking-tighter [&::-webkit-details-marker]:hidden">
              {q}
              <span
                aria-hidden
                className="text-[24px] font-normal transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 text-md leading-[26px] tracking-tighter text-white/85">
              {a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
