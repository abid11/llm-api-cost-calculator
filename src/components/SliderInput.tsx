import React, { useEffect, useState } from 'react';

interface SliderInputProps {
  id: string;
  label: string;
  helper?: string;
  value: number;
  onChange: (next: number) => void;
  min: number;
  max: number;
  sliderMax: number;
  step?: number;
  suffix?: string;
  logarithmic?: boolean;
}

function roundNice(val: number): number {
  if (val >= 10000) return Math.round(val / 500) * 500;
  if (val >= 1000) return Math.round(val / 100) * 100;
  if (val >= 100) return Math.round(val / 10) * 10;
  return Math.round(val);
}

function valueToPosition(val: number, min: number, sliderMax: number, logarithmic: boolean): number {
  const clamped = Math.min(sliderMax, Math.max(min, val));
  if (!logarithmic) {
    return sliderMax === min ? 0 : ((clamped - min) / (sliderMax - min)) * 1000;
  }
  const safeMin = Math.max(1, min);
  const safeVal = Math.max(safeMin, clamped);
  const ratio = (Math.log(safeVal) - Math.log(safeMin)) / (Math.log(sliderMax) - Math.log(safeMin));
  return ratio * 1000;
}

function positionToValue(pos: number, min: number, sliderMax: number, logarithmic: boolean, step: number): number {
  const ratio = Math.min(1, Math.max(0, pos / 1000));
  if (!logarithmic) {
    const raw = min + ratio * (sliderMax - min);
    return Math.round(raw / step) * step;
  }
  const safeMin = Math.max(1, min);
  const raw = Math.exp(Math.log(safeMin) + ratio * (Math.log(sliderMax) - Math.log(safeMin)));
  return Math.min(sliderMax, Math.max(min, roundNice(raw)));
}

export function SliderInput({
  id,
  label,
  helper,
  value,
  onChange,
  min,
  max,
  sliderMax,
  step = 1,
  suffix,
  logarithmic = false,
}: SliderInputProps) {
  const [draft, setDraft] = useState<string>(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) {
      setDraft(String(value));
    }
  }, [value, focused]);

  const sliderPos = valueToPosition(value, min, sliderMax, logarithmic);
  const fillScale = Math.min(1, Math.max(0, sliderPos / 1000));

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pos = Number(e.target.value);
    const next = positionToValue(pos, min, sliderMax, logarithmic, step);
    onChange(next);
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setDraft(raw);
    if (raw === '') {
      onChange(0);
      return;
    }
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) {
      onChange(Math.min(max, Math.max(0, parsed)));
    }
  };

  const handleBlur = () => {
    setFocused(false);
    const parsed = Number(draft);
    const safe = Number.isFinite(parsed) ? Math.min(max, Math.max(0, parsed)) : value;
    onChange(safe);
    setDraft(String(safe));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <label htmlFor={`${id}-number`} className="block text-sm font-medium text-[#0B0F19]">
            {label}
          </label>
          {helper && <p className="text-xs text-[#6B7280] mt-0.5">{helper}</p>}
        </div>
        <div className="relative flex items-center shrink-0">
          <input
            id={`${id}-number`}
            type="number"
            inputMode="decimal"
            min={0}
            max={max}
            step={step}
            value={focused ? draft : String(value)}
            onFocus={() => {
              setFocused(true);
              setDraft(String(value));
            }}
            onChange={handleNumberChange}
            onBlur={handleBlur}
            className={`tc-no-spin w-28 sm:w-32 rounded-lg border border-[#D1D5DB] bg-white px-3 py-1.5 text-right font-mono text-sm font-medium text-[#0B0F19] tabular-nums transition-colors hover:border-[#9CA3AF] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 ${
              suffix ? 'pr-7' : ''
            }`}
          />
          {suffix && (
            <span className="pointer-events-none absolute right-2.5 text-xs font-mono text-[#6B7280]">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <div className="relative flex items-center h-6">
        <div className="pointer-events-none absolute inset-x-0 h-1.5 rounded-full bg-[#E5E7EB] overflow-hidden">
          <div
            className="h-full w-full origin-left bg-[#1D4ED8] rounded-full transition-transform duration-75"
            style={{ transform: `scaleX(${fillScale})` }}
          />
        </div>
        <input
          id={`${id}-slider`}
          type="range"
          min={0}
          max={1000}
          step={1}
          value={Math.round(sliderPos)}
          onChange={handleSliderChange}
          aria-label={label}
          className="tc-slider relative z-10"
        />
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#6B7280] tabular-nums">
        <span>
          {min.toLocaleString('en-US')}
          {suffix ?? ''}
        </span>
        <span>
          {sliderMax.toLocaleString('en-US')}
          {suffix ?? ''}
          {sliderMax < max ? '+' : ''}
        </span>
      </div>
    </div>
  );
}
