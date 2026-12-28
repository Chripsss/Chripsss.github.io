import React, { useMemo, useState } from 'react';
import {
  EIS_PRESSING_SERIES,
  EIS_PRESSURE_SERIES,
  type EisPoint,
  type EisSeries,
} from '../../data/datasets/eisData';

type ExperimentKey = 'pressing' | 'pressure';
type PlotMode = 'nyquist' | 'bode';

// Harmonious Nature Publications × Plasma Purple color map
const SERIES_COLOR_OVERRIDE: Record<string, string> = {
  smnp: '#6D28D9',
  sscp: '#0F766E',
  sshp: '#B45309',
  'smhp-5mpa': '#475569',
  'smhp-7mpa': '#0F766E',
  'smhp-8mpa': '#6D28D9',
  'smhp-10mpa': '#B45309',
};

const getColor = (s: EisSeries) => SERIES_COLOR_OVERRIDE[s.id] ?? s.color;

function formatFreq(f: number): string {
  if (f >= 1000) return `${(f / 1000).toFixed(f >= 10000 ? 1 : 2)} kHz`;
  return `${f.toFixed(f >= 10 ? 1 : 2)} Hz`;
}

export interface RhacEisChartProps {
  className?: string;
}

export const RhacEisChart: React.FC<RhacEisChartProps> = ({ className = '' }) => {
  const [experiment, setExperiment] = useState<ExperimentKey>('pressing');
  const [plotMode, setPlotMode] = useState<PlotMode>('nyquist');
  const [zoomLowZ, setZoomLowZ] = useState<boolean>(false);
  const [hiddenIds, setHiddenIds] = useState<Record<string, boolean>>({});
  const [hovered, setHovered] = useState<{ series: EisSeries; point: EisPoint } | null>(null);

  const seriesList = experiment === 'pressing' ? EIS_PRESSING_SERIES : EIS_PRESSURE_SERIES;
  const visibleSeries = useMemo(
    () => seriesList.filter((s) => !hiddenIds[s.id]),
    [seriesList, hiddenIds]
  );

  const toggleSeries = (id: string) => {
    setHiddenIds((prev) => ({ ...prev, [id]: !prev[id] }));
    setHovered(null);
  };

  // Layout constants
  const W = 760;
  const H = 370;
  const pad = { top: 24, right: 64, bottom: 50, left: 68 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  // Nyquist bounds
  const nyquistBounds = useMemo(() => {
    if (zoomLowZ) {
      return { xMin: 0, xMax: 15, yMin: 0, yMax: 15 };
    }
    let maxX = 1;
    let maxY = 1;
    const pool = visibleSeries.length > 0 ? visibleSeries : seriesList;
    for (const s of pool) {
      for (const p of s.points) {
        if (p.zRealOhm > maxX) maxX = p.zRealOhm;
        if (p.negZImagOhm > maxY) maxY = p.negZImagOhm;
      }
    }
    const nice = (v: number) => {
      if (v <= 20) return Math.ceil(v / 5) * 5;
      if (v <= 100) return Math.ceil(v / 20) * 20;
      if (v <= 500) return Math.ceil(v / 50) * 50;
      return Math.ceil(v / 100) * 100;
    };
    return { xMin: 0, xMax: nice(maxX * 1.05), yMin: 0, yMax: nice(maxY * 1.08) };
  }, [visibleSeries, seriesList, zoomLowZ]);

  // Bode bounds (1 Hz to 100 kHz)
  const bodeBounds = useMemo(() => {
    let minMag = Infinity;
    let maxMag = -Infinity;
    const pool = visibleSeries.length > 0 ? visibleSeries : seriesList;
    for (const s of pool) {
      for (const p of s.points) {
        if (p.zMagOhm > 0) {
          minMag = Math.min(minMag, p.zMagOhm);
          maxMag = Math.max(maxMag, p.zMagOhm);
        }
      }
    }
    const logMin = Number.isFinite(minMag) ? Math.floor(Math.log10(minMag * 0.8)) : -1;
    const logMax = Number.isFinite(maxMag) ? Math.ceil(Math.log10(maxMag * 1.2)) : 3;
    return { logFMin: 0, logFMax: 5, logZMin: Math.max(-2, logMin), logZMax: Math.min(4, logMax), phaseMin: -95, phaseMax: 15 };
  }, [visibleSeries, seriesList]);

  const mapNx = (x: number) => pad.left + ((x - nyquistBounds.xMin) / (nyquistBounds.xMax - nyquistBounds.xMin)) * plotW;
  const mapNy = (y: number) => pad.top + ((nyquistBounds.yMax - y) / (nyquistBounds.yMax - nyquistBounds.yMin)) * plotH;

  const mapBx = (freqHz: number) =>
    pad.left + ((Math.log10(Math.max(freqHz, 0.1)) - bodeBounds.logFMin) / (bodeBounds.logFMax - bodeBounds.logFMin)) * plotW;
  const mapBMagY = (mag: number) =>
    pad.top + ((bodeBounds.logZMax - Math.log10(Math.max(mag, 0.01))) / (bodeBounds.logZMax - bodeBounds.logZMin)) * plotH;
  const mapBPhaseY = (phaseDeg: number) =>
    pad.top + ((bodeBounds.phaseMax - phaseDeg) / (bodeBounds.phaseMax - bodeBounds.phaseMin)) * plotH;

  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const sy = ((e.clientY - rect.top) / rect.height) * H;
    if (sx < pad.left || sx > W - pad.right || sy < pad.top || sy > H - pad.bottom) {
      setHovered(null);
      return;
    }

    let bestDist = Infinity;
    let bestHit: { series: EisSeries; point: EisPoint } | null = null;

    for (const s of visibleSeries) {
      for (const p of s.points) {
        if (plotMode === 'nyquist') {
          if (p.zRealOhm > nyquistBounds.xMax * 1.02 || p.negZImagOhm > nyquistBounds.yMax * 1.02 || p.negZImagOhm < -nyquistBounds.yMax * 0.1) continue;
          const dx = mapNx(p.zRealOhm) - sx;
          const dy = mapNy(p.negZImagOhm) - sy;
          const d = dx * dx + dy * dy;
          if (d < bestDist) {
            bestDist = d;
            bestHit = { series: s, point: p };
          }
        } else {
          const dx = Math.abs(mapBx(p.freqHz) - sx);
          const dyMag = Math.abs(mapBMagY(p.zMagOhm) - sy);
          const dyPh = Math.abs(mapBPhaseY(p.phaseDeg) - sy);
          const d = dx * dx * 3 + Math.min(dyMag, dyPh) ** 2;
          if (d < bestDist) {
            bestDist = d;
            bestHit = { series: s, point: p };
          }
        }
      }
    }

    setHovered(bestHit);
  };

  // Generate ticks
  const nXTicks = Array.from({ length: 6 }, (_, i) => (nyquistBounds.xMax * i) / 5);
  const nYTicks = Array.from({ length: 6 }, (_, i) => (nyquistBounds.yMax * i) / 5);
  const bFTicks = [1, 10, 100, 1000, 10000, 100000];
  const bZTicks = Array.from(
    { length: bodeBounds.logZMax - bodeBounds.logZMin + 1 },
    (_, i) => Math.pow(10, bodeBounds.logZMin + i)
  );
  const bPTicks = [-90, -60, -30, 0];

  const activeInfo = hovered;

  return (
    <div className={`rounded-lg border border-[#E5E3EC] bg-white overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E5E3EC] bg-[#FAF9FC]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6D28D9]">
              Interactive EIS Explorer
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-white border border-[#DDD6FE] font-mono text-[10px] text-[#5B21B6]">
              L_HF – R₀ – (R_ct ∥ CPE_int) – CPE_DL
            </span>
          </div>
          <h4 className="font-serif text-base font-semibold text-[#111118] leading-tight mt-0.5">
            Electrochemical Impedance Spectroscopy · 1 Hz – 100 kHz (10 mV AC)
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-md border border-[#E5E3EC] bg-white p-0.5">
            {([
              { id: 'nyquist', label: 'Nyquist' },
              { id: 'bode', label: 'Bode' },
            ] as const).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setPlotMode(m.id);
                  setHovered(null);
                }}
                className={`px-2.5 py-1 rounded text-[11px] font-mono font-medium transition-colors ${
                  plotMode === m.id ? 'bg-[#6D28D9] text-white' : 'text-[#475569] hover:text-[#111118]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {plotMode === 'nyquist' && (
            <button
              type="button"
              onClick={() => setZoomLowZ((v) => !v)}
              className={`px-2.5 py-1.5 rounded border text-[11px] font-mono font-medium transition-colors ${
                zoomLowZ
                  ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#5B21B6]'
                  : 'bg-white border-[#E5E3EC] text-[#475569] hover:border-[#CBD5E1]'
              }`}
            >
              {zoomLowZ ? 'Zoom: 0–15 Ω' : 'Full Range'}
            </button>
          )}
        </div>
      </div>

      {/* Experiment Switcher + Series Toggle Pills */}
      <div className="px-4 py-2.5 border-b border-[#E5E3EC] bg-white flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex rounded-md border border-[#E5E3EC] bg-[#FAF9FC] p-0.5">
          <button
            type="button"
            onClick={() => {
              setExperiment('pressing');
              setHovered(null);
            }}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              experiment === 'pressing'
                ? 'bg-white text-[#111118] shadow-sm border border-[#E5E3EC]'
                : 'text-[#6B687A] hover:text-[#111118]'
            }`}
          >
            Pressing Protocols (SMNP / SSCP / SSHP)
          </button>
          <button
            type="button"
            onClick={() => {
              setExperiment('pressure');
              setHovered(null);
            }}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
              experiment === 'pressure'
                ? 'bg-white text-[#111118] shadow-sm border border-[#E5E3EC]'
                : 'text-[#6B687A] hover:text-[#111118]'
            }`}
          >
            Compaction Pressure (5–10 MPa)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {seriesList.map((s) => {
            const hidden = Boolean(hiddenIds[s.id]);
            const col = getColor(s);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSeries(s.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono transition-all ${
                  hidden
                    ? 'bg-white border-[#E5E3EC] text-[#94A3B8] line-through'
                    : 'bg-[#FAF9FC] border-[#E5E3EC] text-[#111118] hover:border-[#C4B5FD]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: hidden ? '#CBD5E1' : col }}
                />
                {s.id.toUpperCase().replace('SMHP-', '')}
              </button>
            );
          })}
        </div>
      </div>

      {/* SVG Plot */}
      <div className="px-3 pt-3 pb-2 bg-white">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto cursor-crosshair select-none"
          onMouseMove={handleSvgMouseMove}
          onMouseLeave={() => setHovered(null)}
          role="img"
          aria-label="RHAC Supercapacitor Electrochemical Impedance Spectroscopy chart"
        >
          <defs>
            <clipPath id="eis-plot-clip">
              <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
            </clipPath>
          </defs>

          {plotMode === 'nyquist' ? (
            <>
              {/* Grid */}
              {nXTicks.map((xv) => (
                <g key={`nx-${xv}`}>
                  <line x1={mapNx(xv)} y1={pad.top} x2={mapNx(xv)} y2={pad.top + plotH} stroke="#F1F0F6" strokeWidth={1} />
                  <text x={mapNx(xv)} y={pad.top + plotH + 18} textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                    {xv.toFixed(nyquistBounds.xMax <= 20 ? 0 : 0)}
                  </text>
                </g>
              ))}
              {nYTicks.map((yv) => (
                <g key={`ny-${yv}`}>
                  <line x1={pad.left} y1={mapNy(yv)} x2={W - pad.right} y2={mapNy(yv)} stroke="#F1F0F6" strokeWidth={1} />
                  <text x={pad.left - 8} y={mapNy(yv) + 3.5} textAnchor="end" fill="#475569" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                    {yv.toFixed(0)}
                  </text>
                </g>
              ))}

              {/* Curves */}
              <g clipPath="url(#eis-plot-clip)">
                {visibleSeries.map((s) => {
                  const col = getColor(s);
                  const d = s.points
                    .map((p, i) => `${i === 0 ? 'M' : 'L'}${mapNx(p.zRealOhm).toFixed(2)},${mapNy(p.negZImagOhm).toFixed(2)}`)
                    .join(' ');
                  return (
                    <g key={s.id}>
                      <path d={d} fill="none" stroke={col} strokeWidth={2.0} opacity={hovered && hovered.series.id !== s.id ? 0.35 : 0.95} />
                      {s.points
                        .filter((_, idx) => idx % 9 === 0)
                        .map((p, i) => (
                          <circle
                            key={i}
                            cx={mapNx(p.zRealOhm)}
                            cy={mapNy(p.negZImagOhm)}
                            r={2.4}
                            fill={col}
                            opacity={hovered && hovered.series.id !== s.id ? 0.3 : 0.85}
                          />
                        ))}
                    </g>
                  );
                })}

                {activeInfo && (
                  <g>
                    <line x1={mapNx(activeInfo.point.zRealOhm)} y1={pad.top} x2={mapNx(activeInfo.point.zRealOhm)} y2={pad.top + plotH} stroke="#6D28D9" strokeWidth={1} strokeDasharray="3 3" opacity={0.45} />
                    <line x1={pad.left} y1={mapNy(activeInfo.point.negZImagOhm)} x2={W - pad.right} y2={mapNy(activeInfo.point.negZImagOhm)} stroke="#6D28D9" strokeWidth={1} strokeDasharray="3 3" opacity={0.45} />
                    <circle cx={mapNx(activeInfo.point.zRealOhm)} cy={mapNy(activeInfo.point.negZImagOhm)} r={5.5} fill="#FFFFFF" stroke={getColor(activeInfo.series)} strokeWidth={2.5} />
                  </g>
                )}
              </g>

              {/* Axis labels */}
              <text x={pad.left + plotW / 2} y={H - 12} textAnchor="middle" fill="#111118" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight={600}>
                Real Impedance, Z′ (Ω)
              </text>
              <text x={18} y={pad.top + plotH / 2} textAnchor="middle" fill="#111118" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight={600} transform={`rotate(-90 18 ${pad.top + plotH / 2})`}>
                −Imaginary Impedance, −Z″ (Ω)
              </text>
            </>
          ) : (
            <>
              {/* Bode Grid */}
              {bFTicks.map((fv) => (
                <g key={`bf-${fv}`}>
                  <line x1={mapBx(fv)} y1={pad.top} x2={mapBx(fv)} y2={pad.top + plotH} stroke="#F1F0F6" strokeWidth={1} />
                  <text x={mapBx(fv)} y={pad.top + plotH + 18} textAnchor="middle" fill="#475569" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                    {fv >= 1000 ? `${fv / 1000}k` : fv}
                  </text>
                </g>
              ))}
              {bZTicks.map((zv) => (
                <g key={`bz-${zv}`}>
                  <line x1={pad.left} y1={mapBMagY(zv)} x2={W - pad.right} y2={mapBMagY(zv)} stroke="#F1F0F6" strokeWidth={1} />
                  <text x={pad.left - 8} y={mapBMagY(zv) + 3.5} textAnchor="end" fill="#111118" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    {zv >= 1 ? zv.toFixed(0) : zv.toFixed(2)}
                  </text>
                </g>
              ))}
              {bPTicks.map((pv) => (
                <g key={`bp-${pv}`}>
                  <text x={W - pad.right + 8} y={mapBPhaseY(pv) + 3.5} textAnchor="start" fill="#6B687A" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    {pv}°
                  </text>
                </g>
              ))}

              {/* Bode Curves (solid |Z|, dashed phase) */}
              <g clipPath="url(#eis-plot-clip)">
                {visibleSeries.map((s) => {
                  const col = getColor(s);
                  const dMag = s.points
                    .map((p, i) => `${i === 0 ? 'M' : 'L'}${mapBx(p.freqHz).toFixed(2)},${mapBMagY(p.zMagOhm).toFixed(2)}`)
                    .join(' ');
                  const dPh = s.points
                    .map((p, i) => `${i === 0 ? 'M' : 'L'}${mapBx(p.freqHz).toFixed(2)},${mapBPhaseY(p.phaseDeg).toFixed(2)}`)
                    .join(' ');
                  const dimmed = hovered && hovered.series.id !== s.id;
                  return (
                    <g key={s.id} opacity={dimmed ? 0.3 : 0.95}>
                      <path d={dMag} fill="none" stroke={col} strokeWidth={2.0} />
                      <path d={dPh} fill="none" stroke={col} strokeWidth={1.6} strokeDasharray="5 3" opacity={0.85} />
                    </g>
                  );
                })}

                {activeInfo && (
                  <g>
                    <line x1={mapBx(activeInfo.point.freqHz)} y1={pad.top} x2={mapBx(activeInfo.point.freqHz)} y2={pad.top + plotH} stroke="#6D28D9" strokeWidth={1} strokeDasharray="3 3" opacity={0.55} />
                    <circle cx={mapBx(activeInfo.point.freqHz)} cy={mapBMagY(activeInfo.point.zMagOhm)} r={4.5} fill="#FFFFFF" stroke={getColor(activeInfo.series)} strokeWidth={2.2} />
                    <circle cx={mapBx(activeInfo.point.freqHz)} cy={mapBPhaseY(activeInfo.point.phaseDeg)} r={4} fill={getColor(activeInfo.series)} />
                  </g>
                )}
              </g>

              {/* Legend note inside Bode */}
              <g transform={`translate(${pad.left + 10}, ${pad.top + 10})`}>
                <line x1={0} y1={4} x2={16} y2={4} stroke="#111118" strokeWidth={2} />
                <text x={20} y={7} fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#111118">|Z| (left)</text>
                <line x1={86} y1={4} x2={102} y2={4} stroke="#6B687A" strokeWidth={1.6} strokeDasharray="4 2" />
                <text x={106} y={7} fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#6B687A">Phase θ (right)</text>
              </g>

              <text x={pad.left + plotW / 2} y={H - 12} textAnchor="middle" fill="#111118" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight={600}>
                Frequency, f (Hz, logarithmic)
              </text>
              <text x={18} y={pad.top + plotH / 2} textAnchor="middle" fill="#111118" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight={600} transform={`rotate(-90 18 ${pad.top + plotH / 2})`}>
                Impedance Magnitude, |Z| (Ω)
              </text>
              <text x={W - 14} y={pad.top + plotH / 2} textAnchor="middle" fill="#6B687A" fontSize="11" fontFamily="Inter, sans-serif" fontWeight={600} transform={`rotate(90 ${W - 14} ${pad.top + plotH / 2})`}>
                Phase Angle, θ (°)
              </text>
            </>
          )}

          {/* Crisp axes frame */}
          <rect x={pad.left} y={pad.top} width={plotW} height={plotH} fill="none" stroke="#111118" strokeWidth={1.15} />
        </svg>
      </div>

      {/* Live Crosshair Readout + Summary Table */}
      <div className="px-4 py-3 border-t border-[#E5E3EC] bg-[#FAF9FC] space-y-2.5">
        {activeInfo ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#DDD6FE] bg-white px-3 py-2 font-mono text-xs tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#111118]">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getColor(activeInfo.series) }} />
              {activeInfo.series.label}
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
              <span className="text-[#6B687A]">f = <strong className="text-[#111118]">{formatFreq(activeInfo.point.freqHz)}</strong></span>
              <span className="text-[#6B687A]">Z′ = <strong className="text-[#111118]">{activeInfo.point.zRealOhm.toFixed(2)} Ω</strong></span>
              <span className="text-[#6B687A]">−Z″ = <strong className="text-[#6D28D9]">{activeInfo.point.negZImagOhm.toFixed(2)} Ω</strong></span>
              <span className="text-[#6B687A]">|Z| = <strong className="text-[#0F766E]">{activeInfo.point.zMagOhm.toFixed(2)} Ω</strong></span>
              <span className="text-[#6B687A]">θ = <strong className="text-[#B45309]">{activeInfo.point.phaseDeg.toFixed(1)}°</strong></span>
            </div>
          </div>
        ) : (
          <div className="text-[11px] font-mono text-[#6B687A]">
            Hover over any curve to inspect exact frequency, Z′, −Z″, |Z|, and phase angle.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 font-mono text-[11px] tabular-nums">
          {seriesList.map((s) => (
            <div key={s.id} className="rounded border border-[#E5E3EC] bg-white px-2.5 py-2 flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#111118] truncate">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: getColor(s) }} />
                <span className="truncate">{s.label}</span>
              </div>
              <div className="flex justify-between text-[#6B687A]">
                <span>R_s @ 100kHz</span>
                <strong className="text-[#111118]">{s.stats.rsAt100kHzOhm.toFixed(2)} Ω</strong>
              </div>
              <div className="flex justify-between text-[#6B687A]">
                <span>Min Phase</span>
                <strong className="text-[#0F766E]">{s.stats.minPhaseDeg.toFixed(1)}°</strong>
              </div>
            </div>
          ))}
        </div>

        {experiment === 'pressure' && (
          <p className="text-[11px] text-[#6B687A]">
            Note: In the verified IA-100 dataset, <strong className="text-[#373545]">SMHP 5 MPa</strong> was exported in mΩ (properly scaled ×10⁻³) and exhibits low-resistance near-ohmic response (~0.79 Ω at 1 Hz), whereas 7–10 MPa curves display strongly capacitive vertical tails.
          </p>
        )}
      </div>
    </div>
  );
};
