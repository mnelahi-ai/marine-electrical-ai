'use client';

import type { ReactNode } from 'react';
import { DISCLAIMER } from '@/lib/constants';

/* ────────────────────────── Inputs ────────────────────────── */

interface NumberFieldProps {
  label: string;
  value: number | '';
  onChange: (v: number | '') => void;
  unit?: string;
  step?: number;
  min?: number;
  hint?: string;
}

export function NumberField({
  label,
  value,
  onChange,
  unit,
  step,
  min,
  hint,
}: NumberFieldProps) {
  return (
    <label className="block">
      <span className="mb-1 flex items-baseline justify-between">
        <span className="text-sm font-medium text-foreground">{label}</span>
        {unit && <span className="text-xs text-muted">{unit}</span>}
      </span>
      <input
        type="number"
        inputMode="decimal"
        step={step}
        min={min}
        value={value}
        onChange={(e) =>
          onChange(e.target.value === '' ? '' : Number(e.target.value))
        }
        className="font-eng w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-foreground outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
      />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

interface SelectFieldProps<T extends string> {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  hint?: string;
}

export function SelectField<T extends string>({
  label,
  value,
  onChange,
  options,
  hint,
}: SelectFieldProps<T>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-foreground">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-foreground outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

/* ────────────────────────── Results ────────────────────────── */

export function ResultCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface">
      <div className="border-b border-border px-5 py-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
          {title}
        </h3>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

export function ResultRow({
  label,
  value,
  unit,
  emphasis,
}: {
  label: string;
  value: string | number;
  unit?: string;
  emphasis?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between border-b border-border/60 py-2 last:border-0">
      <span className="text-sm text-muted">{label}</span>
      <span
        className={`font-eng ${
          emphasis ? 'text-lg font-semibold text-foreground' : 'text-foreground'
        }`}
      >
        {value}
        {unit && <span className="ml-1 text-xs text-muted">{unit}</span>}
      </span>
    </div>
  );
}

export function PassFailBadge({ pass }: { pass: boolean | null }) {
  if (pass === null) {
    return (
      <span className="inline-flex items-center rounded-full border border-warn/40 bg-warn/10 px-3 py-1 text-xs font-semibold text-warn">
        REVIEW
      </span>
    );
  }
  return pass ? (
    <span className="inline-flex items-center rounded-full border border-pass/40 bg-pass/10 px-3 py-1 text-xs font-semibold text-pass">
      PASS
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full border border-fail/40 bg-fail/10 px-3 py-1 text-xs font-semibold text-fail">
      FAIL
    </span>
  );
}

export function StandardsRefs({ refs }: { refs: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {refs.map((r) => (
        <span
          key={r}
          className="rounded border border-accent/30 bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent"
        >
          {r}
        </span>
      ))}
    </div>
  );
}

export function DisclaimerNote() {
  return (
    <p className="rounded-md border border-border bg-surface-2 px-4 py-3 text-xs leading-relaxed text-muted">
      <span className="font-semibold text-foreground">Disclaimer. </span>
      {DISCLAIMER}
    </p>
  );
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  type?: 'button' | 'submit';
}) {
  const base =
    'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-accent/50';
  const styles =
    variant === 'primary'
      ? 'bg-accent text-white hover:bg-accent-hover'
      : 'border border-border bg-transparent text-foreground hover:bg-surface';
  return (
    <button type={type} onClick={onClick} className={`${base} ${styles}`}>
      {children}
    </button>
  );
}
