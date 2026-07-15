"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";

type Particle = {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
};

export function CTA() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Deferred to after mount (not useState lazy-init) so the server-rendered
    // markup has no random values to mismatch during hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setParticles(
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 4,
        duration: Math.random() * 3 + 4,
      }))
    );
  }, []);

  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-gradient-to-b from-ink via-ink to-black py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-primary"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{ opacity: [0, 0.8, 0], y: [0, -40] }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.1] blur-[160px]" />
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-10 w-full max-w-md overflow-hidden rounded-2xl border border-primary/25 bg-surface shadow-[0_0_80px_-10px_rgba(57,211,83,0.35)]"
        >
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#161616] px-3 py-2.5">
            <span className="h-2 w-2 rounded-full bg-primary/70" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <div className="ml-2 flex-1 rounded-full bg-white/5 px-3 py-1 text-[9px] text-white/30">
              yourbusiness.in
            </div>
          </div>
          <div className="flex flex-col items-center gap-3 p-8">
            <span className="h-2.5 w-2.5 animate-pulse-glow rounded-full bg-primary" />
            <div className="h-2 w-32 rounded-full bg-white/25" />
            <div className="h-1.5 w-44 rounded-full bg-white/10" />
            <div className="mt-2 h-8 w-28 rounded-full bg-primary" />
          </div>
        </motion.div>

        <RevealText as="h2" className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
          Your business deserves a{" "}
          <span className="text-gradient-green">website this good.</span>
        </RevealText>

        <RevealText delay={0.1} className="mt-5 max-w-md text-white/50">
          Starting at ₹5,000. Live in days. No templates, no compromises.
        </RevealText>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href="#pricing">Start Your Website</MagneticButton>
          <MagneticButton href="https://wa.me/910000000000" variant="secondary">
            Chat on WhatsApp
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
