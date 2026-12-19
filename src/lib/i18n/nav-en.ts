/** English copy of the main bar, in the same order as PRIMARY_LINES. */
export const PRIMARY_LINES_EN = [
  { href: "/en/pneumatic-cylinders", label: "Pneumatic and hydraulic cylinder fabrication and repair" },
  { href: "/en/pneumatics", label: "Pneumatics" },
  { href: "/en/sensors", label: "Sensors" },
  { href: "/en/instrumentation", label: "Instrumentation" },
  { href: "/en/electrical-control", label: "Electrical control" },
  { href: "/en/electric-heating-elements", label: "Electric heating elements" },
  { href: "/en/industrial-machine-shop", label: "Parts machining" },
] as const;

/** Same pages as SECONDARY_NAV, outside the main bar. */
export const SECONDARY_NAV_EN = [
  { href: "/en/hydraulic-cylinders", label: "Hydraulic cylinders" },
  { href: "/en/services", label: "Repair and rebuild" },
  { href: "/en/about", label: "About" },
  { href: "/en/contact", label: "Contact" },
] as const;

/** Same order as LINE_PAGE_LINKS: main bar, then hydraulic cylinders. */
export const LINE_PAGE_LINKS_EN = [
  ...PRIMARY_LINES_EN,
  { href: "/en/hydraulic-cylinders", label: "Hydraulic cylinders" },
] as const;
