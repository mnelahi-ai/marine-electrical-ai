/**
 * calc-engine/voltage-drop.ts
 *
 * Cable voltage-drop calculation.
 *
 * Standards:
 *   - IEC 60092-352  (Electrical installations in ships — choice and
 *                     installation of cables; voltage-drop limits)
 *   - ABYC E-11      (AC & DC electrical systems on boats — 3 % / 10 % limits)
 *
 * The engine never relies on AI for arithmetic — every value below is a
 * deterministic function of the inputs and the cited standard.
 */

import {
  RESISTIVITY_20C,
  TEMP_COEFF,
  STANDARD_CSA_MM2,
  DEFAULT_CABLE_REACTANCE_OHM_PER_M,
  SQRT3,
  type ConductorMaterial,
} from './constants';

export interface VoltageDropInput {
  /** Load current in amperes. */
  current_A: number;
  /** One-way cable run length in metres. */
  length_m: number;
  /** Conductor cross-sectional area in mm². */
  csa_mm2: number;
  /** Conductor material. */
  material: ConductorMaterial;
  /** Nominal system voltage in volts (line-to-line for 3-phase). */
  voltage_V: number;
  /** Load power factor (0–1). */
  power_factor: number;
  /** Phase configuration. Defaults to three-phase. */
  phases?: 1 | 3;
  /**
   * Allowable voltage-drop limit as a percentage. Defaults to 6 %
   * (general marine circuits per IEC 60092 / class practice).
   */
  limit_pct?: number;
  /**
   * Conductor operating temperature in °C for resistance correction.
   * Defaults to 20 °C (resistivity reference temperature).
   */
  conductor_temp_C?: number;
  /** Series reactance per metre (Ω/m). Defaults to a representative LV value. */
  reactance_ohm_per_m?: number;
}

export interface VoltageDropResult {
  vdrop_V: number;
  vdrop_pct: number;
  pass: boolean;
  limit_pct: number;
  /** Resistive component of the drop (V). */
  resistive_V: number;
  /** Reactive component of the drop (V). */
  reactive_V: number;
  /** Smallest standard CSA (mm²) that satisfies the limit, or null if none in range. */
  recommended_min_csa_mm2: number | null;
  /** Conductor resistance used (Ω, one-way, temperature-corrected). */
  resistance_ohm: number;
  /** Conductor reactance used (Ω, one-way). */
  reactance_ohm: number;
  standard_ref: string;
}

/**
 * Temperature-corrected conductor resistance for a one-way run.
 * R = ρ20 · [1 + α(θ − 20)] · L / A
 */
function conductorResistance(
  material: ConductorMaterial,
  csa_mm2: number,
  length_m: number,
  conductor_temp_C: number,
): number {
  const rho = RESISTIVITY_20C[material];
  const alpha = TEMP_COEFF[material];
  const tempFactor = 1 + alpha * (conductor_temp_C - 20);
  return (rho * tempFactor * length_m) / csa_mm2;
}

/**
 * Compute voltage drop for a single CSA.
 *
 * Three-phase:  ΔU = √3 · I · (R·cosφ + X·sinφ)
 * Single-phase: ΔU = 2  · I · (R·cosφ + X·sinφ)
 * where R and X are the one-way conductor resistance and reactance.
 */
export function voltageDrop(input: VoltageDropInput): VoltageDropResult {
  const {
    current_A,
    length_m,
    csa_mm2,
    material,
    voltage_V,
    power_factor,
    phases = 3,
    limit_pct = 6,
    conductor_temp_C = 20,
    reactance_ohm_per_m = DEFAULT_CABLE_REACTANCE_OHM_PER_M,
  } = input;

  const cosPhi = power_factor;
  const sinPhi = Math.sqrt(Math.max(0, 1 - power_factor * power_factor));
  const lineFactor = phases === 3 ? SQRT3 : 2;

  const computeDrop = (csa: number) => {
    const R = conductorResistance(material, csa, length_m, conductor_temp_C);
    const X = reactance_ohm_per_m * length_m;
    const resistive_V = lineFactor * current_A * R * cosPhi;
    const reactive_V = lineFactor * current_A * X * sinPhi;
    const vdrop_V = resistive_V + reactive_V;
    return { R, X, resistive_V, reactive_V, vdrop_V };
  };

  const { R, X, resistive_V, reactive_V, vdrop_V } = computeDrop(csa_mm2);
  const vdrop_pct = (vdrop_V / voltage_V) * 100;
  const pass = vdrop_pct <= limit_pct;

  // Recommend the smallest standard CSA that meets the limit.
  let recommended_min_csa_mm2: number | null = null;
  for (const csa of STANDARD_CSA_MM2) {
    const pct = (computeDrop(csa).vdrop_V / voltage_V) * 100;
    if (pct <= limit_pct) {
      recommended_min_csa_mm2 = csa;
      break;
    }
  }

  return {
    vdrop_V,
    vdrop_pct,
    pass,
    limit_pct,
    resistive_V,
    reactive_V,
    recommended_min_csa_mm2,
    resistance_ohm: R,
    reactance_ohm: X,
    standard_ref: 'IEC 60092-352',
  };
}
