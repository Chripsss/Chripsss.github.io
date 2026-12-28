// Verified dataset from UTRIP 2026 Final Report:
// "Modulating Electrical Transport in Magnetron Sputtered Ta-Doped Anatase
// TiO2 Polycrystalline Thin Films via Oxygen Partial Pressure Optimization"
// Sources:
//   - Personal Research/UTRIP 2026 Christian A Keintjem Report.docx
//   - Personal Research/UTRIP 2026 Christian A Keintjem Report.pdf
//   - Figure 7 embedded data table (visually verified directly from word/media/image7.png)
//
// IMPORTANT PROVENANCE NOTE:
//   Every data point's exact resistivity comes from the embedded table inside Figure 7.
//   At f(O2) = 0.00%, the Figure 7 table & plotted red marker report 1.670e-2 Ohm*cm,
//   whereas the report body text on p.4 states 2.850e-2 Ohm*cm (reported transparently below).
//   At f(O2) = 0.80%, the value (1.190e-2 Ohm*cm) appears in the Figure 7 table & plot
//   but is omitted from the narrative text.
//   Sheet resistance (derivedSheetResistanceOhmSq = rho / d) is computed using the
//   XRR-fitted thickness d = 106.0 nm (1.06e-5 cm) and flagged as derived, not raw-tabulated.

export type TtoProvenance =
  | 'exact_text_and_figure_table'
  | 'exact_figure_table_text_discrepancy'
  | 'exact_figure_table_only';

export type TtoRegimeId = 'reducing' | 'optimal' | 'over-oxidized';

export interface TtoDataPoint {
  fO2Pct: number;
  resistivityOhmCm: number;
  resistivityMOhmCm: number;
  derivedSheetResistanceOhmSq: number;
  regime: TtoRegimeId;
  phaseSummary: string;
  provenance: TtoProvenance;
  note?: string;
}

export interface TtoRegime {
  id: TtoRegimeId;
  label: string;
  rangeLabel: string;
  fO2MinPct: number;
  fO2MaxPct: number;
  color: string;
  dominantMechanism: string;
  defectNotation: string;
  summary: string;
}

export const TTO_METADATA = {
  material: 'Ti0.94Ta0.06O2 (TTO)',
  substrate: 'Amorphous soda-lime glass (5.0 × 5.0 × 0.5 mm³)',
  hostLab: 'Hitosugi Solid-State Chemistry Laboratory, University of Tokyo (UTRIP 2026)',
  mentors: [
    'Prof. Taro Hitosugi',
    'Assoc. Prof. Dr. Tomohito Sudare',
    'Asst. Prof. Dr. Augie Atqa',
  ],
  depositionMethod: 'RF magnetron sputtering (100 W, 13.56 MHz, 0.50 Pa, base < 2.0 × 10⁻⁴ Pa)',
  target: 'Sintered Ti0.94Ta0.06O2 ceramic target (5 cm dia., 5 mm thick)',
  annealing: 'Post-deposition high-vacuum thermal annealing at 500 °C (10 °C/min, 10–30 min, < 2.0 × 10⁻⁴ Pa)',
  asDepositedResistivityNote: 'Amorphous, electrically insulating (> 10⁵ Ω·cm) prior to annealing',
  thicknessNm: 106.0,
  thicknessUncertaintyNm: 1.1,
  roughnessNmMax: 1.4,
  massDensityGCm3: 3.88,
  measurementTempK: 298,
  contacts: 'Four-terminal van der Pauw (In/Al ohmic corner contacts)',
  xrdMethod: 'GI-XRD (Bruker D8 Discover, Cu Kα1, λ = 1.5406 Å, 40 kV, 40 mA, α = 0.80°)',
  anatase101TwoThetaDeg: 25.32,
  anatase101FwhmDegRange: [0.32, 0.38] as [number, number],
  scherrerGrainSizeNmRange: [26, 32] as [number, number],
  anataseIndexedPeaksDeg: [25.32, 37.84, 48.08, 53.92, 55.10, 62.74],
  rutile110PeakAtZeroFO2Deg: 27.42,
  ramanSystem: 'Confocal micro-Raman (JASCO RMP-510)',
  ramanDominantEg1Cm1: 144.2,
  globalMinFO2Pct: 0.2,
  globalMinResistivityOhmCm: 2.418e-3,
  sourceNote:
    'Values taken directly from the embedded table inside Figure 7 of UTRIP 2026 Report (word/media/image7.png). Body text on p.4 reports 2.850e-2 Ω·cm at f(O2)=0.00%, which conflicts with 1.670e-2 Ω·cm plotted and tabulated in Figure 7. Note also Section 2.1 refers to "six designated values" while listing five conditions (0.00, 0.20, 0.60, 0.80, 0.95%).',
} as const;

