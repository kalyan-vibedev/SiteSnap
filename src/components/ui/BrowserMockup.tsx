import { cn } from "@/lib/utils";

type BrowserMockupProps = {
  variant?: 0 | 1 | 2 | 3;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
};

export function BrowserMockup({
  variant = 0,
  label,
  icon: Icon,
  className,
}: BrowserMockupProps) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]",
        className
      )}
    >
      {/* chrome */}
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#161616] px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-primary/70" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <div className="ml-2 flex-1 truncate rounded-full bg-white/5 px-3 py-1 text-[9px] text-white/30">
          {label.toLowerCase().replace(/\s+/g, "")}.in
        </div>
      </div>

      {/* content */}
      <div className="relative h-full p-3">
        {variant === 0 && (
          <div className="flex h-full flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="h-2 w-14 rounded-full bg-white/25" />
              <div className="flex gap-1.5">
                <div className="h-1.5 w-6 rounded-full bg-white/10" />
                <div className="h-1.5 w-6 rounded-full bg-white/10" />
                <div className="h-4 w-10 rounded-full bg-primary/80" />
              </div>
            </div>
            <div className="mt-1 flex flex-1 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 via-white/5 to-transparent">
              <Icon className="h-9 w-9 text-primary/70" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-6 rounded-md bg-white/5" />
              ))}
            </div>
          </div>
        )}

        {variant === 1 && (
          <div className="grid h-full grid-cols-5 gap-2">
            <div className="col-span-2 flex flex-col gap-2 rounded-lg bg-white/5 p-2">
              <Icon className="h-6 w-6 text-primary/80" />
              <div className="h-1.5 w-full rounded-full bg-white/20" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
              <div className="mt-auto h-5 w-14 rounded-full bg-primary/80" />
            </div>
            <div className="col-span-3 grid grid-rows-2 gap-2">
              <div className="rounded-lg bg-gradient-to-br from-primary/20 to-transparent" />
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/5" />
                <div className="rounded-lg bg-white/5" />
              </div>
            </div>
          </div>
        )}

        {variant === 2 && (
          <div className="flex h-full flex-col gap-2">
            <div className="flex h-1/2 items-center justify-center rounded-lg bg-gradient-to-t from-primary/20 via-transparent to-transparent">
              <Icon className="h-10 w-10 text-primary/60" />
            </div>
            <div className="h-2 w-2/3 rounded-full bg-white/25" />
            <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
            <div className="mt-auto flex gap-1.5">
              <div className="h-5 flex-1 rounded-md bg-white/5" />
              <div className="h-5 w-12 rounded-md bg-primary/80" />
            </div>
          </div>
        )}

        {variant === 3 && (
          <div className="flex h-full gap-2">
            <div className="flex w-2/5 flex-col justify-center gap-2 rounded-lg bg-white/5 p-2.5">
              <Icon className="h-7 w-7 text-primary/80" />
              <div className="h-1.5 w-full rounded-full bg-white/20" />
              <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex-1 rounded-lg bg-gradient-to-br from-primary/15 to-white/[0.03]" />
              <div className="flex gap-2">
                <div className="h-6 flex-1 rounded-md bg-white/5" />
                <div className="h-6 flex-1 rounded-md bg-white/5" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <div className="absolute bottom-3 left-3 flex items-center gap-2">
        <Icon className="h-4 w-4 text-primary" />
        <span className="font-display text-xs font-semibold text-white/85">
          {label}
        </span>
      </div>
    </div>
  );
}
