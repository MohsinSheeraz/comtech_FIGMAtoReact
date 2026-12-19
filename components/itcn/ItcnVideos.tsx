"use client";

import Image from "next/image";
import { useState } from "react";

type Video = { src: string; poster: string; title: string; meta: string };

export function ItcnVideos({ videos, landscape = false }: { videos: Video[]; landscape?: boolean }) {
  const [playing, setPlaying] = useState<string | null>(null);

  if (videos.length === 1) {
    const v = videos[0];
    return (
      <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[28px] border border-white/10 bg-black/30 px-4 py-10 sm:px-10">
        {/* blurred poster as the stage backdrop, so a single video never sits in an empty row */}
        <Image src={v.poster} alt="" fill unoptimized sizes="1100px" className="scale-125 object-cover opacity-40 blur-3xl" aria-hidden />
        <figure className={`itx-card relative mx-auto overflow-hidden p-3 ${landscape ? "max-w-[820px]" : "max-w-[380px]"}`}>
          <div className={`relative w-full overflow-hidden rounded-[14px] bg-black ${landscape ? "aspect-video" : "aspect-[9/16]"}`}>
            {playing === v.src ? (
              <video src={v.src} poster={v.poster} controls autoPlay playsInline preload="metadata" className="absolute inset-0 h-full w-full object-contain" onEnded={() => setPlaying(null)} />
            ) : (
              <button type="button" onClick={() => setPlaying(v.src)} aria-label={`Play video: ${v.title}`} className="group absolute inset-0">
                <Image src={v.poster} alt="" fill unoptimized sizes="380px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--itx-accent,#02c8ff)] text-[#04101c] shadow-[0_0_0_8px_rgba(255,255,255,.18)] transition-transform duration-300 group-hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </button>
            )}
          </div>
          <figcaption className="px-2 pb-2 pt-4 text-center">
            <p className="text-[16px] font-semibold leading-6">{v.title}</p>
            <p className="mt-1 text-[14px] text-white/65">{v.meta}</p>
          </figcaption>
        </figure>
      </div>
    );
  }

  return (
    <div data-lenis-prevent={landscape && videos.length > 2 ? true : undefined}
      className={`mx-auto ${
        landscape
          ? videos.length === 1
            ? "grid max-w-[900px] gap-6"
            : videos.length === 2
              ? "grid max-w-[1100px] gap-6 md:grid-cols-2"
              : "flex snap-x snap-mandatory gap-6 overflow-x-auto pb-3 [&>figure]:w-[min(520px,86vw)] [&>figure]:shrink-0 [&>figure]:snap-start"
          : "grid max-w-[1000px] gap-6 sm:grid-cols-3"
      }`}>
      {videos.map((v) => (
        <figure key={v.src} className="itx-card overflow-hidden p-3">
          <div className={`relative w-full ${landscape ? "aspect-video" : "aspect-[9/16]"}  overflow-hidden rounded-[14px] bg-black`}>
            {playing === v.src ? (
              <video
                src={v.src}
                poster={v.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-contain"
                onEnded={() => setPlaying(null)}
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(v.src)}
                aria-label={`Play video: ${v.title}`}
                className="group absolute inset-0"
              >
                <Image src={v.poster} alt="" fill unoptimized sizes="(min-width:640px) 320px, 90vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#09182c]/80 via-transparent to-transparent" />
                <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--itx-accent,#02c8ff)] text-[#04101c] shadow-[0_0_0_8px_rgba(255,255,255,.18)] transition-transform duration-300 group-hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </button>
            )}
          </div>
          <figcaption className="px-2 pb-2 pt-4">
            <p className="text-[16px] font-semibold leading-6">{v.title}</p>
            <p className="mt-1 text-[14px] text-white/65">{v.meta}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
