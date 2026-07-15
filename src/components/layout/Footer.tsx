import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { RevealText } from "@/components/ui/RevealText";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Website Gallery", href: "#gallery" },
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Industries", href: "#industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Portfolio", href: "#portfolio" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#cta" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { label: "WhatsApp Us", href: "https://wa.me/910000000000" },
      { label: "hello@sitesnap.in", href: "mailto:hello@sitesnap.in" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink px-4 pb-8 pt-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <RevealText>
              <Logo />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
                Premium, fast, SEO-ready websites for Indian businesses.
                Designed to feel expensive, priced to be accessible.
              </p>
            </RevealText>
          </div>

          {COLUMNS.map((col, i) => (
            <RevealText key={col.title} delay={0.05 * (i + 1)}>
              <h4 className="font-display text-sm font-semibold text-white">
                {col.title}
              </h4>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      data-cursor-hover
                      className="text-sm text-white/50 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </RevealText>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} SiteSnap. All rights reserved.</p>
          <p className="font-mono tracking-widest">FAST · MODERN · PROFESSIONAL</p>
        </div>
      </div>
    </footer>
  );
}
