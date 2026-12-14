/** English copy of the main bar, in the same order as PRIMARY_LINES. */
export const PRIMARY_LINES_EN = [
  { href: "/en/pneumatic-cylinders", label: "Pneumatic and hydraulic cylinder fabrication and repair" },
  { href: "/en/pneumatics", label: "Pneumatics" },
  { href: "/en/sensors", label: "Sensors" },
  { href: "/en/electrical-control", label: "Electrical control" },
  { href: "/en/electric-heating-elements", label: "Electric heating elements" },
] as const;

/** Same pages as SECONDARY_NAV, outside the main bar. Instrumentation stays here. */
export const SECONDARY_NAV_EN = [
  { href: "/en/instrumentation", label: "Instrumentation" },
  { href: "/en/hydraulic-cylinders", label: "Hydraulic cylinders" },
  { href: "/en/industrial-machine-shop", label: "Industrial machine shop" },
  { href: "/en/services", label: "Repair and rebuild" },
  { href: "/en/pneumatic-valves", label: "Pneumatic valves" },
  { href: "/en/seals-and-components", label: "Seals and components" },
  { href: "/en/about", label: "About" },
  { href: "/en/contact", label: "Contact" },
] as const;
