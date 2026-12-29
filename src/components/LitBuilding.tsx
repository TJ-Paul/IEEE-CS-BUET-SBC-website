"use client";

import { useEffect, useRef, useState } from "react";
import { PlayIcon } from "@/components/PlayIcon";
import { asset } from "@/content/asset";
import { words } from "@/content/words";
import type { Lang } from "@/data/events";
import { FRONT, PHOTO, lit, stairs, windows } from "@/content/lights";

const WORDS = ["IEEE", "CS", "BUET"];
const HOLD = 4200;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const centres = windows.map((w) => [(w[0][0] + w[2][0]) / 2, (w[0][1] + w[2][1]) / 2]);
const front = { left: pct(FRONT.x, PHOTO.w), top: pct(FRONT.y, PHOTO.h), width: pct(FRONT.w, PHOTO.w), height: pct(FRONT.h, PHOTO.h) };

/** The ECE Building at dusk. Its windows light up to spell the chapter's initials, and answer the pointer. */
export function LitBuilding({ lang }: { lang: Lang }) {
  const t = words[lang];
  const glass = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const [isPaused, setPaused] = useState(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia("(max-width: 900px)");
    const el = glass.current!;
    const ctx = el.getContext("2d")!, halo = glow.current!.getContext("2d")!;
    const level = windows.map(() => 0), goal = windows.map(() => 0), from = windows.map(() => 0);
    // Where the front was tapped: a ring of light runs out from each point
    let rings: { x: number; y: number; at: number; soft?: boolean }[] = [];
    let word = -1, next = 0, frame = 0, visible = true, last = 0;

    const spell = (now: number) => {
      word = (word + 1) % WORDS.length;
      lit(WORDS[word]).forEach((on, i) => {
        goal[i] = on ? 0.94 + Math.random() * 0.06 : Math.random() < 0.07 ? 0.1 : 0;
        // Lights come on in no particular order, the way a building fills up
        from[i] = now + Math.random() * 1100 + (on ? 350 : 0);
      });
      next = now + HOLD;
      // On a phone a faint wave runs out from the middle and leaves the new word behind it
      if (phone.matches) rings.push({ x: FRONT.w / 2, y: FRONT.h / 2, at: now, soft: true });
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
      halo.drawImage(el, 0, 0, 185, 150);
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
      if (rings.length) {
        rings = rings.filter((r) => now - r.at < 1300);
        rings.forEach((r) => centres.forEach(([x, y], i) => {
          if (Math.abs(Math.hypot(x - r.x, y - r.y) - (now - r.at) * 0.62) < 24) { level[i] = Math.max(level[i], r.soft ? 0.2 : 0.34); from[i] = now + 90; }
        }));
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
    seen.observe(el);

    const point = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      return { x: ((e.clientX - box.left) / box.width) * FRONT.w, y: ((e.clientY - box.top) / box.height) * FRONT.h };
    };
    const tap = (e: PointerEvent) => { rings.push({ ...point(e), at: performance.now() }); };
    const touch = (e: PointerEvent) => {
      const { x, y } = point(e);
      centres.forEach(([cx, cy], i) => {
        const near = Math.hypot(cx - x, cy - y);
        if (near < 46) { level[i] = Math.max(level[i], (1 - near / 70) * (e.pointerType === "mouse" ? 1 : 0.4)); from[i] = performance.now() + 260; }
      });
      draw();
    };
    el.addEventListener("pointermove", touch);
    el.addEventListener("pointerdown", tap);
    return () => { visible = false; cancelAnimationFrame(frame); seen.disconnect(); el.removeEventListener("pointermove", touch); el.removeEventListener("pointerdown", tap); };
  }, []);

  return (
    <div className="scene">
      <div className="scene__building">
        {/* A cut-out with transparency at one size, so next/image would add nothing */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/photos/ece-dusk.webp")} width={PHOTO.w} height={PHOTO.h} fetchPriority="high" alt={t.buildingAlt} />
        <svg className="scene__stairs" viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} aria-hidden="true">{stairs.map((p) => <polygon key={p} points={p} />)}</svg>
        <canvas ref={glow} className="scene__glow" width={185} height={150} style={front} aria-hidden="true" />
        <canvas ref={glass} className="scene__glass" width={FRONT.w} height={FRONT.h} style={front} aria-hidden="true" />
      </div>
      <button className="scene__pause" type="button" onClick={() => { paused.current = !paused.current; setPaused(paused.current); }}>
        <PlayIcon paused={isPaused} />
        <span key={String(isPaused)} className="fresh">{isPaused ? t.playLights : t.pauseLights}</span>
      </button>
    </div>
  );
}
