'use client';

import { useMemo, useState } from 'react';
import { AppShell, PageHeader } from '@/components/app-shell';
import {
  Button,
  DisclaimerNote,
  NumberField,
  PassFailBadge,
  ResultCard,
  ResultRow,
  SelectField,
  StandardsRefs,
} from '@/components/calc/ui';
import { voltageDrop, type ConductorMaterial } from '@/calc-engine';

const fmt = (n: number, d = 2) =>
  n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

export default function VoltageDropPage() {
  const [current, setCurrent] = useState<number | ''>(100);
  const [length, setLength] = useState<number | ''>(50);
  const [csa, setCsa] = useState<number | ''>(35);
  const [material, setMaterial] = useState<ConductorMaterial>('Cu');
  const [voltage, setVoltage] = useState<number | ''>(400);
  const [pf, setPf] = useState<number | ''>(0.85);
  const [phases, setPhases] = useState<'1' | '3'>('3');
  const [limit, setLimit] = useState<number | ''>(6);
  const [temp, setTemp] = useState<number | ''>(20);

  const ready =
    current !== '' &&
    length !== '' &&
    csa !== '' &&
    voltage !== '' &&
    pf !== '' &&
    limit !== '' &&
    temp !== '';

  const result = useMemo(() => {
    if (!ready) return null;
    return voltageDrop({
      current_A: current as number,
      length_m: length as number,
      csa_mm2: csa as number,
      material,
      voltage_V: voltage as number,
      power_factor: pf as number,
      phases: phases === '3' ? 3 : 1,
      limit_pct: limit as number,
      conductor_temp_C: temp as number,
    });
  }, [ready, current, length, csa, material, voltage, pf, phases, limit, temp]);

  return (
    <AppShell>
      <PageHeader
        title="Voltage Drop Calculator"
        subtitle="IEC 60092-352 marine cable voltage drop with resistive/reactive breakdown and minimum-CSA recommendation."
        breadcrumb={[
          { label: 'Dashboard', href: '/' },
          { label: 'Calculators', href: '/calculators' },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Inputs */}
        <ResultCard title="Inputs">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <NumberField label="Load current" unit="A" value={current} onChange={setCurrent} />
            <NumberField label="Cable length (one-way)" unit="m" value={length} onChange={setLength} />
            <NumberField label="Conductor CSA" unit="mm²" value={csa} onChange={setCsa} />
            <SelectField
              label="Conductor material"
              value={material}
              onChange={setMaterial}
              options={[
                { value: 'Cu', label: 'Copper (Cu)' },
                { value: 'Al', label: 'Aluminium (Al)' },
              ]}
            />
            <NumberField label="System voltage" unit="V" value={voltage} onChange={setVoltage} />
            <NumberField label="Power factor" value={pf} onChange={setPf} step={0.01} min={0} />
            <SelectField
              label="Phases"
              value={phases}
              onChange={setPhases}
              options={[
                { value: '3', label: 'Three-phase' },
                { value: '1', label: 'Single-phase' },
              ]}
            />
            <NumberField label="Allowable limit" unit="%" value={limit} onChange={setLimit} step={0.5} />
            <NumberField
              label="Conductor temp."
              unit="°C"
              value={temp}
              onChange={setTemp}
              hint="Operating temp for resistance correction"
            />
          </div>
        </ResultCard>

        {/* Results */}
        <div className="space-y-4">
          <ResultCard title="Result">
            {result ? (
              <>
                <div className="mb-4 flex items-center justify-between">
                  <PassFailBadge pass={result.pass} />
                  <span className="text-xs text-muted">
                    Limit {fmt(result.limit_pct, 1)}%
                  </span>
                </div>
                <ResultRow
                  label="Voltage drop"
                  value={fmt(result.vdrop_pct, 2)}
                  unit="%"
                  emphasis
                />
                <ResultRow label="Voltage drop" value={fmt(result.vdrop_V, 2)} unit="V" />
                <ResultRow label="Resistive component" value={fmt(result.resistive_V, 2)} unit="V" />
                <ResultRow label="Reactive component" value={fmt(result.reactive_V, 2)} unit="V" />
                <ResultRow label="Conductor resistance (one-way)" value={fmt(result.resistance_ohm, 5)} unit="Ω" />
                <ResultRow
                  label="Recommended min. CSA"
                  value={result.recommended_min_csa_mm2 ?? 'Out of range'}
                  unit={result.recommended_min_csa_mm2 ? 'mm²' : undefined}
                  emphasis
                />
                <div className="mt-4 flex items-center justify-between">
                  <StandardsRefs refs={[result.standard_ref]} />
                  <Button variant="ghost" onClick={() => window.print()}>
                    Export PDF
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted">
                Enter all inputs to compute the voltage drop.
              </p>
            )}
          </ResultCard>
          <DisclaimerNote />
        </div>
      </div>
    </AppShell>
  );
}
