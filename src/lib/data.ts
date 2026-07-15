import {
  IconBolt,
  IconConstruction,
  IconDevices,
  IconFactory,
  IconForm,
  IconGauge,
  IconGoogle,
  IconHotel,
  IconLaw,
  IconMedical,
  IconRealEstate,
  IconSchool,
  IconSearch,
  IconShield,
  IconSmartphone,
  IconSparkle,
  IconUtensils,
  IconWhatsapp,
} from "@/components/ui/icons";

export const INDUSTRIES = [
  { name: "Restaurant", icon: IconUtensils, blurb: "Menus, online ordering & table booking" },
  { name: "Hotel", icon: IconHotel, blurb: "Room showcases & direct booking engines" },
  { name: "School", icon: IconSchool, blurb: "Admissions, faculty & campus updates" },
  { name: "Construction", icon: IconConstruction, blurb: "Project galleries & service estimates" },
  { name: "Medical", icon: IconMedical, blurb: "Appointments, doctors & patient trust" },
  { name: "Manufacturing", icon: IconFactory, blurb: "Catalogs, specs & B2B lead capture" },
  { name: "Law Firm", icon: IconLaw, blurb: "Practice areas & consultation requests" },
  { name: "Real Estate", icon: IconRealEstate, blurb: "Listings, virtual tours & enquiries" },
] as const;

export const FEATURES = [
  { name: "Fast Delivery", icon: IconBolt, blurb: "Live in as little as 4 days, not months." },
  { name: "Responsive", icon: IconDevices, blurb: "Flawless on every screen, every time." },
  { name: "SEO Optimized", icon: IconSearch, blurb: "Built to rank from the day you launch." },
  { name: "Google Ready", icon: IconGoogle, blurb: "Indexed, verified, and search-console ready." },
  { name: "Secure", icon: IconShield, blurb: "SSL, hardened hosting, zero compromise." },
  { name: "WhatsApp Integration", icon: IconWhatsapp, blurb: "Turn visitors into chats instantly." },
  { name: "Contact Forms", icon: IconForm, blurb: "Capture every lead automatically." },
  { name: "Premium Design", icon: IconSparkle, blurb: "Crafted, not templated. Every pixel intentional." },
  { name: "Mobile Friendly", icon: IconSmartphone, blurb: "Thumb-first layouts that convert." },
  { name: "Performance Optimized", icon: IconGauge, blurb: "90+ Lighthouse scores, guaranteed." },
] as const;

export const PLANS = [
  {
    name: "Starter",
    price: 5000,
    tagline: "For new businesses going online",
    features: [
      "1-page premium website",
      "Mobile responsive design",
      "WhatsApp button integration",
      "Contact form",
      "Basic SEO setup",
      "3-day delivery",
    ],
    highlighted: false,
  },
  {
    name: "Business",
    price: 12000,
    tagline: "The most popular choice",
    features: [
      "Up to 5-page website",
      "Custom premium design",
      "SEO + Google Business setup",
      "WhatsApp + contact forms",
      "Performance optimization",
      "5-day delivery",
      "1 month free support",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: 25000,
    tagline: "For established brands",
    features: [
      "Up to 12-page website",
      "Advanced animations & 3D",
      "Full SEO + analytics setup",
      "CMS for self-editing",
      "Priority support",
      "7-day delivery",
      "3 months free support",
    ],
    highlighted: false,
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Ravi Sharma",
    role: "Sharma Constructions",
    quote:
      "SiteSnap delivered a site that looks like it cost 10x more. Leads through our contact form doubled in the first month.",
  },
  {
    name: "Dr. Anjali Mehta",
    role: "Green Leaf Hospital",
    quote:
      "Patients now book appointments online before they even call. The WhatsApp integration alone paid for itself.",
  },
  {
    name: "Karan Bhatia",
    role: "Vista Real Estate",
    quote:
      "Every listing looks premium. Buyers comment on the site before they even ask about the property.",
  },
  {
    name: "Meera Iyer",
    role: "Golden Spice Restaurant",
    quote:
      "Delivered in four days, exactly as promised. Our online orders picked up within the first week.",
  },
] as const;

export const FAQS = [
  {
    q: "How fast can my website actually go live?",
    a: "Most single-page sites launch in 3–4 days from content handoff. Multi-page and CMS builds take 5–7 days depending on scope.",
  },
  {
    q: "Do I need to provide the content myself?",
    a: "No — send us whatever you have (even just a logo and phone number) and our team will write, structure, and design around it.",
  },
  {
    q: "Will my website work well on mobile?",
    a: "Every SiteSnap website is designed mobile-first and tested across devices before delivery — no exceptions.",
  },
  {
    q: "Is SEO really included at ₹5,000?",
    a: "Yes. Every plan ships with on-page SEO fundamentals: meta tags, sitemap, schema markup, and Google Search Console setup.",
  },
  {
    q: "Can I make edits after the site is live?",
    a: "Business and Premium plans include a lightweight CMS so you can update text and images yourself, plus free support windows.",
  },
  {
    q: "Do you support ongoing maintenance?",
    a: "Yes — optional monthly care plans cover hosting, backups, security updates, and small content changes.",
  },
] as const;
