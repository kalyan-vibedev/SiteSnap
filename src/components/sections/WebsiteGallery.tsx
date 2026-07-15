"use client";

import { motion } from "framer-motion";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { INDUSTRIES } from "@/lib/data";

export function WebsiteGallery() {
  return (
    <section id="gallery" className="relative overflow-hidden bg-ink py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Website Gallery"
          title={
            <>
              One design language.{" "}
              <span className="text-gradient-green">Every industry.</span>
            </>
          }
          description="Every SiteSnap build is tailored to the business it represents — same premium polish, completely different personality."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{
                duration: 0.7,
                delay: (i % 4) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ animationDelay: `${i * 0.4}s` }}
              className="animate-float"
            >
              <TiltCard>
                <BrowserMockup
                  variant={(i % 4) as 0 | 1 | 2 | 3}
                  label={industry.name}
                  icon={industry.icon}
                />
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