export const TTO_REGIMES: TtoRegime[] = [
  {
    id: 'reducing',
    label: 'Strongly Reducing',
    rangeLabel: 'f(O₂) = 0.00%',
    fO2MinPct: 0,
    fO2MaxPct: 0.1,
    color: '#f97316',
    dominantMechanism: 'Mixed anatase + secondary rutile phase & structural disorder',
    defectNotation: 'V_O•• (high density) + rutile (110) nucleation',
    summary:
      'Pure Ar sputtering creates severe oxygen sub-stoichiometry, destabilizing corner-sharing anatase octahedra and inducing minor rutile (110) precipitation at ~27.42°. Inter-phase grain boundary barriers and deep traps scatter electrons and raise resistivity.',
  },
  {
    id: 'optimal',
    label: 'Optimal Donor Activation',
    rangeLabel: 'f(O₂) = 0.20%',
    fO2MinPct: 0.1,
    fO2MaxPct: 0.4,
    color: '#10b981',
    dominantMechanism: 'Phase-pure anatase with balanced Ta⁵⁺ + Vₒ•• donation',
    defectNotation: 'Ta_Ti• + e′ (shallow E_d < 10 meV)',
    summary:
      'Introducing 0.20% O₂ fully suppresses rutile phase segregation while keeping oxygen chemical potential low enough to avoid interstitial oxygen traps. Global minimum bulk resistivity ρ = 2.418 × 10⁻³ Ω·cm (derived Rs ≈ 228.1 Ω/sq at 106 nm).',
  },
  {
    id: 'over-oxidized',
    label: 'Over-Oxidized Trapping',
    rangeLabel: 'f(O₂) ≥ 0.60%',
    fO2MinPct: 0.4,
    fO2MaxPct: 1.0,
    color: '#ef4444',
    dominantMechanism: 'Carrier compensation by interstitial oxygen acceptors',
    defectNotation: 'O_i″ & neutral Ta_Ti•–O_i″ defect clusters',
    summary:
      'Above 0.60% O₂, excess oxygen occupies interstitial sites and traps free electrons from the Ti 3d conduction band, forming localized acceptor states and ionized impurity scattering centers that drive resistivity steadily upward.',
  },
];

// Film thickness d = 106.0 nm = 1.06e-5 cm
const D_CM = 106.0e-7;

export const TTO_RESISTIVITY_DATA: TtoDataPoint[] = [
  {
    fO2Pct: 0.0,
    resistivityOhmCm: 1.67e-2,
    resistivityMOhmCm: 16.7,
    derivedSheetResistanceOhmSq: Number((1.67e-2 / D_CM).toFixed(1)),
    regime: 'reducing',
    phaseSummary: 'Anatase + minor rutile (110) at ~27.42°',
    provenance: 'exact_figure_table_text_discrepancy',
    note: 'Figure 7 table & plotted point show 1.670×10⁻² Ω·cm; narrative prose on p.4 states 2.850×10⁻² Ω·cm.',
  },
  {
    fO2Pct: 0.2,
    resistivityOhmCm: 2.418e-3,
    resistivityMOhmCm: 2.418,
    derivedSheetResistanceOhmSq: Number((2.418e-3 / D_CM).toFixed(1)),
    regime: 'optimal',
    phaseSummary: 'Phase-pure polycrystalline anatase',
    provenance: 'exact_text_and_figure_table',
    note: 'Global minimum bulk resistivity; prose prints unit typo Ωcm⁻¹ (true unit Ω·cm).',
  },
  {
    fO2Pct: 0.6,
    resistivityOhmCm: 9.745e-3,
    resistivityMOhmCm: 9.745,
    derivedSheetResistanceOhmSq: Number((9.745e-3 / D_CM).toFixed(1)),
    regime: 'over-oxidized',
    phaseSummary: 'Phase-pure polycrystalline anatase',
    provenance: 'exact_text_and_figure_table',
  },
  {
    fO2Pct: 0.8,
    resistivityOhmCm: 1.19e-2,
    resistivityMOhmCm: 11.9,
    derivedSheetResistanceOhmSq: Number((1.19e-2 / D_CM).toFixed(1)),
    regime: 'over-oxidized',
    phaseSummary: 'Phase-pure polycrystalline anatase',
    provenance: 'exact_figure_table_only',
    note: 'Read directly from the embedded data table in Figure 7 (not stated individually in report prose).',
  },
  {
    fO2Pct: 0.95,
    resistivityOhmCm: 1.254e-2,
    resistivityMOhmCm: 12.54,
    derivedSheetResistanceOhmSq: Number((1.254e-2 / D_CM).toFixed(1)),
    regime: 'over-oxidized',
    phaseSummary: 'Phase-pure polycrystalline anatase',
    provenance: 'exact_text_and_figure_table',
  },
];
