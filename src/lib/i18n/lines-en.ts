import {
  DATOS_PARA_COTIZAR,
  GRUPOS_SUMINISTRO,
  SOLUCIONES,
  type Solucion,
  type Subcategoria,
} from "@/lib/soluciones";
import { toEnglish } from "@/lib/i18n/paths";

/** Supply-only scope. Same limit already published in Spanish. No panel-building offer. */
export const SOLO_SUMINISTRO_EN =
  "supply only. No installation, programming, maintenance, panel building or commissioning.";

const GROUPS: Record<string, { title: string; desc: string }> = {
  neumatica: {
    title: "Pneumatics",
    desc: "Valves, fittings, FRL units, hose, accessories and cylinder spare parts.",
  },
  control: {
    title: "Industrial control",
    desc: "Contactors, relays, protection, pilot devices and signaling.",
  },
  automatizacion: {
    title: "Automation",
    desc: "Sensors for parts, position and presence, with their modules and accessories.",
  },
  instrumentacion: {
    title: "Instrumentation",
    desc: "Pressure and temperature measurement for processes.",
  },
  resistencias: {
    title: "Heating elements and thermocouples",
    desc: "Cartridge heaters, thermocouples, RTDs and resistance wire.",
  },
};

type SubText = { title: string; desc: string; imageAlt?: string; ejemplos?: string[] };

type LineText = {
  name: string;
  title: string;
  short: string;
  description: string;
  metaDescription: string;
  ctaTitle: string;
  imageAlt: string;
  ejemplos: string[];
  aplicaciones: string[];
  subs: Record<string, SubText>;
};

