import { describe, it, expect } from 'vitest';
import { symmetricalShortCircuitCurrent } from '../short-circuit';

describe('symmetricalShortCircuitCurrent (IEC 60909 / IEC 60092-302)', () => {
  it('computes Isc at the transformer terminals (cable impedance ~0)', () => {
    // 1000 kVA, 0.4 kV, 6 %Z, negligible cable.
    // Z_tx = 0.06 * 400² / 1_000_000 = 0.0096 Ω
    // Isc = 1.05 * 400 / (√3 * 0.0096) = 25.26 kA
    const r = symmetricalShortCircuitCurrent({
      voltage_kV: 0.4,
      transformer_kVA: 1000,
      impedance_pct: 6,
      cable_impedance_ohm: 0,
    });
    expect(r.transformer_impedance_ohm).toBeCloseTo(0.0096, 6);
    expect(r.Isc_kA).toBeCloseTo(25.26, 1);
  });

  it('peak current is κ·√2·Isc', () => {
    const r = symmetricalShortCircuitCurrent({
      voltage_kV: 0.4,
      transformer_kVA: 1000,
      impedance_pct: 6,
      cable_impedance_ohm: 0,
      kappa: 1.8,
    });
    expect(r.peak_kA).toBeCloseTo(1.8 * Math.SQRT2 * r.Isc_kA, 6);
  });

  it('cable impedance reduces the fault current', () => {
    const atBoard = symmetricalShortCircuitCurrent({
      voltage_kV: 0.4,
      transformer_kVA: 1000,
      impedance_pct: 6,
      cable_impedance_ohm: 0,
    });
    const downstream = symmetricalShortCircuitCurrent({
      voltage_kV: 0.4,
      transformer_kVA: 1000,
      impedance_pct: 6,
      cable_impedance_ohm: 0.02,
    });
    expect(downstream.Isc_kA).toBeLessThan(atBoard.Isc_kA);
    expect(downstream.total_impedance_ohm).toBeCloseTo(0.0296, 6);
  });

  it('passes the breaking-capacity check when within rating', () => {
    const r = symmetricalShortCircuitCurrent({
      voltage_kV: 0.4,
      transformer_kVA: 1000,
      impedance_pct: 6,
      cable_impedance_ohm: 0.02,
      switchboard_rating_kA: 25,
    });
    expect(r.breaking_capacity_pass).toBe(true);
    expect(r.breaking_capacity_check).toContain('PASS');
  });

  it('fails the breaking-capacity check when Isc exceeds rating', () => {
    const r = symmetricalShortCircuitCurrent({
      voltage_kV: 0.4,
      transformer_kVA: 2000,
      impedance_pct: 5,
      cable_impedance_ohm: 0,
      switchboard_rating_kA: 50,
    });
    // Z_tx = 0.05 * 400²/2_000_000 = 0.004 Ω → Isc ≈ 60.6 kA > 50 kA
    expect(r.Isc_kA).toBeGreaterThan(50);
    expect(r.breaking_capacity_pass).toBe(false);
    expect(r.breaking_capacity_check).toContain('FAIL');
  });

  it('reports an advisory when no rating is supplied', () => {
    const r = symmetricalShortCircuitCurrent({
      voltage_kV: 0.4,
      transformer_kVA: 1000,
      impedance_pct: 6,
      cable_impedance_ohm: 0.01,
    });
    expect(r.breaking_capacity_pass).toBeNull();
    expect(r.breaking_capacity_check).toContain('Provide the switchboard');
  });
});
