"use client";

import { motion } from "framer-motion";
import { IconCheck } from "@/components/ui/icons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PLANS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-ink py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-[150px]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Premium design.{" "}
              <span className="text-gradient-green">Honest pricing.</span>
            </>
          }
          description="Transparent, all-inclusive packages starting at ₹5,000 — no hidden fees, no surprise invoices."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <RevealText key={plan.name} delay={i * 0.1} y={40}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 250, damping: 22 }}
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-8",
                  plan.highlighted
                    ? "glow-border bg-gradient-to-b from-primary/[0.08] to-transparent"
                    : "border-white/10 bg-white/[0.02]"
                )}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
                    Most Popular
                  </span>
                )}

                <h3 className="font-display text-lg font-semibold text-white">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-white/45">{plan.tagline}</p>

                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-4xl font-bold text-white">
                    ₹{plan.price.toLocaleString("en-IN")}
                  </span>
                  <span className="pb-1 text-sm text-white/40">/ one-time</span>
                </div>

                <ul className="mt-8 flex flex-1 flex-col gap-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/65">
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <MagneticButton
                    href="#cta"
                    variant={plan.highlighted ? "primary" : "secondary"}
                    fullWidth
                  >
                    Get Started
                  </MagneticButton>
                </div>
              </motion.div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
