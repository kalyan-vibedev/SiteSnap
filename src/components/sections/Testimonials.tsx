"use client";

import { motion } from "framer-motion";
import { IconStar } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-ink py-28">
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-primary/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Businesses that{" "}
              <span className="text-gradient-green">grew with us.</span>
            </>
          }
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="relative flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors hover:border-primary/25"
            >
              <div>
                <div className="mb-4 flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <IconStar key={s} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-balance text-base leading-relaxed text-white/70">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 font-display text-sm font-bold text-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
