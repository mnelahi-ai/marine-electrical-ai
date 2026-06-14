/** Registry of the engineering calculators (Module 1). */

export interface CalculatorDef {
  slug: string;
  number: string;
  title: string;
  description: string;
  standards: string[];
  /** Whether the screen is built and wired to the calc-engine. */
  available: boolean;
}

export const CALCULATORS: CalculatorDef[] = [
  {
    slug: 'voltage-drop',
    number: '1.2',
    title: 'Voltage Drop',
    description:
      'Voltage drop (V and %) with resistive/reactive breakdown, pass/fail, and recommended minimum CSA.',
    standards: ['IEC 60092-352', 'ABYC E-11'],
    available: true,
  },
  {
    slug: 'short-circuit',
    number: '1.1',
    title: 'Short-Circuit',
    description:
      'Prospective Isc and asymmetrical peak at a transformer-fed fault, with breaking-capacity verification.',
    standards: ['IEC 60909', 'IEC 60092-302'],
    available: true,
  },
  {
    slug: 'load-analysis',
    number: '1.3',
    title: 'Load Analysis Builder',
    description:
      'Per-board connected/running load across Sea/Port/Emergency modes with generator-sizing recommendation.',
    standards: ['IEC 60092-301', 'LR Pt 6'],
    available: false,
  },
  {
    slug: 'motor-flc',
    number: '1.4',
    title: 'Motor & Transformer FLC',
    description:
      'Full-load current, starting current, cable and protection recommendations for motors and transformers.',
    standards: ['IEC 60034', 'IEC 60076'],
    available: false,
  },
  {
    slug: 'earth-fault',
    number: '1.5',
    title: 'Earth Fault & Coordination',
    description:
      'Earth-fault current, relay reach, and discrimination margin between upstream and downstream protection.',
    standards: ['IEC 60364', 'NORSOK E-001'],
    available: false,
  },
  {
    slug: 'adiabatic',
    number: '1.6',
    title: 'Adiabatic Earth Cable Sizing',
    description: 'Minimum earth-conductor CSA from the adiabatic equation S = I·√t / k.',
    standards: ['IEC 60364-5-54'],
    available: false,
  },
  {
    slug: 'fuel-consumption',
    number: '1.7',
    title: 'Fuel Consumption',
    description:
      'Generator fuel use (L/hr, L/day) and CO₂ estimate, with a hybrid BESS-contribution mode.',
    standards: ['MARPOL Annex VI', 'CII'],
    available: false,
  },
  {
    slug: 'panel-heat',
    number: '1.8',
    title: 'Panel Heat Loss & Ventilation',
    description: 'Temperature rise and required ventilation flow for installed switchgear heat load.',
    standards: ['IEC 60890', 'IEC 60079-7'],
    available: false,
  },
  {
    slug: 'ampacity',
    number: '1.9',
    title: 'Cable Ampacity & Derating',
    description:
      'Derated ampacity for installation method, ambient temperature, and grouping, marine or industrial mode.',
    standards: ['IEC 60092-352', 'IEC 60364-5-52'],
    available: false,
  },
  {
    slug: 'bess',
    number: '1.10',
    title: 'BESS / Hybrid Power Sizing',
    description:
      'Battery capacity, inverter size, fuel and CO₂ reduction, and payback for hybrid power systems.',
    standards: ['IEC 62619', 'IACS UR E10'],
    available: false,
  },
  {
    slug: 'arc-flash',
    number: '1.11',
    title: 'Arc Flash (Simplified)',
    description:
      'Incident energy, arc-flash boundary, and PPE category from a simplified IEEE 1584 assessment.',
    standards: ['IEEE 1584-2018', 'NFPA 70E'],
    available: false,
  },
];
