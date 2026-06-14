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
  StandardsRefs,
} from '@/components/calc/ui';
import { symmetricalShortCircuitCurrent } from '@/calc-engine';

const fmt = (n: number, d = 2) =>
  n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

export default function ShortCircuitPage() {
  const [voltage, setVoltage] = useState<number | ''>(0.4);
  const [kva, setKva] = useState<number | ''>(1000);
  const [zpct, setZpct] = useState<number | ''>(6);
  const [cableZ, setCableZ] = useState<number | ''>(0.01);
  const [rating, setRating] = useState<number | ''>(25);

  const ready =
    voltage !== '' && kva !== '' && zpct !== '' && cableZ !== '';

  const result = useMemo(() => {
    if (!ready) return null;
    return symmetricalShortCircuitCurrent({
      voltage_kV: voltage as number,
      transformer_kVA: kva as number,
      impedance_pct: zpct as number,
      cable_impedance_ohm: cableZ as number,
      switchboard_rating_kA: rating === '' ? undefined : (rating as number),
    });
  }, [ready, voltage, kva, zpct, cableZ, rating]);

  return (
    <AppShell>
      <PageHeader
        title="Short-Circuit Calculator"
        subtitle="IEC 60909 prospective Isc and asymmetrical peak at a transformer-fed fault, with IEC 60092-302 breaking-capacity check."
        breadcrumb={[
          { label: 'Dashboard', href: '/' },
          { label: 'Calculators', href: '/calculators' },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ResultCard title="Inputs">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <NumberField label="System voltage" unit="kV" value={voltage} onChange={setVoltage} step={0.1} />
            <NumberField label="Transformer rating" unit="kVA" value={kva} onChange={setKva} />
            <NumberField label="Transformer impedance" unit="%Z" value={zpct} onChange={setZpct} step={0.5} />
            <NumberField
              label="Cable impedance to fault"
              unit="Ω"
              value={cableZ}
              onChange={setCableZ}
              step={0.001}
              hint="0 for fault at the transformer terminals"
            />
            <NumberField
              label="Switchboard rating"
              unit="kA"
              value={rating}
              onChange={setRating}
              hint="Optional — for breaking-capacity check"
            />
          </div>
        </ResultCard>

        <div className="space-y-4">
          <ResultCard title="Result">
            {result ? (
              <>
                <div className="mb-4 flex items-center justify-between">
                  <PassFailBadge pass={result.breaking_capacity_pass} />
                  {rating !== '' && (
                    <span className="text-xs text-muted">Rating {rating} kA</span>
                  )}
                </div>
                <ResultRow label="Prospective Isc (Ik″)" value={fmt(result.Isc_kA, 2)} unit="kA" emphasis />
                <ResultRow label="Asymmetrical peak (ip)" value={fmt(result.peak_kA, 2)} unit="kA" />
                <ResultRow label="Transformer impedance" value={fmt(result.transformer_impedance_ohm, 5)} unit="Ω" />
                <ResultRow label="Total fault-loop impedance" value={fmt(result.total_impedance_ohm, 5)} unit="Ω" />
                <p className="mt-3 rounded-md border border-border bg-surface-2 px-3 py-2 text-xs leading-relaxed text-muted">
                  {result.breaking_capacity_check}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <StandardsRefs refs={result.standard_ref.split(' / ')} />
                  <Button variant="ghost" onClick={() => window.print()}>
                    Export PDF
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted">
                Enter all inputs to compute the short-circuit current.
              </p>
            )}
          </ResultCard>
          <DisclaimerNote />
        </div>
      </div>
    </AppShell>
  );
}
