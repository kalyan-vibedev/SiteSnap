"use client";

import { motion } from "framer-motion";

function ScreenContent() {
  return (
    <div className="flex h-full w-full flex-col gap-1.5 bg-[#101010] p-2">
      <div className="flex items-center justify-between">
        <div className="h-1 w-6 rounded-full bg-white/30" />
        <div className="h-1 w-3 rounded-full bg-primary/70" />
      </div>
      <div className="flex-1 rounded-sm bg-gradient-to-br from-primary/20 via-white/5 to-transparent" />
      <div className="grid grid-cols-3 gap-1">
        <div className="h-2 rounded-sm bg-white/10" />
        <div className="h-2 rounded-sm bg-white/10" />
        <div className="h-2 rounded-sm bg-white/10" />
      </div>
    </div>
  );
}

const DEVICES = [
  {
    key: "desktop",
    label: "Desktop",
    className: "left-1/2 top-2 h-40 w-64 -translate-x-1/2 sm:h-48 sm:w-80",
    delay: 0,
  },
  {
    key: "laptop",
    label: "Laptop",
    className: "left-[8%] top-32 h-28 w-44 sm:h-32 sm:w-56",
    delay: 0.5,
  },
  {
    key: "tablet",
    label: "Tablet",
    className: "right-[6%] top-28 h-36 w-28 sm:h-40 sm:w-32",
    delay: 1,
  },
  {
    key: "phone",
    label: "Phone",
    className: "left-[38%] top-[62%] h-32 w-16 sm:h-36 sm:w-20",
    delay: 1.5,
  },
];

export function DeviceShowcase() {
  return (
    <div className="relative mx-auto h-[280px] w-full max-w-3xl sm:h-[340px]">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.08] blur-[100px]" />
      {DEVICES.map((d) => (
        <motion.div
          key={d.key}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, delay: d.delay * 0.15, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute animate-float rounded-xl border border-white/12 bg-surface p-1.5 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.8)] ${d.className}`}
          style={{ animationDelay: `${d.delay}s` }}
        >
          <div className="h-full w-full overflow-hidden rounded-md border border-white/5">
            <ScreenContent />
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-widest text-white/30">
            {d.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
