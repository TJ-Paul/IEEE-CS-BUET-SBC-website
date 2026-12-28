import { useEffect, useRef, type RefObject } from "react";

type Options = { loop?: boolean; onMove?: (at: number) => void };

/** Speed of the spring that brings an item to the middle. Higher is quicker. */
const PULL = 12;

/**
 * A row moved by finger, mouse or trackpad on small screens. One loop sets everything, with no
 * native scrolling or snapping to pull against it. As on a phone's home screen, one swipe moves one item: each item gets --c, its distance from the
 * middle in items, and the styles place it. With `loop` the items wrap round, so there is no end.
 * Returns a function that brings an item to the middle.
 */
export function useCarousel(ref: RefObject<HTMLElement | null>, { loop = false, onMove }: Options = {}) {
  const go = useRef<(i: number) => void>(() => {});
  const moved = useRef(onMove);

  useEffect(() => {
    const row = ref.current!, items = [...row.children] as HTMLElement[], n = items.length;
    const phone = matchMedia("(max-width: 900px)"), still = matchMedia("(prefers-reduced-motion: reduce)");
    let at = 0, target = 0, speed = 0, frame = 0, last = 0, step = 1;

    const limit = (i: number) => (loop ? i : Math.max(0, Math.min(n - 1, i)));
    const place = () => {
      items.forEach((li, i) => {
        const c = loop ? ((((i - at + n / 2) % n) + n) % n) - n / 2 : i - at;
        li.style.setProperty("--c", c.toFixed(4));
        li.style.visibility = Math.abs(c) > 2.2 ? "hidden" : "";
      });
      moved.current?.(at);
    };
    const spring = (now: number) => {
      const t = Math.min(now - last, 64) / 1000, gap = at - target, push = speed + PULL * gap, fade = Math.exp(-PULL * t);
      last = now;
      at = target + (gap + push * t) * fade;
      speed = (speed - PULL * push * t) * fade;
      const there = Math.abs(at - target) < 0.0005 && Math.abs(speed) < 0.005;
      if (there) { at = target; speed = 0; }
      place();
      frame = there ? 0 : requestAnimationFrame(spring);
    };
    const settle = (i: number) => {
      target = limit(i);
      cancelAnimationFrame(frame);
      if (still.matches) { at = target; speed = 0; place(); return; }
      last = performance.now();
      frame = requestAnimationFrame(spring);
    };
    const hold = () => { cancelAnimationFrame(frame); frame = 0; };
    // It follows the hand up to the next item, then resists, as it does past the ends of a row that does not loop
    let base = 0;
    const follow = (to: number) => {
      const edge = Math.max(limit(base - 1), Math.min(limit(base + 1), to));
      at = edge + (to - edge) * 0.2;
      frame ||= requestAnimationFrame(() => { frame = 0; place(); });
    };
    // Let go: on to the next item, or back if it was barely moved. The speed of the hand carries over, without overshooting.
    const release = (way: number, pace: number) => {
      hold();
      const next = limit(base + way);
      speed = Math.sign(pace) === Math.sign(next - at) ? Math.sign(pace) * Math.min(Math.abs(pace), PULL * Math.abs(next - at)) : 0;
      settle(next);
    };
    go.current = (i) => settle(loop ? i + Math.round((at - i) / n) * n : i);

    // Finger or mouse
    let id = -1, x0 = 0, from = 0, dragging = false, trail: { x: number; t: number }[] = [];
    const down = (e: PointerEvent) => {
      if (!phone.matches || !e.isPrimary || e.button) return;
      id = e.pointerId; x0 = e.clientX; dragging = false; trail = [{ x: x0, t: e.timeStamp }];
      step = items[0].offsetWidth + parseFloat(getComputedStyle(row).columnGap);
    };
    const drag = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      if (!dragging) {
        if (Math.abs(e.clientX - x0) < 6) return;
        dragging = true; x0 = e.clientX; from = at; base = target;
        hold();
        row.setPointerCapture(id);
      }
      trail.push({ x: e.clientX, t: e.timeStamp });
      if (trail.length > 6) trail.shift();
      follow(from - (e.clientX - x0) / step);
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      id = -1;
      if (!dragging) return;
      const recent = trail.filter((p) => e.timeStamp - p.t < 110), a = recent[0], b = recent.at(-1);
      const pace = a && b && b.t > a.t ? ((a.x - b.x) / step / (b.t - a.t)) * 1000 : 0, far = (x0 - e.clientX) / step;
      const flick = Math.abs(pace) > 0.4;
      release(e.type === "pointercancel" ? 0 : flick ? Math.sign(pace) : Math.abs(far) > 0.33 ? Math.sign(far) : 0, pace);
    };
    // The end of a drag is not a tap on the link under it
    const click = (e: MouseEvent) => { if (dragging) { e.preventDefault(); e.stopPropagation(); dragging = false; } };
    const noGhost = (e: Event) => { if (phone.matches) e.preventDefault(); };

    // Trackpad. It does not say when the fingers lift, only that the movement fades, and its glide goes on
    // long after. So a swipe is let go as soon as it fades, and the rest of that glide is ignored.
    let quiet = 0, swiping = false, spent = false, sum = 0, peak = 0, before = 0, fading = 0, then = 0, pace = 0;
    const letGo = () => {
      swiping = false;
      spent = true;
      release(Math.abs(sum) > 16 ? Math.sign(sum) : 0, pace);
    };
    const wheel = (e: WheelEvent) => {
      if (!phone.matches || (Math.abs(e.deltaX) <= Math.abs(e.deltaY) && !swiping)) return;
      e.preventDefault();
      e.stopPropagation();
      const size = Math.abs(e.deltaX), way = Math.sign(e.deltaX);
      clearTimeout(quiet);
      quiet = window.setTimeout(() => { if (swiping) letGo(); spent = false; before = 0; }, 90);
      // Faster again, or turned round: a new swipe has begun during the old glide
      if (spent && ((size > before * 1.5 && size > before + 5) || (way && way !== Math.sign(sum) && size > 3))) spent = false;
      if (!spent) {
        if (!swiping) {
          swiping = true;
          sum = peak = fading = pace = 0;
          from = at; base = target; then = e.timeStamp - 16;
          step = items[0].offsetWidth + parseFloat(getComputedStyle(row).columnGap);
          hold();
        }
        sum += e.deltaX;
        peak = Math.max(peak, size);
        fading = size < before ? fading + 1 : 0;
        pace = pace * 0.5 + (e.deltaX / step / Math.max(e.timeStamp - then, 8)) * 500;
        then = e.timeStamp;
        follow(from + Math.max(-0.6, Math.min(0.6, sum / step)));
        if ((fading > 1 && size < peak * 0.8) || Math.abs(sum) >= step * 0.5) letGo();
      }
      before = size;
    };
    const focus = (e: FocusEvent) => {
      const i = items.findIndex((li) => li.contains(e.target as Node));
      if (phone.matches && i >= 0 && (e.target as HTMLElement).matches(":focus-visible")) go.current(i);
    };

    // Fetch every photograph as the row comes near, so none appears halfway through a swipe
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      if (phone.matches) row.querySelectorAll("img").forEach((img) => { img.loading = "eager"; img.decode().catch(() => {}); });
    }, { rootMargin: "800px 0px" });
    near.observe(row);

    const size = () => {
      if (phone.matches) return place();
      hold();
      items.forEach((li) => { li.style.removeProperty("--c"); li.style.visibility = ""; });
    };
    size();
    phone.addEventListener("change", size);
    row.addEventListener("pointerdown", down);
    row.addEventListener("pointermove", drag);
    row.addEventListener("pointerup", up);
    row.addEventListener("pointercancel", up);
    row.addEventListener("click", click, true);
    row.addEventListener("dragstart", noGhost);
    row.addEventListener("wheel", wheel, { passive: false });
    row.addEventListener("focusin", focus);
    return () => {
      hold();
      clearTimeout(quiet);
      near.disconnect();
      phone.removeEventListener("change", size);
      row.removeEventListener("pointerdown", down);
      row.removeEventListener("pointermove", drag);
      row.removeEventListener("pointerup", up);
      row.removeEventListener("pointercancel", up);
      row.removeEventListener("click", click, true);
      row.removeEventListener("dragstart", noGhost);
      row.removeEventListener("wheel", wheel);
      row.removeEventListener("focusin", focus);
    };
  }, [ref, loop]);

  return (i: number) => go.current(i);
}
