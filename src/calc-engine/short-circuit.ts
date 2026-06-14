/**
 * calc-engine/short-circuit.ts
 *
 * Symmetrical / peak short-circuit current at a transformer-fed fault point.
 *
 * Standards:
 *   - IEC 60909      (Short-circuit currents in three-phase AC systems)
 *   - IEC 60092-302  (Electrical installations in ships — switchgear &
 *                     controlgear assemblies; breaking-capacity verification)
 *
 * Method (IEC 60909 simplified, transformer + cable in series):
 *   Z_tx    = (z% / 100) · U² / S            transformer impedance referred to U
 *   Z_total = Z_tx + Z_cable
 *   Ik''    = c · U / (√3 · Z_total)          initial symmetrical RMS current
 *   ip      = κ · √2 · Ik''                    peak (asymmetrical) current
 */

import { SQRT3 } from './constants';

export interface ShortCircuitInput {
  /** System (line-to-line) voltage in kV. */
  voltage_kV: number;
  /** Transformer rating in kVA. */
  transformer_kVA: number;
  /** Transformer short-circuit impedance as a percentage (%Z). */
  impedance_pct: number;
  /** Total downstream cable impedance to the fault point in ohms. */
  cable_impedance_ohm: number;
  /**
   * Voltage factor c (IEC 60909 Table 1). Defaults to 1.05 for the maximum
   * LV short-circuit current (cmax, 100 V < Un ≤ 1000 V).
   */
  voltage_factor?: number;
  /**
   * Peak factor κ (IEC 60909). Defaults to 1.8, the typical value for LV
   * distribution where R/X is not separately known. ip = κ·√2·Ik''.
   */
  kappa?: number;
  /** Optional switchboard rated breaking capacity in kA for a pass/fail check. */
  switchboard_rating_kA?: number;
}

export interface ShortCircuitResult {
  /** Initial symmetrical short-circuit current Ik'' in kA. */
  Isc_kA: number;
  /** Peak (asymmetrical) short-circuit current ip in kA. */
  peak_kA: number;
  /** Transformer impedance referred to the system voltage (Ω). */
  transformer_impedance_ohm: number;
  /** Total fault-loop impedance (Ω). */
  total_impedance_ohm: number;
  /** Human-readable breaking-capacity verdict. */
  breaking_capacity_check: string;
  /** True only when a rating was supplied and Isc is within it. */
  breaking_capacity_pass: boolean | null;
  standard_ref: string;
}

export function symmetricalShortCircuitCurrent(
  input: ShortCircuitInput,
): ShortCircuitResult {
  const {
    voltage_kV,
    transformer_kVA,
    impedance_pct,
    cable_impedance_ohm,
    voltage_factor = 1.05,
    kappa = 1.8,
    switchboard_rating_kA,
  } = input;

  const U_V = voltage_kV * 1000;
  const S_VA = transformer_kVA * 1000;

  // Transformer impedance referred to the system voltage.
  const Z_tx = (impedance_pct / 100) * ((U_V * U_V) / S_VA);
  const Z_total = Z_tx + cable_impedance_ohm;

  const Isc_A = (voltage_factor * U_V) / (SQRT3 * Z_total);
  const Isc_kA = Isc_A / 1000;
  const peak_kA = kappa * Math.SQRT2 * Isc_kA;

  let breaking_capacity_check: string;
  let breaking_capacity_pass: boolean | null = null;

  if (switchboard_rating_kA !== undefined) {
    breaking_capacity_pass = Isc_kA <= switchboard_rating_kA;
    breaking_capacity_check = breaking_capacity_pass
      ? `PASS — prospective Isc ${Isc_kA.toFixed(2)} kA is within the ` +
        `switchboard rating of ${switchboard_rating_kA} kA (IEC 60092-302).`
      : `FAIL — prospective Isc ${Isc_kA.toFixed(2)} kA EXCEEDS the ` +
        `switchboard rating of ${switchboard_rating_kA} kA. Increase breaking ` +
        `capacity or add upstream current limiting (IEC 60092-302).`;
  } else {
    breaking_capacity_check =
      `Prospective Isc ${Isc_kA.toFixed(2)} kA. Provide the switchboard rated ` +
      `breaking capacity to verify against IEC 60092-302.`;
  }

  return {
    Isc_kA,
    peak_kA,
    transformer_impedance_ohm: Z_tx,
    total_impedance_ohm: Z_total,
    breaking_capacity_check,
    breaking_capacity_pass,
    standard_ref: 'IEC 60909 / IEC 60092-302',
  };
}
