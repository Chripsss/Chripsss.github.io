import React, { useMemo, useState } from 'react';
import {
  CU_COMPRESSION_DATA,
  CU_METRICS,
  CU_STIFFNESS_LABELS,
  CU_STIFFNESS_MATRIX,
  CU_STRAIN_LABELS,
  CU_TENSION_DATA,
  type CuStressStrainPoint,
} from '../../data/datasets/cuData';
import { CheckCircle2 } from 'lucide-react';

type ViewMode = 'combined' | 'tensile-focus';

function interpolateAt(pts: CuStressStrainPoint[], strain: number): number | null {
  if (pts.length === 0) return null;
  if (strain < pts[0].strainPct || strain > pts[pts.length - 1].strainPct) return null;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (strain >= a.strainPct && strain <= b.strainPct) {
      const span = b.strainPct - a.strainPct;
      if (span < 1e-6) return a.stressGpa;
      return a.stressGpa + ((strain - a.strainPct) / span) * (b.stressGpa - a.stressGpa);
    }
  }
  return null;
}

export const FccCopperChart: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('tensile-focus');
  const [showTension, setShowTension] = useState(true);
  const [showCompression, setShowCompression] = useState(true);
  const [hoverStrain, setHoverStrain] = useState<number | null>(null);

  const W = 760;
  const H = 330;
  const pad = { top: 28, right: 26, bottom: 44, left: 64 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const domain = useMemo(() => {
    if (viewMode === 'combined') {
      return { xMin: -52, xMax: 52, yMin: -420, yMax: 45, xTicks: [-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50], yTicks: [-400, -300, -200, -100, 0, 40] };
    }
    return { xMin: -16, xMax: 36, yMin: -42, yMax: 20, xTicks: [-15, -10, -5, 0, 5, 10, 15, 20, 25, 30, 35], yTicks: [-40, -30, -20, -10, 0, 10, 20] };
  }, [viewMode]);

  const mapX = (s: number) => pad.left + ((s - domain.xMin) / (domain.xMax - domain.xMin)) * plotW;
  const mapY = (v: number) => pad.top + ((domain.yMax - v) / (domain.yMax - domain.yMin)) * plotH;

  const tenVisible = useMemo(
    () => CU_TENSION_DATA.filter((p) => p.strainPct >= domain.xMin && p.strainPct <= domain.xMax),
    [domain]
  );
  const compVisible = useMemo(
    () => CU_COMPRESSION_DATA.filter((p) => p.strainPct >= domain.xMin && p.strainPct <= domain.xMax),
    [domain]
  );

  const buildPath = (pts: CuStressStrainPoint[]) => {
    if (pts.length === 0) return '';
    return pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${mapX(p.strainPct).toFixed(1)},${mapY(p.stressGpa).toFixed(1)}`)
      .join(' ');
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPx = ((e.clientX - rect.left) / rect.width) * W;
    if (xPx < pad.left || xPx > W - pad.right) {
      setHoverStrain(null);
      return;
    }
    const rawS = domain.xMin + ((xPx - pad.left) / plotW) * (domain.xMax - domain.xMin);
    setHoverStrain(Math.round(rawS * 5) / 5);
  };

  const hoverTen = hoverStrain !== null && showTension ? interpolateAt(CU_TENSION_DATA, hoverStrain) : null;
  const hoverComp = hoverStrain !== null && showCompression ? interpolateAt(CU_COMPRESSION_DATA, hoverStrain) : null;

  return (
    <div className="rounded-lg border border-[#E5E3EC] bg-white overflow-hidden shadow-sm">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E5E3EC] bg-[#FAF9FC]">
        <div>
          <h4 className="font-serif text-base font-semibold text-[#111118]">
            Uniaxial-Strain Stress–Strain &amp; Elastic Tensor (FCC Cu · 300 K)
          </h4>
          <p className="font-mono text-[10.5px] text-[#6B687A] mt-0.5">
            {CU_METRICS.system} · {CU_METRICS.potential} · ε̇ = {CU_METRICS.strainRateSInv}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('tensile-focus')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
              viewMode === 'tensile-focus'
                ? 'bg-[#6D28D9] border-[#6D28D9] text-white'
                : 'bg-white border-[#E5E3EC] text-[#373545] hover:border-[#6D28D9]'
            }`}
          >
            Tensile &amp; Elastic Focus
          </button>
          <button
            type="button"
            onClick={() => setViewMode('combined')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
              viewMode === 'combined'
                ? 'bg-[#6D28D9] border-[#6D28D9] text-white'
                : 'bg-white border-[#E5E3EC] text-[#373545] hover:border-[#6D28D9]'
            }`}
          >
            Combined (±50%)
          </button>
        </div>
      </div>

      {/* Series toggles & readout strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 border-b border-[#E5E3EC] bg-white text-[11.5px]">
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showTension}
              onChange={(e) => setShowTension(e.target.checked)}
              className="accent-[#6D28D9]"
            />
            <span className="w-3 h-0.5 bg-[#6D28D9] inline-block" />
            <span className="font-medium text-[#111118]">Tension (0 → +50%)</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showCompression}
              onChange={(e) => setShowCompression(e.target.checked)}
              className="accent-[#B45309]"
            />
            <span className="w-3 h-0.5 bg-[#B45309] inline-block" />
            <span className="font-medium text-[#111118]">Compression (−50% → 0)</span>
          </label>
        </div>

        <div className="font-mono text-[11px] tabular-nums text-[#373545]">
          {hoverStrain !== null ? (
            <>
              <span className="text-[#6B687A] mr-2">ε = {hoverStrain > 0 ? `+${hoverStrain.toFixed(1)}` : hoverStrain.toFixed(1)}%</span>
              {hoverTen !== null && (
                <span className="text-[#6D28D9] font-semibold mr-2">T: {hoverTen.toFixed(2)} GPa</span>
              )}
              {hoverComp !== null && (
                <span className="text-[#B45309] font-semibold">C: {hoverComp.toFixed(2)} GPa</span>
              )}
            </>
          ) : (
            <span className="text-[#6B687A]">Hover plot for exact strain &amp; stress</span>
          )}
        </div>
      </div>

      {/* Responsive SVG Plot */}
      <div className="px-3 pt-2 pb-1 bg-white">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Bulk FCC copper tensile and compressive stress-strain curve"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverStrain(null)}
        >
          {/* Clip area */}
          <defs>
            <clipPath id="cu-plot-clip">
              <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
            </clipPath>
          </defs>

          {/* Horizontal gridlines */}
          {domain.yTicks.map((yt) => {
            const y = mapY(yt);
            return (
              <g key={`y-${yt}`}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={W - pad.right}
                  y2={y}
                  stroke={yt === 0 ? '#94A3B8' : '#E5E3EC'}
                  strokeWidth={yt === 0 ? 1.2 : 1}
                  strokeDasharray={yt === 0 ? undefined : '3 3'}
                />
                <text
                  x={pad.left - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#475569"
                >
                  {yt}
                </text>
              </g>
            );
          })}

          {/* Vertical gridlines */}
          {domain.xTicks.map((xt) => {
            const x = mapX(xt);
            return (
              <g key={`x-${xt}`}>
                <line
                  x1={x}
                  y1={pad.top}
                  x2={x}
                  y2={H - pad.bottom}
                  stroke={xt === 0 ? '#94A3B8' : '#ECEAF3'}
                  strokeWidth={xt === 0 ? 1.2 : 1}
                />
                <text
                  x={x}
                  y={H - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#475569"
                >
                  {xt}%
                </text>
              </g>
            );
          })}

          {/* Axis labels */}
          <text
            x={pad.left + plotW / 2}
            y={H - 8}
            textAnchor="middle"
            fontSize="11"
            fontFamily="Inter, sans-serif"
            fontWeight={600}
            fill="#111118"
          >
            Engineering Strain, ε (%)
          </text>
          <text
            transform={`translate(18, ${pad.top + plotH / 2}) rotate(-90)`}
            textAnchor="middle"
            fontSize="11"
            fontFamily="Inter, sans-serif"
            fontWeight={600}
            fill="#111118"
          >
            Axial Stress, σ_zz (GPa)
          </text>

          {/* Clipped Curves & Markers */}
          <g clipPath="url(#cu-plot-clip)">
            {showCompression && compVisible.length > 1 && (
              <path
                d={buildPath(compVisible)}
                fill="none"
                stroke="#B45309"
                strokeWidth={2.2}
                strokeLinejoin="round"
              />
            )}
            {showTension && tenVisible.length > 1 && (
              <path
                d={buildPath(tenVisible)}
                fill="none"
                stroke="#6D28D9"
                strokeWidth={2.3}
                strokeLinejoin="round"
              />
            )}

            {/* Tensile peak marker */}
            {showTension && (
              <g>
                <circle
                  cx={mapX(CU_METRICS.tensilePeakStrainPct)}
                  cy={mapY(CU_METRICS.tensilePeakGpa)}
                  r={4.5}
                  fill="#6D28D9"
                  stroke="#FFFFFF"
                  strokeWidth={1.5}
                />
                <text
                  x={mapX(CU_METRICS.tensilePeakStrainPct)}
                  y={mapY(CU_METRICS.tensilePeakGpa) - 9}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={600}
                  fill="#5B21B6"
                >
                  Peak 15.75 GPa @ 19.1%
                </text>
              </g>
            )}

            {/* Compression instability callouts in combined view */}
            {viewMode === 'combined' && showCompression && (
              <>
                <line
                  x1={mapX(-32)}
                  y1={pad.top}
                  x2={mapX(-32)}
                  y2={H - pad.bottom}
                  stroke="#B45309"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  opacity={0.5}
                />
                <text
                  x={mapX(-32) + 4}
                  y={pad.top + 14}
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#92400E"
                >
                  Sym. break (−32%)
                </text>
                <circle
                  cx={mapX(-45.2)}
                  cy={mapY(-308)}
                  r={3.5}
                  fill="#B45309"
                  stroke="#FFFFFF"
                  strokeWidth={1.2}
                />
                <text
                  x={mapX(-45.2) + 8}
                  y={mapY(-308) + 3}
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#92400E"
                >
                  Kink (−45.2%)
                </text>
              </>
            )}

            {/* Hover crosshair */}
            {hoverStrain !== null && (
              <>
                <line
                  x1={mapX(hoverStrain)}
                  y1={pad.top}
                  x2={mapX(hoverStrain)}
                  y2={H - pad.bottom}
                  stroke="#6D28D9"
                  strokeWidth={1}
                  strokeDasharray="2 2"
                  opacity={0.65}
                />
                {hoverTen !== null && (
                  <circle
                    cx={mapX(hoverStrain)}
                    cy={mapY(hoverTen)}
                    r={4}
                    fill="#6D28D9"
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                )}
                {hoverComp !== null && (
                  <circle
                    cx={mapX(hoverStrain)}
                    cy={mapY(hoverComp)}
                    r={4}
                    fill="#B45309"
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                )}
              </>
            )}
          </g>

          {/* Plot frame */}
          <rect
            x={pad.left}
            y={pad.top}
            width={plotW}
            height={plotH}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth={1}
          />
        </svg>
      </div>

      {/* 6×6 Stiffness Tensor & Born Stability Strip */}
      <div className="border-t border-[#E5E3EC] bg-[#FAF9FC] p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 overflow-x-auto">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6D28D9]">
              6×6 Cubic Stiffness Matrix Cᵢⱼ (GPa · ±0.2%–0.8% Voigt Scan)
            </span>
          </div>
          <table className="w-full min-w-[380px] border-collapse font-mono text-[10.5px] tabular-nums bg-white border border-[#E5E3EC]">
            <thead>
              <tr className="bg-[#F5F3FF] text-[#475569]">
                <th className="p-1.5 border border-[#E5E3EC] text-left font-medium"></th>
                {CU_STRAIN_LABELS.map((lbl) => (
                  <th key={lbl} className="p-1.5 border border-[#E5E3EC] text-center font-semibold">
                    {lbl}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CU_STIFFNESS_MATRIX.map((row, ri) => (
                <tr key={ri}>
                  <td className="p-1.5 border border-[#E5E3EC] font-semibold text-[#475569] bg-[#FAF9FC]">
                    {CU_STIFFNESS_LABELS[ri]}
                  </td>
                  {row.map((val, ci) => {
                    const isDiag = ri === ci;
                    const isOffC12 = ri < 3 && ci < 3 && ri !== ci;
                    return (
                      <td
                        key={ci}
                        className={`p-1.5 border border-[#E5E3EC] text-center ${
                          isDiag
                            ? 'bg-violet-50 font-semibold text-[#5B21B6]'
                            : isOffC12
                            ? 'bg-slate-50 font-medium text-[#111118]'
                            : 'text-[#94A3B8]'
                        }`}
                      >
                        {val === 0 ? '0' : val.toFixed(1)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 font-mono tabular-nums">
          <div className="rounded border border-[#E5E3EC] bg-white p-2.5">
            <div className="text-[9.5px] text-[#6B687A] uppercase">Bulk / Hill E</div>
            <div className="text-xs font-semibold text-[#111118] mt-0.5">
              B = {CU_METRICS.bulkModulusGpa.toFixed(1)} · E<sub>H</sub> = {CU_METRICS.youngsHillGpa.toFixed(1)} GPa
            </div>
          </div>
          <div className="rounded border border-[#E5E3EC] bg-white p-2.5">
            <div className="text-[9.5px] text-[#6B687A] uppercase">Zener Anisotropy</div>
            <div className="text-xs font-semibold text-[#6D28D9] mt-0.5">
              A = {CU_METRICS.zenerAnisotropy.toFixed(2)} · E<sub>[100]</sub> = {CU_METRICS.youngs100Gpa} GPa
            </div>
          </div>
          <div className="rounded border border-[#E5E3EC] bg-white p-2.5">
            <div className="text-[9.5px] text-[#6B687A] uppercase">Cauchy Pressure</div>
            <div className="text-xs font-semibold text-[#0F766E] mt-0.5">
              C<sub>12</sub>−C<sub>44</sub> = +{CU_METRICS.cauchyPressureGpa.toFixed(1)} GPa
            </div>
          </div>
          <div className="rounded border border-emerald-200 bg-emerald-50 p-2.5">
            <div className="flex items-center gap-1 text-[9.5px] text-emerald-800 font-semibold uppercase">
              <CheckCircle2 className="w-3 h-3" /> Born Stable
            </div>
            <div className="text-[10.5px] text-emerald-900 mt-0.5">
              C<sub>11</sub>−C<sub>12</sub> = {CU_METRICS.bornC11MinusC12Gpa.toFixed(1)} &gt; 0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
