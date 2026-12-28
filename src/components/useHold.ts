import { type RefObject, useEffect } from "react";

const TIME = 450;

/** Brings an endless CSS animation gently to a stop while `held`, and back up to speed afterwards. */
export function useHold(root: RefObject<HTMLElement | null>, name: string, held: boolean) {
  useEffect(() => {
    const running = root.current!.getAnimations({ subtree: true }).filter((a) => (a as CSSAnimation).animationName === name);
    const goal = held ? 0 : 1, from = running[0]?.playbackRate ?? goal;
    if (from === goal) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, Math.max(0, now - start) / TIME);
      running.forEach((a) => { a.playbackRate = from + (goal - from) * t * (2 - t); });
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [root, name, held]);
}
