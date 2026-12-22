import { slugify, type TocEntry } from "@/lib/post-code";

/* Table of Contents: numbered H2 sections, with their H3 subheadings as bullets underneath.
   `links` is off in the admin preview, where the headings are text boxes. */
export function PostToc({ entries, links = true }: { entries: TocEntry[]; links?: boolean }) {
  const item = (text: string) =>
    links ? (
      <a
        href={`#${slugify(text)}`}
        className="cursor-pointer transition-colors hover:text-white hover:underline hover:underline-offset-4"
      >
        {text}
      </a>
    ) : (
      text
    );
  return (
    <nav aria-label="Table of contents" className="rounded-[30px] leadership-border p-6">
      <p className="text-[14px] font-medium uppercase tracking-wide text-white/60">
        Table of Contents
      </p>
      <ol className="mt-3 list-decimal space-y-2 pl-6 text-[17px] leading-[28px] tracking-tighter marker:text-white/60">
        {entries.map((e, i) => (
          <li key={i} className="text-white/90">
            {item(e.text)}
            {e.children.length > 0 && (
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[15px] leading-[24px] text-white/70 marker:text-white/40">
                {e.children.map((c, j) => (
                  <li key={j}>{item(c)}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