const LINES: Record<string, LineText> = {
  neumatica: {
    name: "Pneumatics",
    title: "Industrial pneumatics",
    short: "Valves, FRL units, fittings and hose.",
    description: "Compressed-air components. Part number or photo.",
    metaDescription:
      "Solenoid valves, pneumatic valves, FRL units, fittings and hose in Santo Domingo. Quote with a part number or a label photo on WhatsApp or by email.",
    ctaTitle: "Quote pneumatics",
    imageAlt: "Pneumatic cylinders, hose and valve, no brand names",
    ejemplos: ["Pneumatic cylinders", "Valves", "Connectors", "Fittings", "FRL units", "Seal kits"],
    aplicaciones: [
      "Machine and production-line automation",
      "Spare parts for pneumatic equipment in the plant",
      "Replacement of discontinued cylinders and components",
      "Compressed-air systems",
    ],
    subs: {
      cilindros: {
        title: "Pneumatic cylinders",
        desc: "Double-acting and single-acting, compact and ISO, in metric and inch sizes. Custom-made as well.",
        imageAlt: "Steel pneumatic cylinders, no brand names",
      },
      valvulas: {
        title: "Pneumatic valves",
        desc: "Directional valves and solenoids to control the air path.",
        imageAlt: "Pneumatic solenoid valve, no brand names",
        ejemplos: ["2/2", "3/2", "5/2", "5/3", "Quick exhaust", "Check"],
      },
      conexiones: {
        title: "Fittings",
        desc: "Connectors, elbows, tees, flow controls and other push-in fittings.",
        imageAlt: "Pneumatic fittings: straight connectors, elbows and unions",
        ejemplos: ["Connectors", "Straight connector", "Elbow", "Tee union", "Y union", "Bulkhead", "Flow control", "Silencer", "Plug"],
      },
      "conexiones-rapidas": {
        title: "Quick couplings",
        desc: "Quick coupling for hose and tools. Part number or photo.",
        imageAlt: "Pneumatic quick couplings, no brand names",
      },
      frl: {
        title: "FRL units and regulators",
        desc: "Filters, regulators and lubricators to prepare compressed air.",
        imageAlt: "Pneumatic FRL unit, no brand names",
        ejemplos: ["FRL unit", "FR unit", "Regulator", "Filter", "Lubricator"],
      },
      mangueras: {
        title: "Pneumatic hose",
        desc: "Polyurethane, nylon and PVC hose for pneumatic systems.",
        imageAlt: "Blue pneumatic hose, no brand names",
      },
      "controles-neumaticos": {
        title: "Pneumatic controls",
        desc: "Regulators, manual valves, silencers and flow controls.",
        imageAlt: "Regulator, manual valve, silencer and flow control, no brand names",
      },
      accesorios: {
        title: "Pneumatic accessories",
        desc: "Supporting components for cylinders and pneumatic systems.",
        imageAlt: "Accessories for cylinders and pneumatic systems",
        ejemplos: ["Actuators", "Shock absorbers", "Vacuum generators", "Mounts and brackets", "Coils", "Manifolds", "Cylinder sensors"],
      },
      "sellos-y-vastagos": {
        title: "Seal kits and chrome rods",
        desc: "Spare parts to maintain and rebuild pneumatic cylinders.",
        imageAlt: "Seal kit for a pneumatic cylinder",
      },
      "servicio-cilindros": {
        title: "Cylinder repair",
        desc: "Repair and rebuild of pneumatic cylinders.",
        imageAlt: "Worn pneumatic cylinder received at the Dynatech shop",
      },
    },
  },
  "control-electrico": {
    name: "Electrical control",
    title: "Industrial electrical control",
    short: "Contactors, relays and protection.",
    description: "Panel components. Reference or photo.",
    metaDescription:
      "Industrial controls in Santo Domingo: contactor with thermal overload, breakers and push buttons. Quote with a part number or a label photo on WhatsApp or by email.",
    ctaTitle: "Quote electrical control",
    imageAlt: "Contactors, breaker and push buttons, no brand names",
    ejemplos: ["Contactors", "Relays", "Breakers", "Fuses", "Push buttons"],
    aplicaciones: [
      "Motor starting and protection",
      "Machine control panels",
      "Electrical spare parts for the plant",
      "Process signaling and pilot devices",
    ],
    subs: {
      "contactores-y-reles": {
        title: "Contactors and relays",
        desc: "Contactors for motor starting and control, control relays and thermal relays.",
        imageAlt: "Three-phase contactor for motor control",
        ejemplos: ["Contactors", "Control relays", "Thermal units"],
      },
      proteccion: {
        title: "Breakers and protection",
        desc: "Thermal-magnetic breakers, manual motor starters and circuit protection.",
        imageAlt: "Manual motor starters",
        ejemplos: ["Breakers", "Manual starters"],
      },
      fusibles: {
        title: "Fuses and fuse holders",
        desc: "Industrial fuses, NH fuses and fuse bases.",
        imageAlt: "Industrial NH fuses",
        ejemplos: ["Industrial fuses", "NH fuses", "Fuse bases"],
      },
      "mando-y-senalizacion": {
        title: "Push buttons, selectors and pilot lights",
        desc: "Pilot devices and signaling for control panels.",
        imageAlt: "Push buttons, selectors and emergency stop for a panel",
      },
      temporizadores: {
        title: "Timers, counters and controllers",
        desc: "Timers, counters and temperature controllers for panels.",
        imageAlt: "Analog timer for a control panel",
      },
      interruptores: {
        title: "Limit switches",
        desc: "Position switches to detect machine travel.",
        imageAlt: "Limit switch with a roller lever mounted on a frame",
        ejemplos: ["Limit switch", "Micro switch"],
      },
      conectores: {
        title: "Industrial connectors",
        desc: "Plugs and connectors for equipment in the plant.",
        imageAlt: "Industrial plugs and connector bases",
      },
    },
  },
  sensores: {
    name: "Sensors",
    title: "Industrial sensors",
    short: "Inductive, photoelectric and pressure.",
    description: "Part and position detection. Supply only.",
    metaDescription:
      "Industrial inductive, capacitive and photoelectric sensors, limit switches and proximity sensors in Santo Domingo. Quote with a part number or a label photo on WhatsApp or by email.",
    ctaTitle: "Quote a sensor",
    imageAlt: "Industrial sensors and a connector, no brand names",
    ejemplos: ["Inductive", "Photoelectric", "Capacitive", "Photocells", "Pressure"],
    aplicaciones: [
      "Part detection on conveyors and production lines",
      "Cylinder and actuator position",
      "Counting and presence control",
      "Pressure and temperature monitoring",
    ],
    subs: {
      inductivos: {
        title: "Inductive sensors",
        desc: "M8 to M30, PNP or NPN, NO/NC, with cable or M12 connector. They detect metal objects without contact.",
        imageAlt: "Cylindrical inductive sensor with cable",
      },
      capacitivos: {
        title: "Capacitive sensors",
        desc: "They detect metal and non-metal materials, such as plastics, liquids or granules.",
        imageAlt: "Threaded-body capacitive sensor",
      },
      fotoelectricos: {
        title: "Photoelectric sensors and photocells",
        desc: "Diffuse, through-beam, retro-reflective and fiber-optic.",
        imageAlt: "Photoelectric emitter and receiver sensors",
      },
      magneticos: {
        title: "Magnetic and proximity sensors",
        desc: "They detect piston position in cylinders and actuators.",
        imageAlt: "Magnetic sensor for a cylinder slot",
      },
      presion: {
        title: "Pressure sensors",
        desc: "Switches and transmitters to monitor process pressure.",
        imageAlt: "Digital pressure switch",
      },
      temperatura: {
        title: "Temperature sensors",
        desc: "Type J and K thermocouples, and PT100 RTD probes.",
      },
      accesorios: {
        title: "Amplifiers, modules and accessories",
        desc: "Amplifiers, modules, connectors, cables and mounts for sensors.",
        imageAlt: "Cables, connectors and mounts for sensors",
      },
    },
  },
  instrumentacion: {
    name: "Instrumentation",
    title: "Industrial instrumentation",
    short: "Pressure and temperature.",
    description: "Gauges, transmitters and thermometers.",
    metaDescription:
      "Industrial instrumentation in Santo Domingo, Dominican Republic: gauges, transmitters and thermometers. Quote with a part number or a label photo on WhatsApp or by email.",
    ctaTitle: "Quote instrumentation",
    imageAlt: "Pressure gauge and temperature probe, no brand names",
    ejemplos: ["Pressure gauges", "Thermometers", "Pressure switches", "Thermowells"],
    aplicaciones: [
      "Pressure monitoring on lines and equipment",
      "Temperature control in processes",
      "Replacement instruments for the plant",
    ],
    subs: {
      presion: {
        title: "Pressure instrumentation",
        desc: "Bourdon-tube gauges, pressure switches and transmitters.",
        imageAlt: "Bourdon-tube gauge with a bottom connection",
        ejemplos: ["Pressure gauges", "Pressure switches", "Pressure transmitters"],
      },
      temperatura: {
        title: "Temperature instrumentation",
        desc: "Thermometers, pocket thermometers and thermowells.",
        imageAlt: "Bimetal thermometers and a pocket thermometer",
        ejemplos: ["Thermometers", "Thermowells", "Pocket thermometers"],
      },
      control: {
        title: "Measurement and control",
        desc: "Temperature controllers for panels.",
        imageAlt: "Digital temperature controller for a panel",
      },
    },
  },
  "resistencias-electricas": {
    name: "Electric heating elements",
    title: "Heating elements and thermocouples",
    short: "Cartridge, thermocouples and RTD.",
    description: "Heating and measurement. Built to a specification as well.",
    metaDescription:
      "Industrial heater fabrication in Santo Domingo: cartridge, band and tubular heaters. Quote on WhatsApp or by email.",
    ctaTitle: "Quote heating elements",
    imageAlt: "Cartridge heaters and a thermocouple, no brand names",
    ejemplos: ["Cartridge heaters", "Thermocouples", "RTD", "Resistance wire"],
    aplicaciones: [
      "Plastic injection machines",
      "Mold and barrel heating",
      "Process temperature measurement",
      "Replacement of damaged heaters",
    ],
    subs: {
      cartucho: {
        title: "Cartridge heaters",
        desc: "High density, for heating barrels on plastic injection machines.",
        imageAlt: "Cartridge heater with lead wires",
      },
      termocuplas: {
        title: "Thermocouples",
        desc: "Type J and K thermocouples, plain and threaded, with their connectors.",
        imageAlt: "Threaded steel thermocouple, no brand names",
        ejemplos: ["Plain thermocouple", "Threaded thermocouple", "Connectors"],
      },
      rtd: {
        title: "RTD probes",
        desc: "PT100 RTD probes for temperature on equipment and processes.",
        imageAlt: "Steel RTD probe, no brand names",
      },
      alambre: {
        title: "Resistance wire",
        desc: "Resistance wire and flat heaters.",
        imageAlt: "Spool of resistance wire, no brand names",
      },
      "a-la-medida": {
        title: "Built to specification",
        desc: "We source them or have them made. Send voltage, power, dimensions or a sample.",
      },
    },
  },
};

