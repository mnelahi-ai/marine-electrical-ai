/**
 * calc-engine/constants.ts
 *
 * Shared physical constants and standard data tables for the marine
 * electrical calculation engine. Pure data — no runtime dependencies.
 */

/** Conductor resistivity at 20 °C, in Ω·mm²/m. */
export const RESISTIVITY_20C = {
  /** Annealed copper — IEC 60228 reference (≈ 1.724e-8 Ω·m). */
  Cu: 0.017241,
  /** Aluminium — IEC 60228 reference (≈ 2.826e-8 Ω·m). */
  Al: 0.028264,
} as const;

/** Temperature coefficient of resistance per °C at 20 °C. */
export const TEMP_COEFF = {
  Cu: 0.00393,
  Al: 0.00403,
} as const;

export type ConductorMaterial = keyof typeof RESISTIVITY_20C;

/**
 * Preferred conductor cross-sectional areas (mm²) — IEC 60228 standard series.
 * Used when recommending a minimum CSA.
 */
export const STANDARD_CSA_MM2 = [
  1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400,
  500, 630,
] as const;

/**
 * Typical per-unit-length series reactance for LV marine cables (Ω/m).
 * IEC 60092-352 gives ~0.08 mΩ/m as a representative value for LV multicore
 * cables; used as a default when the caller does not supply a measured value.
 */
export const DEFAULT_CABLE_REACTANCE_OHM_PER_M = 0.00008;

/** √3, precomputed. */
export const SQRT3 = Math.sqrt(3);
