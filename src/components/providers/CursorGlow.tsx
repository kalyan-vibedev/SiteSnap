"use client";

import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      // matchMedia is only available client-side, so this can't be a lazy useState initializer.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsTouch(true);
      return;
    }

    const glowPos = { x: 0, y: 0 };
    const dotPos = { x: 0, y: 0 };
    let mouseX = 0;
    let mouseY = 0;
    let raf = 0;

    function onMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }

    function onOver(e: MouseEvent) {
      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest("[data-cursor-hover]"));
    }

    function loop() {
      dotPos.x += (mouseX - dotPos.x) * 0.35;
      dotPos.y += (mouseY - dotPos.y) * 0.35;
      glowPos.x += (mouseX - glowPos.x) * 0.12;
      glowPos.y += (mouseY - glowPos.y) * 0.12;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPos.x}px, ${glowPos.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (isTouch) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[280px] w-[280px] rounded-full transition-[opacity,width,height] duration-300 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(57,211,83,0.14) 0%, rgba(57,211,83,0.05) 40%, transparent 70%)",
          opacity: isHovering ? 1 : 0.7,
          width: isHovering ? 360 : 280,
          height: isHovering ? 360 : 280,
        }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 rounded-full bg-primary transition-[width,height] duration-200 ease-out"
        style={{
          width: isHovering ? 14 : 8,
          height: isHovering ? 14 : 8,
          boxShadow: "0 0 12px rgba(57,211,83,0.8)",
        }}
      />
    </div>
  );
}
