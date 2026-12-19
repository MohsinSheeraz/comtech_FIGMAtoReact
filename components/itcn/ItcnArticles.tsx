"use client";

type Article = { outlet: string; title: string; url: string };

// "Download" saves an internet shortcut (.url) to the article, so it works without hosting a copy of someone else's page.
function downloadShortcut(a: Article) {
  const blob = new Blob([`[InternetShortcut]\r\nURL=${a.url}\r\n`], { type: "application/octet-stream" });
  const href = URL.createObjectURL(blob);
  const el = document.createElement("a");
  el.href = href;
  el.download = `${a.outlet} - Comtech Associates.url`;
  document.body.appendChild(el);
  el.click();
  el.remove();
  URL.revokeObjectURL(href);
}

export function ItcnArticles({ items }: { items: Article[] }) {
  return (
    <div className="mx-auto grid max-w-[980px] gap-5">
      {items.map((a) => (
        <article key={a.url} className="itx-card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wide text-[#02c8ff]">{a.outlet}</p>
            <h3 className="mt-2 text-[18px] font-semibold leading-7">{a.title}</h3>
          </div>
          <div className="flex shrink-0 gap-3">
            <a href={a.url} target="_blank" rel="noopener noreferrer" className="itx-btn itx-btn-solid cursor-pointer">
              View ↗
            </a>
            <button type="button" onClick={() => downloadShortcut(a)} className="itx-btn cursor-pointer">
              Download
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