export const DATOS_EN: Record<string, readonly string[]> = {
  neumatica: ["Part number or a photo of the component", "Port size and thread, if you know them", "Application and known working pressure"],
  "control-electrico": ["Reference or a photo of the label", "Voltage and current shown on the component", "What the spare does in your machine or panel"],
  sensores: ["Reference and a photo of the label", "Supply, connection and output type, if you know them", "What the sensor detects and where it is installed"],
  instrumentacion: ["Variable to measure: pressure or temperature", "Range and units, if they are defined", "Photo, reference and process connection"],
  "resistencias-electricas": ["Photos, shape and dimensions", "Voltage and power shown, if you know them", "Application and quantity"],
};

function rewriteHref(href: string | undefined) {
  if (!href) return href;
  const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "";
  const path = href.split("#")[0] || "/";
  return toEnglish(path) + hash;
}

function translateSub(sub: Subcategoria, text: SubText | undefined): Subcategoria {
  if (!text) return { ...sub, href: rewriteHref(sub.href) };
  return {
    ...sub,
    title: text.title,
    desc: text.desc,
    imageAlt: text.imageAlt ?? sub.imageAlt,
    ejemplos: text.ejemplos ?? sub.ejemplos,
    href: rewriteHref(sub.href),
  };
}

export function solucionEn(slug: string): Solucion {
  const base = SOLUCIONES.find((s) => s.slug === slug);
  if (!base) throw new Error(`Unknown line: ${slug}`);
  const text = LINES[slug];
  if (!text) return base;
  return {
    ...base,
    name: text.name,
    title: text.title,
    short: text.short,
    description: text.description,
    metaDescription: text.metaDescription,
    ctaTitle: text.ctaTitle,
    imageAlt: text.imageAlt,
    ejemplos: text.ejemplos,
    aplicaciones: text.aplicaciones,
    subcategorias: base.subcategorias.map((sub) => translateSub(sub, text.subs[sub.id])),
  };
}

export function solucionesEn(): Solucion[] {
  return SOLUCIONES.map((s) => solucionEn(s.slug));
}

export function gruposEn() {
  return GRUPOS_SUMINISTRO.map((g) => ({ ...g, ...(GROUPS[g.id] ?? {}) }));
}

export function datosEn(slug: string): readonly string[] {
  return DATOS_EN[slug] ?? DATOS_PARA_COTIZAR[slug] ?? [];
}
