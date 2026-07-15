"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { IconArrow } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INDUSTRIES } from "@/lib/data";

export function Industries() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="industries" className="relative bg-ink py-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Industries"
          title={
            <>
              Built for how{" "}
              <span className="text-gradient-green">you</span> do business.
            </>
          }
          description="Whatever you run, SiteSnap speaks the visual language your customers already trust."
        />

        <div className="mt-16 divide-y divide-white/8 border-y border-white/10">
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.name}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              data-cursor-hover
              className="group relative flex cursor-pointer items-center justify-between gap-6 overflow-hidden py-6 transition-colors sm:py-7"
            >
              <motion.div
                className="pointer-events-none absolute inset-0 bg-primary/[0.05]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: active === i ? 1 : 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ originX: 0 }}
              />

              <div className="relative flex items-center gap-5 sm:gap-8">
                <span className="font-mono text-xs text-white/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-500 ${
                    active === i
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "border-white/10 bg-white/[0.02] text-white/50"
                  }`}
                >
                  <industry.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                    {industry.name}
                  </h3>
                  <motion.p
                    initial={false}
                    animate={{
                      height: active === i ? "auto" : 0,
                      opacity: active === i ? 1 : 0,
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden text-sm text-white/45"
                  >
                    <span className="block pt-1">{industry.blurb}</span>
                  </motion.p>
                </div>
              </div>

              <IconArrow
                className={`relative h-5 w-5 shrink-0 text-white/30 transition-all duration-500 ${
                  active === i ? "translate-x-1 text-primary" : ""
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
