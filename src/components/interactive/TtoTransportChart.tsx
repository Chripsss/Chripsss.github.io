import React, { useMemo, useState } from 'react';
import {
  TTO_RESISTIVITY_DATA,
  TTO_REGIMES,
  TTO_METADATA,
  type TtoDataPoint,
  type TtoRegimeId,
} from '../../data/datasets/ttoData';
import { Info, RotateCcw } from 'lucide-react';

interface VdpResult {
  f: number;
  rsOhmSq: number;
  rhoOhmCm: number;
  rhoMOhmCm: number;
  qRatio: number;
  iterations: number;
  residual: number;
}

/**
 * Exact iterative solver for the van der Pauw correction factor f:
 *   (Q - 1) / (Q + 1) = (f / ln 2) * acosh(0.5 * exp(ln 2 / f))
 * Uses safeguarded Newton-Raphson + bisection for guaranteed convergence.
 */
function solveVanDerPauw(rA: number, rB: number, thicknessNm: number): VdpResult {
  const safeA = Math.max(rA, 1e-6);
  const safeB = Math.max(rB, 1e-6);
  const rMax = Math.max(safeA, safeB);
  const rMin = Math.min(safeA, safeB);
  const qRatio = rMax / rMin;
  const ln2 = Math.LN2;

  let f = 1.0;
  let iterations = 0;

  if (qRatio > 1.000001) {
    const rhs = (qRatio - 1) / (qRatio + 1);
    const evalG = (fv: number): number => {
      const u = ln2 / fv;
      // Avoid exp overflow for very small fv
      if (u > 35) {
        return 1 - rhs;
      }
      const x = 0.5 * Math.exp(u);
      if (x <= 1) return -rhs;
      return (fv / ln2) * Math.acosh(x) - rhs;
    };

    let lo = 0.02;
    let hi = 1.0 - 1e-12;
    f = 0.85;

    for (let i = 1; i <= 64; i++) {
      iterations = i;
      const g = evalG(f);
      if (Math.abs(g) < 1e-11 || hi - lo < 1e-11) break;
      if (g > 0) lo = f;
      else hi = f;

      // Central finite-difference derivative for smooth Newton step
      const h = Math.min(1e-6, (hi - lo) * 0.25);
      const dg = (evalG(Math.min(f + h, 1 - 1e-12)) - evalG(Math.max(f - h, 0.01))) / (2 * h);
      let nextF = Number.isFinite(dg) && Math.abs(dg) > 1e-12 ? f - g / dg : 0.5 * (lo + hi);
      if (nextF <= lo || nextF >= hi || !Number.isFinite(nextF)) {
        nextF = 0.5 * (lo + hi);
      }
      f = nextF;
    }
  }

  const rsOhmSq = (Math.PI / ln2) * ((safeA + safeB) * 0.5) * f;
  const thicknessCm = thicknessNm * 1e-7;
  const rhoOhmCm = rsOhmSq * thicknessCm;
  const rhoMOhmCm = rhoOhmCm * 1e3;
  const residual = Math.abs(
    Math.exp((-Math.PI * safeA) / rsOhmSq) + Math.exp((-Math.PI * safeB) / rsOhmSq) - 1
  );

  return { f, rsOhmSq, rhoOhmCm, rhoMOhmCm, qRatio, iterations, residual };
}

const REGIME_STYLE: Record<TtoRegimeId, { fill: string; stroke: string; badge: string; labelColor: string }> = {
  reducing: {
    fill: '#FEF3C7',
    stroke: '#D97706',
    badge: 'bg-amber-50 border-amber-200 text-amber-800',
    labelColor: '#92400E',
  },
  optimal: {
    fill: '#F5F3FF',
    stroke: '#6D28D9',
    badge: 'bg-violet-50 border-violet-200 text-violet-800',
    labelColor: '#5B21B6',
  },
  'over-oxidized': {
    fill: '#F1F5F9',
    stroke: '#64748B',
    badge: 'bg-slate-100 border-slate-200 text-slate-700',
    labelColor: '#475569',
  },
};

export interface TtoTransportChartProps {
  className?: string;
}

