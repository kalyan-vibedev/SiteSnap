"use client";

import { animate, motion, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";

const EXIT_MS = 700;
// Hard cap: the overlay always leaves the DOM by this time, even if
// RAF-driven animations are throttled (background tab, low-power mode).
const MAX_LIFETIME_MS = 4000;

export function Preloader() {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(count, 100, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
      onComplete: () => setTimeout(() => setFading(true), 200),
    });
    const failsafe = setTimeout(() => setFading(true), MAX_LIFETIME_MS - EXIT_MS);
    return () => {
      controls.stop();
      clearTimeout(failsafe);
    };
  }, [count]);

  useEffect(() => {
    if (!fading) return;
    const t = setTimeout(() => setGone(true), EXIT_MS);
    return () => clearTimeout(t);
  }, [fading]);

  useEffect(() => {
    document.body.style.overflow = gone || fading ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [fading, gone]);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ink transition-opacity ease-out"
      style={{
        opacity: fading ? 0 : 1,
        transitionDuration: `${EXIT_MS}ms`,
        pointerEvents: fading ? "none" : "auto",
      }}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex flex-col items-center gap-6"
      >
        <div className="relative flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-primary/20 border-t-primary" />
          <div className="absolute inset-3 rounded-full bg-primary/10 blur-md animate-pulse-glow" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="SiteSnap" className="h-8 w-auto" />
        <div className="font-mono text-3xl font-light tabular-nums text-white">
          {display}
          <span className="text-primary">%</span>
        </div>
      </motion.div>
    </div>
  );
}
