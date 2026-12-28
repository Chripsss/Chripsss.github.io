import React, { useMemo, useState } from 'react';
import {
  CNT_BREAKABLE_DATA,
  CNT_UNBREAKABLE_DATA,
  CNT_METRICS,
  CNT_CONSTANTS,
  type CntPoint,
} from '../../data/datasets/cntData';

function interpolateStress(data: CntPoint[], strainPct: number): number | null {
  if (data.length === 0) return null;
  if (strainPct < data[0].strainPct || strainPct > data[data.length - 1].strainPct) return null;
  for (let i = 0; i < data.length - 1; i++) {
    const a = data[i];
    const b = data[i + 1];
    if (strainPct >= a.strainPct && strainPct <= b.strainPct) {
      const t = (strainPct - a.strainPct) / Math.max(b.strainPct - a.strainPct, 1e-9);
      return a.stressGpa + t * (b.stressGpa - a.stressGpa);
    }
  }
  return data[data.length - 1].stressGpa;
}

export interface CntStressStrainChartProps {
  className?: string;
}

export const CntStressStrainChart: React.FC<CntStressStrainChartProps> = ({ className = '' }) => {
  const [showBreakable, setShowBreakable] = useState<boolean>(true);
  const [showUnbreakable, setShowUnbreakable] = useState<boolean>(true);
  const [hoverStrain, setHoverStrain] = useState<number | null>(null);

  const W = 760;
  const H = 340;
  const pad = { top: 28, right: 28, bottom: 48, left: 68 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const xMin = 0;
  const xMax = 42;
  const yMin = -10;
  const yMax = 420;

  const mapX = (s: number) => pad.left + ((s - xMin) / (xMax - xMin)) * plotW;
  const mapY = (st: number) => pad.top + ((yMax - st) / (yMax - yMin)) * plotH;

  const breakPath = useMemo(
    () =>
      CNT_BREAKABLE_DATA.map((p, i) => `${i === 0 ? 'M' : 'L'}${mapX(p.strainPct).toFixed(2)},${mapY(p.stressGpa).toFixed(2)}`).join(' '),
    []
  );
  const unbreakPath = useMemo(
    () =>
      CNT_UNBREAKABLE_DATA.map((p, i) => `${i === 0 ? 'M' : 'L'}${mapX(p.strainPct).toFixed(2)},${mapY(p.stressGpa).toFixed(2)}`).join(' '),
    []
  );

  const xTicks = [0, 5, 10, 15, 20, 25, 30, 35, 40];
  const yTicks = [0, 100, 200, 300, 400];

  const utsBreak = { strain: CNT_METRICS.breakable.utsStrainPct, stress: CNT_METRICS.breakable.utsGpa };
  const ruptureStrain = CNT_METRICS.breakable.ruptureStrainPct ?? 33.8;
  const utsUnbreak = { strain: CNT_METRICS.unbreakable.utsStrainPct, stress: CNT_METRICS.unbreakable.utsGpa };

  const hoveredBreak = hoverStrain !== null ? interpolateStress(CNT_BREAKABLE_DATA, hoverStrain) : null;
  const hoveredUnbreak = hoverStrain !== null ? interpolateStress(CNT_UNBREAKABLE_DATA, hoverStrain) : null;

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    if (sx < pad.left || sx > W - pad.right) {
      setHoverStrain(null);
      return;
    }
    const strain = xMin + ((sx - pad.left) / plotW) * (xMax - xMin);
    setHoverStrain(Math.max(0, Math.min(41, strain)));
  };

  return (
    <div className={`rounded-lg border border-[#E5E3EC] bg-white overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E5E3EC] bg-[#FAF9FC]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6D28D9]">
              Interactive LAMMPS Dataset
            </span>
            <span className="text-[#D1CFE0]">·</span>
            <span className="font-mono text-[11px] text-[#6B687A] tabular-nums">
              SWCNT r = {CNT_CONSTANTS.radiusAngstrom} Å · A = {CNT_CONSTANTS.crossSectionAreaA2} Å²
            </span>
          </div>
          <h4 className="font-serif text-base font-semibold text-[#111118] leading-tight mt-0.5">
            Axial Stress–Strain Comparison: AIREBO vs. OPLS-AA
          </h4>
        </div>

        {/* Toggle checkboxes */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showBreakable}
              onChange={(e) => setShowBreakable(e.target.checked)}
              className="accent-[#6D28D9] w-3.5 h-3.5"
            />
            <span className="w-3.5 h-0.5 bg-[#6D28D9] inline-block" />
            <span className="font-medium text-[#111118]">AIREBO (Reactive)</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showUnbreakable}
              onChange={(e) => setShowUnbreakable(e.target.checked)}
              className="accent-[#475569] w-3.5 h-3.5"
            />
            <span className="w-3.5 border-t-2 border-dashed border-[#475569] inline-block" />
            <span className="font-medium text-[#475569]">OPLS-AA (Harmonic)</span>
          </label>
        </div>
      </div>

      {/* SVG Plot */}
      <div className="px-3 pt-3 pb-2 bg-white">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto cursor-crosshair select-none"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverStrain(null)}
          role="img"
          aria-label="CNT tensile stress-strain comparison between AIREBO and OPLS-AA force fields"
        >
          {/* Linear elastic shaded regime (<= 2.5%) */}
          <rect
            x={mapX(0)}
            y={pad.top}
            width={mapX(CNT_CONSTANTS.elasticFitMaxStrainPct) - mapX(0)}
            height={plotH}
            fill="#0F766E"
            opacity={0.12}
          />
          <line
            x1={mapX(CNT_CONSTANTS.elasticFitMaxStrainPct)}
            y1={pad.top}
            x2={mapX(CNT_CONSTANTS.elasticFitMaxStrainPct)}
            y2={pad.top + plotH}
            stroke="#0F766E"
            strokeWidth={1}
            strokeDasharray="3 3"
            opacity={0.6}
          />
          <text
            x={mapX(CNT_CONSTANTS.elasticFitMaxStrainPct) + 5}
            y={pad.top + 13}
            fill="#0F766E"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight={600}
          >
            Elastic fit (≤ 2.5%)
          </text>

          {/* Zero stress reference */}
          <line x1={pad.left} y1={mapY(0)} x2={W - pad.right} y2={mapY(0)} stroke="#94A3B8" strokeWidth={1} />

          {/* Grid & ticks */}
          {yTicks.map((yv) => (
            <g key={`y-${yv}`}>
              <line x1={pad.left} y1={mapY(yv)} x2={W - pad.right} y2={mapY(yv)} stroke="#F1F0F6" strokeWidth={1} />
              <text x={pad.left - 8} y={mapY(yv) + 3.5} textAnchor="end" fill="#475569" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                {yv}
              </text>
            </g>
          ))}
          {xTicks.map((xv) => (
            <g key={`x-${xv}`}>
              <line x1={mapX(xv)} y1={pad.top} x2={mapX(xv)} y2={pad.top + plotH} stroke="#F1F0F6" strokeWidth={1} />
              <text x={mapX(xv)} y={pad.top + plotH + 18} textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                {xv}%
              </text>
            </g>
          ))}

          {/* Curves */}
          {showUnbreakable && (
            <path d={unbreakPath} fill="none" stroke="#475569" strokeWidth={2.0} strokeDasharray="6 3" />
          )}
          {showBreakable && (
            <path d={breakPath} fill="none" stroke="#6D28D9" strokeWidth={2.3} strokeLinejoin="round" />
          )}

          {/* Annotations: UTS & Rupture */}
          {showBreakable && (
            <g>
              <circle cx={mapX(utsBreak.strain)} cy={mapY(utsBreak.stress)} r={5} fill="#6D28D9" stroke="#FFFFFF" strokeWidth={1.8} />
              <text
                x={mapX(utsBreak.strain) - 6}
                y={mapY(utsBreak.stress) - 10}
                textAnchor="end"
                fill="#5B21B6"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight={700}
              >
                UTS: {utsBreak.stress.toFixed(1)} GPa @ {utsBreak.strain.toFixed(1)}%
              </text>

              <line
                x1={mapX(ruptureStrain)}
                y1={pad.top + 38}
                x2={mapX(ruptureStrain)}
                y2={pad.top + plotH}
                stroke="#B45309"
                strokeWidth={1.2}
                strokeDasharray="4 3"
              />
              <text
                x={mapX(ruptureStrain) + 5}
                y={pad.top + 52}
                fill="#B45309"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight={600}
              >
                Rupture
              </text>
              <text
                x={mapX(ruptureStrain) + 5}
                y={pad.top + 64}
                fill="#B45309"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                ~{ruptureStrain.toFixed(1)}%
              </text>
            </g>
          )}

          {showUnbreakable && (
            <g>
              <circle cx={mapX(utsUnbreak.strain)} cy={mapY(utsUnbreak.stress)} r={4.5} fill="#475569" stroke="#FFFFFF" strokeWidth={1.5} />
              <text
                x={mapX(utsUnbreak.strain) + 8}
                y={mapY(utsUnbreak.stress) + 4}
                fill="#475569"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight={600}
              >
                No rupture ({utsUnbreak.stress.toFixed(1)} GPa)
              </text>
            </g>
          )}

          {/* Hover Crosshair */}
          {hoverStrain !== null && (
            <g>
              <line x1={mapX(hoverStrain)} y1={pad.top} x2={mapX(hoverStrain)} y2={pad.top + plotH} stroke="#111118" strokeWidth={1} strokeDasharray="2 2" opacity={0.5} />
              {showBreakable && hoveredBreak !== null && (
                <circle cx={mapX(hoverStrain)} cy={mapY(hoveredBreak)} r={5} fill="#FFFFFF" stroke="#6D28D9" strokeWidth={2.5} />
              )}
              {showUnbreakable && hoveredUnbreak !== null && (
                <circle cx={mapX(hoverStrain)} cy={mapY(hoveredUnbreak)} r={5} fill="#FFFFFF" stroke="#475569" strokeWidth={2.5} />
              )}
            </g>
          )}

          {/* Frame */}
          <rect x={pad.left} y={pad.top} width={plotW} height={plotH} fill="none" stroke="#111118" strokeWidth={1.15} />

          {/* Axis Labels */}
          <text x={pad.left + plotW / 2} y={H - 12} textAnchor="middle" fill="#111118" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight={600}>
            Engineering Axial Strain, ε (%)
          </text>
          <text x={18} y={pad.top + plotH / 2} textAnchor="middle" fill="#111118" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight={600} transform={`rotate(-90 18 ${pad.top + plotH / 2})`}>
            Engineering Tensile Stress, σ (GPa)
          </text>
        </svg>
      </div>

      {/* Live readout & summary metrics */}
      <div className="px-4 py-3 border-t border-[#E5E3EC] bg-[#FAF9FC] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#E5E3EC] bg-white px-3 py-1.5 font-mono text-[11px] tabular-nums">
          {hoverStrain !== null ? (
            <>
              <span className="text-[#111118] font-semibold">Strain ε = {hoverStrain.toFixed(2)}%</span>
              <div className="flex flex-wrap items-center gap-4">
                {showBreakable && (
                  <span className="text-[#6D28D9]">
                    AIREBO: <strong>{hoveredBreak !== null ? `${hoveredBreak.toFixed(1)} GPa` : '—'}</strong>
                  </span>
                )}
                {showUnbreakable && (
                  <span className="text-[#475569]">
                    OPLS-AA: <strong>{hoveredUnbreak !== null ? `${hoveredUnbreak.toFixed(1)} GPa` : 'beyond range'}</strong>
                  </span>
                )}
              </div>
            </>
          ) : (
            <span className="text-[#6B687A]">Hover across the plot to compare AIREBO and OPLS-AA stress values at any strain.</span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px] tabular-nums">
          <div className="rounded border border-[#E5E3EC] bg-white px-2.5 py-2">
            <div className="text-[10px] text-[#6B687A]">Young&apos;s E (AIREBO / OPLS)</div>
            <div className="font-semibold text-[#111118]">
              {CNT_METRICS.breakable.youngsModulusGpa?.toFixed(0)} / {CNT_METRICS.unbreakable.youngsModulusGpa?.toFixed(0)} GPa
            </div>
          </div>
          <div className="rounded border border-[#E5E3EC] bg-white px-2.5 py-2">
            <div className="text-[10px] text-[#6B687A]">UTS (AIREBO)</div>
            <div className="font-semibold text-[#6D28D9]">
              {CNT_METRICS.breakable.utsGpa.toFixed(1)} GPa @ {CNT_METRICS.breakable.utsStrainPct.toFixed(1)}%
            </div>
          </div>
          <div className="rounded border border-[#E5E3EC] bg-white px-2.5 py-2">
            <div className="text-[10px] text-[#6B687A]">Rupture Strain</div>
            <div className="font-semibold text-[#B45309]">
              ~{CNT_METRICS.breakable.ruptureStrainPct?.toFixed(1)}% (AIREBO)
            </div>
          </div>
          <div className="rounded border border-[#E5E3EC] bg-white px-2.5 py-2">
            <div className="text-[10px] text-[#6B687A]">Toughness (AIREBO)</div>
            <div className="font-semibold text-[#0F766E]">
              {CNT_METRICS.breakable.toughnessGjM3.toFixed(1)} GJ/m³
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
