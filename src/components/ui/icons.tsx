import { cn } from "@/lib/utils";

type IconProps = { className?: string };
const base = (className?: string) => cn("h-6 w-6", className);

const wrap = (paths: React.ReactNode) =>
  function Icon({ className }: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={base(className)}
      >
        {paths}
      </svg>
    );
  };

export const IconBolt = wrap(<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />);

export const IconDevices = wrap(
  <>
    <rect x="3" y="4" width="13" height="9" rx="1.2" />
    <path d="M7 20h5" />
    <path d="M9.5 13v4" />
    <rect x="17" y="9" width="5" height="8" rx="1" />
  </>
);

export const IconSearch = wrap(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.35-4.35" />
  </>
);

export const IconGoogle = wrap(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4l3 2" />
  </>
);

export const IconShield = wrap(
  <path d="M12 3 4.5 6v6c0 4.5 3.2 7.7 7.5 9 4.3-1.3 7.5-4.5 7.5-9V6L12 3Z" />
);

export const IconWhatsapp = wrap(
  <>
    <path d="M6 19 4.5 21 4 15.5A8.5 8.5 0 1 1 8 19.5L6 19Z" />
    <path d="M9 10.5c0 3 2.5 5.5 5.5 5.5" strokeWidth={1.5} />
  </>
);

export const IconForm = wrap(
  <>
    <rect x="4" y="4" width="16" height="16" rx="1.5" />
    <path d="M7.5 9h9M7.5 13h9M7.5 17h5" />
  </>
);

export const IconSparkle = wrap(
  <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M18 6l-3 3M6 18l3-3M18 18l-3-3" />
);

export const IconSmartphone = wrap(
  <>
    <rect x="7" y="2.5" width="10" height="19" rx="2" />
    <path d="M11 18.5h2" />
  </>
);

export const IconGauge = wrap(
  <>
    <path d="M4 15a8 8 0 1 1 16 0" />
    <path d="M12 15 16 9" />
    <path d="M12 15h.01" />
  </>
);

export const IconUtensils = wrap(
  <>
    <path d="M7 2v8M5 2v5a2 2 0 0 0 4 0V2M9 2v20M9 10v0" />
    <path d="M17 2c-1.7 0-3 2-3 5s1.3 5 3 5v10" />
  </>
);

export const IconHotel = wrap(
  <>
    <path d="M3 21V9l9-6 9 6v12" />
    <path d="M9 21v-6h6v6M3 12h18" />
  </>
);

export const IconSchool = wrap(
  <>
    <path d="M2 9 12 4l10 5-10 5-10-5Z" />
    <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v7" />
  </>
);

export const IconConstruction = wrap(
  <>
    <path d="M3 21 12 4l9 17H3Z" />
    <path d="M8 21l4-8 4 8" />
  </>
);

export const IconMedical = wrap(
  <>
    <path d="M12 3v7M12 21v-7M3 12h7M21 12h-7" />
    <rect x="9" y="9" width="6" height="6" rx="1" />
  </>
);

export const IconFactory = wrap(
  <>
    <path d="M3 21V11l5 3v-3l5 3v-3l5 3v7H3Z" />
    <path d="M7 21v-4M11 21v-4M15 21v-4" />
  </>
);

export const IconLaw = wrap(
  <>
    <path d="M12 3v18M5 8l-3 6a3 3 0 0 0 6 0l-3-6ZM19 8l-3 6a3 3 0 0 0 6 0l-3-6Z" />
    <path d="M5 8h14M8 21h8" />
  </>
);

export const IconRealEstate = wrap(
  <>
    <path d="M3 11 12 4l9 7" />
    <path d="M5 10v10h14V10" />
    <path d="M10 20v-6h4v6" />
  </>
);

export const IconCheck = wrap(<path d="m5 13 4 4L19 7" />);
export const IconArrow = wrap(<path d="M5 12h14M13 6l6 6-6 6" />);
export const IconPlus = wrap(<path d="M12 5v14M5 12h14" />);
export const IconStar = wrap(
  <path d="m12 3 2.9 6.1 6.6.9-4.8 4.6 1.2 6.5L12 17.9 6.1 21l1.2-6.5-4.8-4.6 6.6-.9L12 3Z" />
);
