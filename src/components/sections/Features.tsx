"use client";

import { motion } from "framer-motion";
import { RevealGroup, revealItemVariants } from "@/components/ui/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEATURES } from "@/lib/data";

export function Features() {
  return (
    <section id="features" className="relative bg-ink py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Features"
          title={
            <>
              Everything a premium website{" "}
              <span className="text-gradient-green">needs to convert.</span>
            </>
          }
          description="No bloated page builders. Every SiteSnap site ships hand-tuned for speed, search, and trust."
        />

        <RevealGroup
          stagger={0.06}
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.name}
              variants={revealItemVariants}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-primary/30 hover:bg-white/[0.04] lg:col-span-1 sm:[&:nth-child(9)]:col-span-1"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/0 blur-2xl transition-all duration-500 group-hover:bg-primary/15" />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/[0.08] text-primary transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <feature.icon className="h-5 w-5" />
              </div>
              <div className="relative">
                <h3 className="font-display text-sm font-semibold text-white">
                  {feature.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/45">
                  {feature.blurb}
                </p>
              </div>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
