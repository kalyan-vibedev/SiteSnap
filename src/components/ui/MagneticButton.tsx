"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  fullWidth?: boolean;
  onClick?: () => void;
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className,
  fullWidth = false,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.35, y: y * 0.35 });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  const Comp = href ? Link : "button";

  return (
    <motion.div
      ref={ref}
      data-cursor-hover
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.3 }}
      className={cn("inline-block", fullWidth && "w-full")}
    >
      <Comp
        href={href as string}
        onClick={onClick}
        className={cn(
          "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-shadow duration-300",
          fullWidth && "w-full",
          variant === "primary"
            ? "bg-primary text-ink shadow-[0_0_0_0_rgba(57,211,83,0.5)] hover:shadow-[0_0_32px_4px_rgba(57,211,83,0.45)]"
            : "border border-white/15 bg-white/[0.03] text-white backdrop-blur-sm hover:border-primary/40 hover:bg-white/[0.06]",
          className
        )}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        )}
        <span className="relative z-10">{children}</span>
      </Comp>
    </motion.div>
  );
}
