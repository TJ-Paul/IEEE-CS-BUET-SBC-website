"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Lets the mouse wheel glide instead of stepping. Touch screens and reduced motion keep the device's own scrolling. */
export function Glide() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, autoRaf: true, anchors: true, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
