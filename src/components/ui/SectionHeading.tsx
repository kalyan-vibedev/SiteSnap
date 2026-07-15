import { cn } from "@/lib/utils";
import { RevealText } from "./RevealText";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <RevealText>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.06] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(57,211,83,0.9)]" />
            {eyebrow}
          </span>
        </RevealText>
      )}
      <RevealText as="h2" delay={0.08} className="font-display max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
        {title}
      </RevealText>
      {description && (
        <RevealText delay={0.16} className="max-w-xl text-balance text-base text-white/55 sm:text-lg">
          {description}
        </RevealText>
      )}
    </div>
  );
}
