import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src="/logo.png"
        alt="SiteSnap"
        width={273}
        height={65}
        priority
        className="h-9 w-auto"
      />
    </span>
  );
}
