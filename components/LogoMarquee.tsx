"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* After the last touch / scroll, wait this long (ms) before the strip drifts again. */
const RESUME_DELAY = 2500;

type Props = {
  children: ReactNode;
  /** Seconds for the strip to drift past one full copy of the logos. */
  loopSeconds: number;
  /** Accessible name of the strip. */
  label: string;
  /** Classes for the outer box (width, margins, position). */
  className?: string;
  /** Classes for the scrolling element (vertical padding, so glows/hover lifts are not clipped). */
  scrollerClassName?: string;
};

/*
 * Horizontal logo strip that works by hand (swipe, trackpad, mouse drag) and on its own (hero logos + technology partners).
 *
 * It used to be a CSS transform marquee inside `overflow: hidden`. On iPhone that meant:
 *   - "Reduce Motion" on  -> the animation is switched off, the strip is frozen on the first
 *     few logos and the rest can never be reached;
 *   - "Reduce Motion" off -> it drifts, but a swipe does nothing (nothing is scrollable).
 *
 * Now the strip is a real native scroller (swipe, momentum, trackpad), and a small loop nudges
 * `scrollLeft` to keep it drifting. It stops drifting while a finger or mouse is on it and for a
 * moment afterwards. When the visitor has Reduce Motion switched on (OS accessibility setting) it
 * does not drift, on purpose, but every logo stays reachable by swiping.
 * Children must be two identical copies of the logo list so the loop is seamless.
 */
export function LogoMarquee({
  children,
  loopSeconds,
  label,
  className = "",
  scrollerClassName = "",
}: Props) {
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // One copy of the list is exactly half the scrollable width. The two copies are identical, so
    // moving by `half` never changes what is on screen: we use that to loop in both directions.
    let half = el.scrollWidth / 2;
    let pos = half; // float position we drift to (scrollLeft itself may be rounded by the browser)
    let written = 0; // what scrollLeft read back right after our own last write

    // The browser may round what we assign (page zoom, device pixels), so remember the value it
    // actually kept: a later scroll event that lands there is ours, anything else is the user's.
    const write = (v: number) => {
      el.scrollLeft = v;
      written = el.scrollLeft;
    };
    write(pos);

    let raf = 0;
    let last = 0;
    let holdUntil = 0;
    let hovering = false;
    let touching = false;
    let settle: number | undefined;

    // Keep the position in the middle band so there is always room to swipe either way.
    const keepInBand = () => {
      let s = el.scrollLeft;
      if (s < half * 0.5) s += half;
      else if (s >= half * 1.5) s -= half;
      if (s !== el.scrollLeft) write(s);
      pos = s;
    };

    // Re-centre only once the user has stopped (touch released and momentum finished): moving
    // scrollLeft in the middle of a swipe would cancel it on iOS.
    const scheduleSettle = () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => (touching ? scheduleSettle() : keepInBand()), 160);
    };

    // A scroll we did not cause (swipe, momentum, trackpad) -> adopt it and hold the drift.
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - written) <= 1.5) return;
      pos = written = el.scrollLeft;
      holdUntil = performance.now() + RESUME_DELAY;
      scheduleSettle();
    };

    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = () => {
      touching = false;
      holdUntil = performance.now() + RESUME_DELAY;
      scheduleSettle();
    };
    // Mouse only: on touch screens "hover" sticks after a tap and would freeze the strip.
    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = false;
    };
    // Mouse drag (touch and trackpad already scroll natively). Treated like a touch: no drift, no re-centring.
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = touching = true;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (dragging) el.scrollLeft = startLeft - (e.clientX - startX);
    };
    const onPointerUp = () => {
      if (!dragging) return;
      dragging = touching = false;
      el.style.cursor = "";
      holdUntil = performance.now() + RESUME_DELAY;
      scheduleSettle();
    };
    const onDragStart = (e: Event) => e.preventDefault(); // no ghost image when dragging a logo
    const onResize = () => {
      half = el.scrollWidth / 2;
      keepInBand();
    };

    const tick = (t: number) => {
      // Cap only to avoid a leap after the tab was in the background; slow frames must not slow the drift.
      const dt = last ? Math.min(t - last, 250) : 0;
      last = t;
      if (!reduceMotion.matches && !hovering && !touching && t > holdUntil) {
        pos += (half / loopSeconds) * (dt / 1000);
        if (pos >= half * 1.5) pos -= half;
        write(pos);
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Only run the loop while the strip is on screen.
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(el);

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("pointerenter", onPointerEnter);
    el.addEventListener("pointerleave", onPointerLeave);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("dragstart", onDragStart);
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      window.clearTimeout(settle);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("pointerenter", onPointerEnter);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("dragstart", onDragStart);
      window.removeEventListener("resize", onResize);
    };
  }, [loopSeconds]);

  return (
    <div
      className={`${className} [-webkit-mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]`}
    >
      <div
        ref={scroller}
        data-logo-scroller
        role="group"
        aria-label={label}
        className={`cursor-grab select-none overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${scrollerClassName}`}
      >
        <div className="flex w-max items-center">{children}</div>
      </div>
    </div>
  );
}
