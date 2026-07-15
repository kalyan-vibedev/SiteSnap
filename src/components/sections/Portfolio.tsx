"use client";

import { motion } from "framer-motion";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { DeviceShowcase } from "@/components/ui/DeviceShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { INDUSTRIES } from "@/lib/data";

const CASE_STUDIES = [
  { industry: INDUSTRIES[7], metric: "+64%", metricLabel: "Enquiry rate", variant: 1 as const },
  { industry: INDUSTRIES[0], metric: "+40%", metricLabel: "Online orders", variant: 0 as const },
  { industry: INDUSTRIES[4], metric: "3.5x", metricLabel: "Bookings", variant: 2 as const },
  { industry: INDUSTRIES[3], metric: "+80%", metricLabel: "Project leads", variant: 3 as const },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative bg-ink py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              One website. <span className="text-gradient-green">Every device.</span>
            </>
          }
          description="Pixel-perfect from a 27-inch monitor to the phone in your customer's pocket."
        />

        <div className="mt-8">
          <DeviceShowcase />
        </div>

        <div className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {CASE_STUDIES.map((cs, i) => (
            <motion.div
              key={cs.industry.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard className="block">
                <div className="relative overflow-hidden rounded-2xl border border-white/10">
                  <BrowserMockup
                    variant={cs.variant}
                    label={cs.industry.name}
                    icon={cs.industry.icon}
                    className="rounded-none border-none"
                  />
                  <div className="flex items-center justify-between border-t border-white/10 bg-surface px-5 py-4">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {cs.industry.name} Project
                      </p>
                      <p className="text-xs text-white/40">{cs.industry.blurb}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-xl font-bold text-primary">
                        {cs.metric}
                      </p>
                      <p className="text-[10px] uppercase tracking-wide text-white/35">
                        {cs.metricLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
