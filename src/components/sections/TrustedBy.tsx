import { Marquee } from "@/components/ui/Marquee";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealText } from "@/components/ui/RevealText";

const BRANDS = [
  "Sharma Constructions",
  "Green Leaf Hospital",
  "Bharat Law Associates",
  "Golden Spice Restaurant",
  "Vista Real Estate",
  "Nova Manufacturing",
  "Sunrise Public School",
  "Ashoka Grand Hotel",
];

const STATS = [
  { value: 500, suffix: "+", label: "Websites Delivered" },
  { value: 8, suffix: "", label: "Industries Served" },
  { value: 4, suffix: " days", label: "Avg. Delivery" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

export function TrustedBy() {
  return (
    <section className="relative border-y border-white/5 bg-ink py-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <RevealText className="mb-10 text-center font-mono text-xs uppercase tracking-[0.3em] text-white/35">
          Trusted by growing businesses across India
        </RevealText>
      </div>

      <Marquee className="py-2">
        {BRANDS.map((brand) => (
          <span
            key={brand}
            className="font-display shrink-0 whitespace-nowrap text-xl font-semibold text-white/25 transition-colors hover:text-white/50 sm:text-2xl"
          >
            {brand}
          </span>
        ))}
      </Marquee>

      <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-8 px-6 sm:px-8 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <div className="font-display text-3xl font-bold text-white sm:text-4xl">
              <AnimatedCounter to={stat.value} suffix={stat.suffix} />
            </div>
            <div className="mt-2 text-xs uppercase tracking-wide text-white/40">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
