import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { CursorGlow } from "@/components/providers/CursorGlow";
import { Preloader } from "@/components/providers/Preloader";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = "https://sitesnap.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SiteSnap — Premium Websites for Indian Businesses, from ₹5,000",
    template: "%s | SiteSnap",
  },
  description:
    "SiteSnap builds beautiful, fast and SEO-ready websites for Indian businesses — delivered in just a few days, starting at ₹5,000.",
  keywords: [
    "website design India",
    "business website",
    "affordable website design",
    "SEO ready website",
    "SiteSnap",
  ],
  authors: [{ name: "SiteSnap" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "SiteSnap",
    title: "SiteSnap — Premium Websites for Indian Businesses, from ₹5,000",
    description:
      "Beautiful, fast and SEO-ready websites for Indian businesses, delivered in days.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SiteSnap — Premium Websites for Indian Businesses",
    description:
      "Beautiful, fast and SEO-ready websites for Indian businesses, delivered in days.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-ink text-white">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10001] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Preloader />
        <CursorGlow />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
