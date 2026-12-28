"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/content/asset";
import { FRONT, PHOTO, lit, stairs, windows } from "@/content/lights";

const WORDS = ["IEEE", "CS", "BUET"];
const HOLD = 4200;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const front = { left: pct(FRONT.x, PHOTO.w), top: pct(FRONT.y, PHOTO.h), width: pct(FRONT.w, PHOTO.w), height: pct(FRONT.h, PHOTO.h) };

/** The ECE Building at dusk. Its windows light up to spell the chapter's initials, and answer the pointer. */
export function LitBuilding() {
  const glass = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const [isPaused, setPaused] = useState(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = glass.current!.getContext("2d")!, halo = glow.current!.getContext("2d")!;
    const level = windows.map(() => 0), goal = windows.map(() => 0), from = windows.map(() => 0);
    let word = -1, next = 0, frame = 0, visible = true, last = 0;

    const spell = (now: number) => {
      word = (word + 1) % WORDS.length;
      lit(WORDS[word]).forEach((on, i) => {
        goal[i] = on ? 0.86 + Math.random() * 0.14 : Math.random() < 0.07 ? 0.16 : 0;
        // Lights come on in no particular order, the way a building fills up
        from[i] = now + Math.random() * 1100 + (on ? 350 : 0);
      });
      next = now + HOLD;
    };
    const draw = () => {
      ctx.clearRect(0, 0, FRONT.w, FRONT.h);
      windows.forEach((w, i) => {
        if (level[i] < 0.01) return;
        ctx.fillStyle = `rgb(255 ${190 + (i * 7) % 22} ${92 + (i * 13) % 40} / ${level[i]})`;
        ctx.beginPath();
        w.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.fill();
      });
      halo.clearRect(0, 0, 185, 150);
      halo.drawImage(glass.current!, 0, 0, 185, 150);
    };
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (now >= next && !paused.current) spell(now);
      let moving = false;
      for (let i = 0; i < level.length; i++) {
        if (now < from[i] || Math.abs(goal[i] - level[i]) < 0.005) continue;
        level[i] += (goal[i] - level[i]) * (1 - Math.exp(-dt / 110));
        moving = true;
      }
      if (moving) draw();
      frame = requestAnimationFrame(tick);
    };

    if (still) {
      lit(WORDS[0]).forEach((on, i) => (level[i] = on ? 0.95 : 0));
      draw();
      return;
    }
    next = performance.now() + 900;
    const run = () => { cancelAnimationFrame(frame); if (visible) frame = requestAnimationFrame(tick); };
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    seen.observe(glass.current!);

    const el = glass.current!;
    const touch = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const x = ((e.clientX - box.left) / box.width) * FRONT.w, y = ((e.clientY - box.top) / box.height) * FRONT.h;
      windows.forEach((w, i) => {
        const near = Math.hypot((w[0][0] + w[2][0]) / 2 - x, (w[0][1] + w[2][1]) / 2 - y);
        if (near < 46) { level[i] = Math.max(level[i], 1 - near / 70); from[i] = performance.now() + 260; }
      });
      draw();
    };
    el.addEventListener("pointermove", touch);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); el.removeEventListener("pointermove", touch); };
  }, []);

  return (
    <div className="scene">
      <div className="scene__building">
        {/* A cut-out with transparency at one size, so next/image would add nothing */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/photos/ece-dusk.webp")} width={PHOTO.w} height={PHOTO.h} fetchPriority="high" alt="The ECE Building at BUET at dusk, its windows lighting up to spell IEEE, CS and BUET" />
        {/* The same picture already blurred. Fading to it costs far less than blurring the live scene on every frame. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="scene__soft" src={asset("/photos/ece-dusk-soft.webp")} width={PHOTO.w} height={PHOTO.h} alt="" />
        <svg className="scene__stairs" viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} aria-hidden="true">{stairs.map((p) => <polygon key={p} points={p} />)}</svg>
        <canvas ref={glow} className="scene__glow" width={185} height={150} style={front} aria-hidden="true" />
        <canvas ref={glass} className="scene__glass" width={FRONT.w} height={FRONT.h} style={front} aria-hidden="true" />
      </div>
      <button className="scene__pause" type="button" onClick={() => { paused.current = !paused.current; setPaused(paused.current); }}>
        <svg viewBox="0 0 16 16" aria-hidden="true">{isPaused ? <path d="M4 2l9 6-9 6z" /> : <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />}</svg>
        {isPaused ? "Play lights" : "Pause lights"}
      </button>
    </div>
  );
}
