import { describe, it, expect } from 'vitest';
import { voltageDrop } from '../voltage-drop';

describe('voltageDrop (IEC 60092-352)', () => {
  it('computes a known three-phase resistive-dominated drop', () => {
    // 100 A, 50 m, 35 mm² Cu, 400 V, pf 0.85, 20 °C, no reactance.
    // R(one-way) = 0.017241 * 50 / 35 = 0.024630 Ω
    // ΔU = √3 * 100 * 0.024630 * 0.85 = 3.626 V
    const r = voltageDrop({
      current_A: 100,
      length_m: 50,
      csa_mm2: 35,
      material: 'Cu',
      voltage_V: 400,
      power_factor: 0.85,
      reactance_ohm_per_m: 0,
    });
    expect(r.resistance_ohm).toBeCloseTo(0.024630, 5);
    expect(r.vdrop_V).toBeCloseTo(3.626, 2);
    expect(r.vdrop_pct).toBeCloseTo(0.9066, 3);
    expect(r.pass).toBe(true);
    expect(r.standard_ref).toBe('IEC 60092-352');
  });

  it('adds the reactive component for a three-phase run', () => {
    // Same run, with X = 0.00008 Ω/m over 50 m = 0.004 Ω, sinφ for pf 0.85 = 0.5268
    // reactive ΔU = √3 * 100 * 0.004 * 0.5268 = 0.365 V
    const r = voltageDrop({
      current_A: 100,
      length_m: 50,
      csa_mm2: 35,
      material: 'Cu',
      voltage_V: 400,
      power_factor: 0.85,
      reactance_ohm_per_m: 0.00008,
    });
    expect(r.reactance_ohm).toBeCloseTo(0.004, 6);
    expect(r.reactive_V).toBeCloseTo(0.365, 2);
    expect(r.vdrop_V).toBeCloseTo(3.991, 2);
  });

  it('uses 2× factor for single-phase circuits', () => {
    const three = voltageDrop({
      current_A: 50,
      length_m: 30,
      csa_mm2: 10,
      material: 'Cu',
      voltage_V: 230,
      power_factor: 1,
      reactance_ohm_per_m: 0,
      phases: 3,
    });
    const single = voltageDrop({
      current_A: 50,
      length_m: 30,
      csa_mm2: 10,
      material: 'Cu',
      voltage_V: 230,
      power_factor: 1,
      reactance_ohm_per_m: 0,
      phases: 1,
    });
    // single-phase factor 2 vs three-phase √3
    expect(single.vdrop_V / three.vdrop_V).toBeCloseTo(2 / Math.sqrt(3), 6);
  });

  it('flags a fail and recommends a larger CSA', () => {
    // Long, undersized run that exceeds 6 %.
    const r = voltageDrop({
      current_A: 80,
      length_m: 120,
      csa_mm2: 6,
      material: 'Cu',
      voltage_V: 230,
      power_factor: 0.9,
      reactance_ohm_per_m: 0,
    });
    expect(r.pass).toBe(false);
    expect(r.vdrop_pct).toBeGreaterThan(6);
    expect(r.recommended_min_csa_mm2).not.toBeNull();
    // Recommended size must actually satisfy the limit.
    const fixed = voltageDrop({
      current_A: 80,
      length_m: 120,
      csa_mm2: r.recommended_min_csa_mm2!,
      material: 'Cu',
      voltage_V: 230,
      power_factor: 0.9,
      reactance_ohm_per_m: 0,
    });
    expect(fixed.pass).toBe(true);
  });

  it('aluminium has higher resistance than copper for the same CSA', () => {
    const common = {
      current_A: 100,
      length_m: 50,
      csa_mm2: 35,
      voltage_V: 400,
      power_factor: 0.85,
      reactance_ohm_per_m: 0,
    } as const;
    const cu = voltageDrop({ ...common, material: 'Cu' });
    const al = voltageDrop({ ...common, material: 'Al' });
    expect(al.vdrop_V).toBeGreaterThan(cu.vdrop_V);
  });

  it('applies temperature correction to conductor resistance', () => {
    const cold = voltageDrop({
      current_A: 100,
      length_m: 50,
      csa_mm2: 35,
      material: 'Cu',
      voltage_V: 400,
      power_factor: 1,
      reactance_ohm_per_m: 0,
      conductor_temp_C: 20,
    });
    const hot = voltageDrop({
      current_A: 100,
      length_m: 50,
      csa_mm2: 35,
      material: 'Cu',
      voltage_V: 400,
      power_factor: 1,
      reactance_ohm_per_m: 0,
      conductor_temp_C: 90,
    });
    // 90 °C vs 20 °C: factor 1 + 0.00393*70 = 1.2751
    expect(hot.resistance_ohm / cold.resistance_ohm).toBeCloseTo(1.2751, 3);
  });
});