export const TtoTransportChart: React.FC<TtoTransportChartProps> = ({ className = '' }) => {
  const [scaleMode, setScaleMode] = useState<'log' | 'linear'>('log');
  const [unit, setUnit] = useState<'mOhmCm' | 'OhmCm'>('mOhmCm');
  const [selectedPoint, setSelectedPoint] = useState<TtoDataPoint>(
    TTO_RESISTIVITY_DATA.find((d) => d.regime === 'optimal') ?? TTO_RESISTIVITY_DATA[0]
  );
  const [hoveredRegime, setHoveredRegime] = useState<TtoRegimeId | null>(null);

  // Van der Pauw solver state (defaults match 0.20% O2 optimal film: Rs ≈ 228 Ω/sq, ρ ≈ 2.42 mΩ·cm)
  const [rA, setRA] = useState<number>(50.3);
  const [rB, setRB] = useState<number>(50.3);
  const [thicknessNm, setThicknessNm] = useState<number>(TTO_METADATA.thicknessNm);

  const vdp = useMemo(() => solveVanDerPauw(rA, rB, thicknessNm), [rA, rB, thicknessNm]);

  // SVG Layout
  const W = 760;
  const H = 320;
  const pad = { top: 28, right: 28, bottom: 48, left: 74 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const xMin = -0.05;
  const xMax = 1.02;
  const mapX = (val: number) => pad.left + ((val - xMin) / (xMax - xMin)) * plotW;

  const yLogMin = Math.log10(1.5e-3);
  const yLogMax = Math.log10(3.0e-2);
  const yLinMin = 0;
  const yLinMax = 0.020;

  const mapY = (rhoOhmCm: number) => {
    if (scaleMode === 'log') {
      const lv = Math.log10(Math.max(rhoOhmCm, 1e-4));
      return pad.top + ((yLogMax - lv) / (yLogMax - yLogMin)) * plotH;
    }
    return pad.top + ((yLinMax - rhoOhmCm) / (yLinMax - yLinMin)) * plotH;
  };

  const yTicks =
    scaleMode === 'log'
      ? [2e-3, 3e-3, 5e-3, 1e-2, 1.5e-2, 2e-2]
      : [0, 0.005, 0.01, 0.015, 0.02];

  const xTicks = [0.0, 0.2, 0.4, 0.6, 0.8, 1.0];

  const linePath = useMemo(() => {
    return TTO_RESISTIVITY_DATA.map((pt, i) => {
      const x = mapX(pt.fO2Pct);
      const y = mapY(pt.resistivityOhmCm);
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(' ');
  }, [scaleMode]);

  const activeRegimeId = hoveredRegime ?? selectedPoint.regime;
  const activeRegime = TTO_REGIMES.find((r) => r.id === activeRegimeId) ?? TTO_REGIMES[1];

  const formatRho = (rhoOhmCm: number) => {
    if (unit === 'mOhmCm') return `${(rhoOhmCm * 1e3).toFixed(2)} mΩ·cm`;
    return `${(rhoOhmCm * 1e3).toFixed(3)}×10⁻³ Ω·cm`;
  };

  const formatTick = (rhoOhmCm: number) => {
    if (unit === 'mOhmCm') return (rhoOhmCm * 1e3).toFixed(rhoOhmCm < 0.01 ? 1 : 0);
    return rhoOhmCm.toExponential(0).replace('e-3', '×10⁻³').replace('e-2', '×10⁻²');
  };

  return (
    <div className={`rounded-lg border border-[#E5E3EC] bg-white overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E5E3EC] bg-[#FAF9FC]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6D28D9]">
              Interactive Dataset · Fig. 7
            </span>
            <span className="text-[#D1CFE0]">·</span>
            <span className="font-mono text-[11px] text-[#6B687A] tabular-nums">
              {TTO_METADATA.material} · d = {TTO_METADATA.thicknessNm} nm
            </span>
          </div>
          <h4 className="font-serif text-base font-semibold text-[#111118] leading-tight mt-0.5">
            Bulk Resistivity vs. Oxygen Partial Pressure f(O₂)
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-md border border-[#E5E3EC] bg-white p-0.5">
            {(['log', 'linear'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setScaleMode(mode)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono font-medium transition-colors ${
                  scaleMode === mode
                    ? 'bg-[#6D28D9] text-white'
                    : 'text-[#475569] hover:text-[#111118]'
                }`}
              >
                {mode === 'log' ? 'Log Y' : 'Linear Y'}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-md border border-[#E5E3EC] bg-white p-0.5">
            {([
              { id: 'mOhmCm', label: 'mΩ·cm' },
              { id: 'OhmCm', label: 'Ω·cm' },
            ] as const).map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setUnit(u.id)}
                className={`px-2 py-1 rounded text-[11px] font-mono font-medium transition-colors ${
                  unit === u.id
                    ? 'bg-[#111118] text-white'
                    : 'text-[#475569] hover:text-[#111118]'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SVG Plot */}
      <div className="px-3 pt-3 pb-2 bg-white">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none" role="img" aria-label="TTO Resistivity vs Oxygen Partial Pressure plot">
          {/* Shaded interactive regime bands */}
          {TTO_REGIMES.map((regime) => {
            const rx0 = mapX(regime.id === 'reducing' ? xMin : regime.fO2MinPct);
            const rx1 = mapX(regime.id === 'over-oxidized' ? xMax : regime.fO2MaxPct);
            const style = REGIME_STYLE[regime.id];
            const isActive = activeRegimeId === regime.id;
            return (
              <g
                key={regime.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredRegime(regime.id)}
                onMouseLeave={() => setHoveredRegime(null)}
                onClick={() => {
                  const pt = TTO_RESISTIVITY_DATA.find((d) => d.regime === regime.id);
                  if (pt) setSelectedPoint(pt);
                }}
              >
                <rect
                  x={rx0}
                  y={pad.top}
                  width={Math.max(0, rx1 - rx0)}
                  height={plotH}
                  fill={style.fill}
                  opacity={isActive ? 0.85 : 0.45}
                  className="transition-opacity duration-150"
                />
                <text
                  x={(rx0 + rx1) / 2}
                  y={pad.top + 15}
                  textAnchor="middle"
                  fill={style.labelColor}
                  fontSize="10"
                  fontFamily="Inter, sans-serif"
                  fontWeight={isActive ? 700 : 600}
                >
                  {regime.id === 'reducing'
                    ? 'Reducing'
                    : regime.id === 'optimal'
                    ? 'Optimal (0.20%)'
                    : 'Over-Oxidized (Oᵢ″ Trapping)'}
                </text>
              </g>
            );
          })}

          {/* Horizontal gridlines & Y ticks */}
          {yTicks.map((tv) => {
            const y = mapY(tv);
            return (
              <g key={tv}>
                <line x1={pad.left} y1={y} x2={W - pad.right} y2={y} stroke="#E5E3EC" strokeWidth={1} strokeDasharray="3 3" />
                <text
                  x={pad.left - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="#475569"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {formatTick(tv)}
                </text>
              </g>
            );
          })}

          {/* X ticks */}
          {xTicks.map((xv) => {
            const x = mapX(xv);
            return (
              <g key={xv}>
                <line x1={x} y1={pad.top + plotH} x2={x} y2={pad.top + plotH + 5} stroke="#111118" strokeWidth={1} />
                <text
                  x={x}
                  y={pad.top + plotH + 19}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {xv.toFixed(1)}%
                </text>
              </g>
            );
          })}

          {/* Axes box */}
          <rect x={pad.left} y={pad.top} width={plotW} height={plotH} fill="none" stroke="#111118" strokeWidth={1.15} />

          {/* Axis Labels */}
          <text
            x={pad.left + plotW / 2}
            y={H - 10}
            textAnchor="middle"
            fill="#111118"
            fontSize="11.5"
            fontFamily="Inter, sans-serif"
            fontWeight={600}
          >
            Oxygen Partial Pressure Ratio, f(O₂) (%)
          </text>
          <text
            x={18}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            fill="#111118"
            fontSize="11.5"
            fontFamily="Inter, sans-serif"
            fontWeight={600}
            transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
          >
            Bulk Resistivity, ρ ({unit === 'mOhmCm' ? 'mΩ·cm' : 'Ω·cm'})
          </text>

          {/* Connecting line */}
          <path d={linePath} fill="none" stroke="#6D28D9" strokeWidth={2.2} strokeLinejoin="round" />

          {/* Optimal vertical dashed callout */}
          <line
            x1={mapX(0.2)}
            y1={mapY(2.418e-3) + 8}
            x2={mapX(0.2)}
            y2={pad.top + plotH}
            stroke="#6D28D9"
            strokeWidth={1}
            strokeDasharray="3 3"
            opacity={0.55}
          />

          {/* Data Points */}
          {TTO_RESISTIVITY_DATA.map((pt) => {
            const cx = mapX(pt.fO2Pct);
            const cy = mapY(pt.resistivityOhmCm);
            const isSelected = selectedPoint.fO2Pct === pt.fO2Pct;
            const isMin = pt.fO2Pct === 0.2;
            const labelOffsetY = pt.fO2Pct === 0.2 ? 20 : pt.fO2Pct === 0.0 ? -12 : -12;
            return (
              <g
                key={pt.fO2Pct}
                className="cursor-pointer"
                onMouseEnter={() => {
                  setSelectedPoint(pt);
                  setHoveredRegime(pt.regime);
                }}
                onMouseLeave={() => setHoveredRegime(null)}
                onClick={() => setSelectedPoint(pt)}
              >
                {isSelected && (
                  <circle cx={cx} cy={cy} r={11} fill="#6D28D9" opacity={0.16} />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 6.5 : 5}
                  fill={isMin ? '#6D28D9' : '#FFFFFF'}
                  stroke={REGIME_STYLE[pt.regime].stroke}
                  strokeWidth={2.2}
                />
                <text
                  x={pt.fO2Pct === 0.0 ? cx + 12 : pt.fO2Pct === 0.95 ? cx - 6 : cx}
                  y={cy + labelOffsetY}
                  textAnchor={pt.fO2Pct === 0.0 ? 'start' : pt.fO2Pct === 0.95 ? 'end' : 'middle'}
                  fill={isSelected ? '#111118' : '#475569'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={isSelected ? 700 : 500}
                >
                  {unit === 'mOhmCm'
                    ? `${pt.resistivityMOhmCm.toFixed(pt.fO2Pct === 0.2 ? 2 : 1)}`
                    : `${pt.resistivityOhmCm.toExponential(2)}`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Selected Point & Regime Readout */}
      <div className="mx-4 mb-3 rounded-md border border-[#E5E3EC] bg-[#FAF9FC] p-3 flex flex-col md:flex-row md:items-start md:justify-between gap-3">
        <div className="space-y-1 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono font-semibold ${REGIME_STYLE[activeRegime.id].badge}`}>
              {activeRegime.label}
            </span>
            <code className="font-mono text-[11px] text-[#111118] font-semibold">
              {activeRegime.id === 'reducing' && (
                <>V<sub>O</sub><sup>••</sup> (high density) + rutile (110) nucleation</>
              )}
              {activeRegime.id === 'optimal' && (
                <>Ta<sub>Ti</sub><sup>•</sup> + e′ (shallow E<sub>d</sub> &lt; 10 meV)</>
              )}
              {activeRegime.id === 'over-oxidized' && (
                <>O<sub>i</sub><sup>″</sup> &amp; neutral Ta<sub>Ti</sub><sup>•</sup>–O<sub>i</sub><sup>″</sup> defect clusters</>
              )}
            </code>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">{activeRegime.summary}</p>
          {selectedPoint.note && (
            <p className="text-[11px] text-[#6B687A] flex items-start gap-1.5 pt-0.5">
              <Info className="w-3.5 h-3.5 text-[#6D28D9] shrink-0 mt-0.5" />
              <span>{selectedPoint.note}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-3 md:grid-cols-1 gap-2 shrink-0 md:min-w-[168px] border-t md:border-t-0 md:border-l border-[#E5E3EC] pt-2 md:pt-0 md:pl-3 font-mono tabular-nums">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#6B687A]">f(O₂)</div>
            <div className="text-sm font-semibold text-[#111118]">{selectedPoint.fO2Pct.toFixed(2)}%</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#6B687A]">Bulk <span className="normal-case">ρ</span></div>
            <div className="text-sm font-semibold text-[#6D28D9]">{formatRho(selectedPoint.resistivityOhmCm)}</div>
          </div>
          <div>
            <div className="text-[10px] tracking-wider text-[#6B687A]"><span className="uppercase">Derived</span> R<sub>s</sub> (106 nm)</div>
            <div className="text-sm font-semibold text-[#0F766E]">{selectedPoint.derivedSheetResistanceOhmSq.toFixed(1)} Ω/sq</div>
          </div>
        </div>
      </div>

      {/* Interactive Van der Pauw Iterative Solver */}
      <div className="px-4 py-3.5 border-t border-[#E5E3EC] bg-[#FFFFFF]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6D28D9]">
              Interactive Van der Pauw Iterative Solver
            </span>
            <p className="text-[11px] text-[#6B687A] font-mono">
              (Q−1)/(Q+1) = (f / ln 2) · acosh(0.5 · exp(ln 2 / f)) &nbsp;·&nbsp; R<sub>s</sub> = (π / ln 2)·R̄·f
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setRA(50.3);
              setRB(50.3);
              setThicknessNm(TTO_METADATA.thicknessNm);
            }}
            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#E5E3EC] bg-[#FAF9FC] text-[10px] font-mono text-[#373545] hover:border-[#6D28D9] transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Match 0.20% Optimal
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block space-y-1">
              <div className="flex justify-between font-mono text-[11px] tabular-nums">
                <span className="text-[#475569]">R<sub>A</sub> (Ω)</span>
                <strong className="text-[#111118]">{rA.toFixed(1)}</strong>
              </div>
              <input
                type="range"
                min={5}
                max={400}
                step={0.1}
                value={rA}
                onChange={(e) => setRA(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-[#E5E3EC] rounded-lg appearance-none cursor-pointer accent-[#6D28D9]"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-mono text-[11px] tabular-nums">
                <span className="text-[#475569]">R<sub>B</sub> (Ω)</span>
                <strong className="text-[#111118]">{rB.toFixed(1)}</strong>
              </div>
              <input
                type="range"
                min={5}
                max={400}
                step={0.1}
                value={rB}
                onChange={(e) => setRB(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-[#E5E3EC] rounded-lg appearance-none cursor-pointer accent-[#6D28D9]"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-mono text-[11px] tabular-nums">
                <span className="text-[#475569]">t (nm)</span>
                <strong className="text-[#111118]">{thicknessNm.toFixed(0)}</strong>
              </div>
              <input
                type="range"
                min={20}
                max={300}
                step={1}
                value={thicknessNm}
                onChange={(e) => setThicknessNm(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-[#E5E3EC] rounded-lg appearance-none cursor-pointer accent-[#0F766E]"
              />
            </label>
          </div>

          <div className="md:col-span-5 grid grid-cols-4 gap-2 rounded-md border border-[#E5E3EC] bg-[#FAF9FC] p-2.5 font-mono tabular-nums text-center">
            <div>
              <div className="text-[9px] uppercase text-[#6B687A]">Factor f</div>
              <div className="text-xs font-semibold text-[#111118]">{vdp.f.toFixed(4)}</div>
            </div>
            <div>
              <div className="text-[9px] text-[#6B687A]">R<sub>s</sub> (Ω/sq)</div>
              <div className="text-xs font-semibold text-[#0F766E]">{vdp.rsOhmSq.toFixed(1)}</div>
            </div>
            <div>
              <div className="text-[9px] text-[#6B687A]">ρ (mΩ·cm)</div>
              <div className="text-xs font-semibold text-[#6D28D9]">{vdp.rhoMOhmCm.toFixed(2)}</div>
            </div>
            <div>
              <div className="text-[9px] uppercase text-[#6B687A]">Iter</div>
              <div className="text-xs font-semibold text-[#475569]">{vdp.iterations}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
