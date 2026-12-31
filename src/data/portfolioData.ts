import type {
  CadAssemblyItem,
  CadGalleryItem,
  CadHighlightItem,
  CommitteePositionItem,
  FlagshipProject,
  HeroSlide,
  HonorItem,
  ProfileInfo,
  PublicationItem,
  RapidCadShowcaseData,
  SecondaryProject,
  ThermotalkersShowcaseData,
} from '../types/portfolio';

export const PROFILE_INFO: ProfileInfo = {
  name: 'Christian Abhipraya Keintjem',
  email: 'christian.keintjem04@gmail.com',
  phone: '+62 81284111694',
  location: 'Jakarta, Indonesia',
  githubUrl: 'https://github.com/Chripsss',
  linkedinUrl: 'https://www.linkedin.com/in/christian-keintjem-73a191243/',
  portraitSrc: './media/christian-portrait.webp?v=3',
  heroKicker: 'B.S. Mechanical Engineering · Double Degree (UA × SU)',
  heroRole:
    'The University of Arizona & Sampoerna University · Solid-State Materials & Electrochemical Interfaces',
  heroThesis:
    'Investigating how atomic-scale defect chemistry, electrode–collector interfaces, and custom instrumentation govern electronic transport and sustainable energy storage — from UHV magnetron-sputtered oxides at the University of Tokyo to fluorine-free biomass supercapacitors and reactive molecular dynamics.',
  education: [
    {
      institution: 'The University of Arizona & Sampoerna University',
      degree: 'B.S. Mechanical Engineering (Double-Degree Program)',
      period: 'Fall 2024 – Expected 2028',
      gpa: '3.80 / 4.00',
      highlights: [
        'Fall 2026 semester GPA: 4.00 / 4.00 (7/7 A grades across 19 credits; 3.80 / 4.00 cumulative verified on official December 2026 transcript).',
        'Special Group Scholarship recipient on entry; 97 total earned credits (94 SU graded + 3 transfer Pass).',
        'Coursework highlights: Fundamentals of Materials for Engineers (A), Mechanical Behavior of Engineering Materials (A), Instrumentation Lab (A), Engineering Analysis (A), Fluid Mechanics (A), Technical Writing (A).',
        'Teaching & Leadership: Laboratory Assistant for General Chemistry I Lab & General Physics II Lab, Sept 2026 – Ongoing; President, IMechE SU Student Chapter (2025–2026).',
      ],
    },
    {
      institution: 'The University of Tokyo (UTRIP 2026)',
      degree: 'Visiting Research Intern · Hitosugi Solid-State Chemistry Laboratory',
      period: 'June 2026 – August 2026',
      gpa: '1 of 16',
      highlights: [
        'Selected from 3,000+ global applicants for the University of Tokyo Research Internship Program.',
        'Independently operated UHV RF magnetron sputtering, vacuum annealing, GI-XRD, XRR, micro-Raman, and automated 4-point Van der Pauw transport characterization.',
      ],
    },
    {
      institution: 'Institute of Science Tokyo (BESTS Exchange)',
      degree: 'International Exchange Research Program · Sustainable Technology',
      period: 'September 2025 – October 2025',
      gpa: 'Best Student',
      highlights: [
        'Awarded "Best Participant / Best Student Award" under Dr. Eng. Ir. Farid Triawan for biomass-derived electrode engineering.',
      ],
    },
  ],
  skills: [
    {
      category: 'Thin Films & Synthesis',
      items: [
        'UHV RF Magnetron Sputtering',
        'Post-Deposition Vacuum Annealing',
        'Wet-Chemical Acid Etching',
        'Doctor-Blade Casting',
        'Hydraulic Hot-Press Consolidation',
      ],
    },
    {
      category: 'Characterization',
      items: [
        'GI-XRD & XRR Fitting',
        'Broadband EIS (1 Hz–100 kHz)',
        '4-Point Van der Pauw Transport',
        'Micro-Raman Spectroscopy',
        'AFM & Reflected-Light Microscopy',
        'Spectrophotometry',
      ],
    },
    {
      category: 'Simulation & Analysis',
      items: [
        'LAMMPS Atomistic MD (AIREBO / OPLS-AA / EAM / SW)',
        'OVITO Visualization',
        'Kröger–Vink Defect Modeling',
        'SPICE / Monte Carlo Stability',
        'Python (NumPy / SciPy)',
        'MATLAB',
      ],
    },
    {
      category: 'Instrumentation & Embedded',
      items: [
        'STM32F411 / ESP32 / Arduino',
        'Analog Front-End Design',
        '16-bit DAC / 24-bit ADC (SPI)',
        'C++ & Embedded Firmware',
        'Virtual HIL Validation',
        'UDP IoT Telemetry',
      ],
    },
    {
      category: 'Robotics & CAD',
      items: [
        'ROS 2 Jazzy (Linux)',
        'Gazebo / robot_localization EKF',
        'SolidWorks',
        'Siemens NX',
        'Fusion 360',
      ],
    },
    {
      category: 'Documentation & Stack',
      items: [
        'Peer-Reviewed Technical Writing',
        'Equivalent-Circuit Modeling',
        'Git & GitHub Actions',
        'PHP / MySQL / Tkinter',
        'Agile Kanban & Lab Instruction',
      ],
    },
  ],
  languages: [
    'English (TOEFL 118/120)',
    'German (Goethe B2)',
    'Japanese (Professional)',
    'Indonesian (Native)',
  ],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-utrip',
    tabLabel: 'TTO',
    kicker: 'UTRIP 2026 · University of Tokyo',
    title: 'Modulating Electrical Transport in Ta-Doped Anatase TiO₂',
    summary:
      'Oxygen partial pressure tuning of RF-sputtered Ti₀.₉₄Ta₀.₀₆O₂ on glass eliminates rutile segregation and reaches a global resistivity minimum via Kröger–Vink defect balance.',
    metric: 'ρ_min = 2.418 × 10⁻³ Ω·cm @ 0.20% O₂',
    mediaType: '3d',
    widgetId: 'magnetron-sputterer',
    mediaSrc: './media/utrip-sputter-machine.webp',
    routeSlug: 'utrip-tto',
    ctaLabel: 'Read UTRIP Case Study',
  },
  {
    id: 'slide-rhac',
    tabLabel: 'RHAC',
    kicker: 'Submitted · J. Appl. Electrochem.',
    title: 'Fluorine-Free Rice-Husk Activated Carbon Electrodes',
    summary:
      'Hot-pressing etched stainless-steel collectors cuts 100 kHz series resistance by 94.3% vs. cold-pressed shims and boosts 1.0 Hz capacitance 10.6× without toxic solvents or nanofillers.',
    metric: 'R_s = 0.607 Ω · 83.0° Phase @ 7 MPa',
    mediaType: '3d',
    widgetId: 'hot-press-abstract',
    mediaSrc: './media/rhac-graphical-abstract.webp',
    routeSlug: 'rhac-supercapacitors',
    ctaLabel: 'Read EIS Case Study',
  },
  {
    id: 'slide-thermotalkers',
    tabLabel: 'Thermotalkers',
    kicker: 'YSEALI Seeds for the Future · Exploded CAD & Working Principle',
    title: 'Thermotalkers: Offline Indonesian Talking Lab Thermometer',
    summary:
      'Open-hardware Arduino Nano & Talkie LPC speech thermometer enabling blind and low-vision students to conduct chemistry labs independently — 90+ devices donated across Indonesia & Malaysia.',
    metric: 'Assembly V4 · 90+ Units · $5,000 YSEALI',
    mediaType: '3d',
    widgetId: 'thermotalkers-assembly',
    mediaSrc: './media/thermotalkers-demo-poster.webp',
    routeSlug: 'thermotalkers',
    ctaLabel: 'Explore Thermotalkers',
  },
  {
    id: 'slide-cnt',
    tabLabel: 'CNT',
    kicker: 'Atomistic Molecular Dynamics',
    title: 'Reactive Bond Rupture in Single-Walled Carbon Nanotubes',
    summary:
      'Direct comparison of harmonic OPLS-AA against reactive AIREBO potentials captures covalent bond breaking, elastic softening, and catastrophic fracture under axial tension.',
    metric: 'UTS = 330.0 GPa @ 31.2% · Rupture 33.8%',
    mediaType: 'video',
    mediaSrc: './media/md-cnt-fracture.mp4',
    posterSrc: './media/md-cnt-ovito.webp',
    routeSlug: 'lammps-cnt-fracture',
    ctaLabel: 'Explore MD Case Study',
  },
  {
    id: 'slide-fcc-cu',
    tabLabel: 'FCC Cu',
    kicker: 'LAMMPS EAM · OVITO Trajectory',
    title: 'Elastic Tensor & Uniaxial Mechanics of Bulk FCC Copper',
    summary:
      '4,000-atom Cu_u3.eam crystal benchmarked for 0 K cohesive energy, Born-stable Voigt elastic moduli, and asymmetric ±50% uniaxial-strain tension and compression at 300 K.',
    metric: 'C₁₁ = 167.3 GPa · UTS = 15.75 GPa',
    mediaType: 'video',
    mediaSrc: './media/md-cu-tensile.mp4',
    posterSrc: './media/md-cu-tensile-poster.webp',
    routeSlug: 'lammps-fcc-copper',
    ctaLabel: 'Explore Cu Case Study',
  },
  {
    id: 'slide-cunw-zn5',
    tabLabel: 'Cu–Zn',
    kicker: 'LAMMPS EAM/Alloy · OVITO Trajectory',
    title: 'Uniaxial Tensile Mechanics of 5 at.% Zn-Doped Cu Nanowires',
    summary:
      'End-grip uniaxial tension of a 10,752-atom finite cylindrical Cu–5.20 at.% Zn alloy nanowire (4 nm diameter, 300 K) revealing elastic softening, 7.20 GPa yield peak, and ductile necking.',
    metric: 'UTS = 7.20 GPa @ 9.07% · E = 73.0 GPa',
    mediaType: 'video',
    mediaSrc: './media/md-cunw-zn5-tensile.mp4?v=2',
    posterSrc: './media/md-cunw-zn5-poster.webp?v=2',
    modalId: 'lammps-cunw-zn5',
    ctaLabel: 'Inspect Nanowire MD',
  },
  {
    id: 'slide-silicon-sw',
    tabLabel: 'Si MD',
    kicker: 'LAMMPS Stillinger–Weber · OVITO',
    title: 'Diamond-Cubic Silicon Trajectory & Voigt Elastic Scan',
    summary:
      'Three-body Stillinger–Weber condensed-phase MD of tetrahedral silicon combining 48-frame OVITO trajectory views with a ±0.8% six-direction small-strain elastic tensor scan.',
    metric: 'C₁₁ = 151 · C₁₂ = 76 · C₄₄ = 56 GPa',
    mediaType: 'video',
    mediaSrc: './media/md-silicon-sw.mp4',
    posterSrc: './media/md-si-persp.webp',
    modalId: 'sw-silicon-md',
    ctaLabel: 'Inspect Si Simulation',
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: 'utrip-tto',
    category: 'Research',
    title:
      'Modulating Electrical Transport in Magnetron-Sputtered Ta-Doped Anatase TiO₂ Thin Films',
    shortTitle: 'Ta-Doped Anatase TiO₂ Thin Films',
    subtitle:
      'Oxygen partial pressure optimization, GI-XRD phase stabilization, and Kröger–Vink defect thermodynamics in indium-free Ti₀.₉₄Ta₀.₀₆O₂ transparent conducting oxides deposited on commercial soda-lime glass.',
    cardSummary:
      'RF magnetron sputtering and 500 °C vacuum annealing of 106 nm TTO films at Prof. Taro Hitosugi’s lab (UTRIP 2026), resolving the transition from rutile-mixed disorder to phase-pure degenerate anatase.',
    coverType: '3d',
    coverWidget: 'magnetron-sputterer',
    coverSrc: './media/utrip-sputter-machine.webp',
    coverAlt:
      'Interactive 3D cutaway reconstruction of the Hitosugi Lab UHV RF magnetron sputtering system depositing Ti0.94Ta0.06O2 thin films.',
    kpis: [
      {
        value: '2.418 mΩ·cm',
        label: 'Min. Bulk Resistivity',
        sublabel: 'Global minimum at f(O₂) = 0.20%',
      },
      {
        value: '106 ± 1.1 nm',
        label: 'XRR Film Thickness',
        sublabel: 'Soda-lime glass substrate',
      },
      {
        value: '< 2.0×10⁻⁴ Pa',
        label: 'UHV Base Pressure',
        sublabel: '500 °C vacuum anneal',
      },
      {
        value: '1 of 16',
        label: 'UTRIP 2026 Cohort',
        sublabel: 'From 3,000+ global applicants',
      },
    ],
    metadata: [
      { label: 'Program & Host', value: 'UTRIP 2026 · University of Tokyo' },
      { label: 'Laboratory', value: 'Prof. Taro Hitosugi Lab (Solid-State Chem.)' },
      { label: 'Timeline', value: 'June 2026 – August 2026' },
      { label: 'Material System', value: 'Ti₀.₉₄Ta₀.₀₆O₂ (TTO) on Glass' },
    ],
    recognition:
      'Selected 1 of 16 interns from 3,000+ global applicants for the University of Tokyo Research Internship Program (UTRIP 2026).',
    sections: [
      {
        id: 'overview',
        title: 'Motivation & Defect Chemistry Context',
        paragraphs: [
          'Indium-based transparent conducting oxides (ITO) dominate commercial optoelectronics but face indium scarcity, supply concentration, and chemical instability in reducing atmospheres. Pentavalent tantalum-doped anatase TiO₂ (TTO) offers an earth-abundant, non-toxic, high-refractive-index alternative capable of retaining near-infrared transparency for silicon and perovskite tandem solar cells.',
          'While epitaxial TTO grown on lattice-matched single-crystal substrates exhibits metallic conduction, translating low resistivity to polycrystalline films on inexpensive amorphous soda-lime glass requires tightly managing both crystallographic phase purity and native point-defect compensation. During UTRIP 2026, I independently fabricated and characterized Ti₀.₉₄Ta₀.₀₆O₂ thin films across controlled sputtering oxygen partial pressure ratios f(O₂) to isolate the processing window governing carrier activation.',
        ],
        widget: 'anatase-crystal',
        figures: [
          {
            src: './media/utrip-fig1.webp',
            alt: 'Crystallographic representation of tetragonal anatase lattice with Ta5+ substitution on Ti4+ octahedral sites.',
            figLabel: 'Fig. 1',
            caption:
              'Crystallographic representation of the tetragonal anatase lattice with pentavalent Ta⁵⁺ substitution on octahedral Ti⁴⁺ sites.',
          },
        ],
      },
      {
        id: 'fabrication',
        title: 'UHV RF Magnetron Sputtering & Crystallization',
        paragraphs: [
          'Commercial soda-lime glass substrates (5.0 × 5.0 × 0.5 mm³, diced from 10 × 10 mm blanks) were ultrasonically degreased in electronic-grade acetone and ethanol (6 min each), clamped onto a C-shaped stainless-steel transfer puck, and inserted via an N₂-vented load-lock chamber evacuated by rotary vane (< 1 Pa Pirani) and turbomolecular pumps (< 5 × 10⁻⁴ Pa) before transfer through the MV23 gate valve into the main chamber (base < 2.0 × 10⁻⁴ Pa).',
          'Facing a 2-inch sintered Ti₀.₉₄Ta₀.₀₆O₂ ceramic target at a fixed 25 mm working distance, depositions ran at 100 W RF power (13.56 MHz, reflected power < 2 W) and 0.50 Pa total working pressure metered by three Horiba Stec mass flow controllers (Pure Ar, Pure O₂, and Ar+O₂ 0.95%) across three shutter-controlled stages: 5 min pre-pre sputtering (pure Ar, closed), 10 min pre-sputtering (gas equilibration, closed), and 20–27 min main deposition (~106 nm amorphous film), followed by 500 °C high-vacuum quartz-tube annealing.',
        ],
        widget: 'magnetron-sputterer',
        figures: [
          {
            src: './media/utrip-sputter-machine.webp',
            alt: 'Annotated photograph of the RF magnetron sputtering machine at Hitosugi Lab showing TMP 1, deposition chamber, load-lock, MV23 valve, rotary pump, TMP 2, and MFC controls.',
            figLabel: 'Fig. 2a',
            caption:
              'Actual UHV RF magnetron sputtering system at Hitosugi Solid-State Chemistry Laboratory (University of Tokyo) used as the mechanical reference for the interactive 3D cutaway above.',
          },
          {
            src: './media/utrip-plasma-process.webp',
            alt: 'Viewport photograph of active purple RF magnetron plasma between the 2-inch TTO target and glass substrate.',
            figLabel: 'Fig. 2b',
            caption:
              'In-operando purple RF magnetron plasma photographed through the front circular CF viewport during TTO thin-film deposition.',
          },
          {
            src: './media/utrip-fig2.webp',
            alt: 'Experimental workflow schematic showing substrate cleaning, RF magnetron sputtering, vacuum annealing, and characterization.',
            figLabel: 'Fig. 2c',
            caption:
              'Experimental methodology schematic encompassing substrate cleaning, RF magnetron sputtering under controlled f(O₂), high-vacuum thermal crystallization, and multi-technique characterization.',
          },
          {
            src: './media/utrip-fig4.webp',
            alt: 'Thin film layer formation comparison of vacuum-annealed polycrystalline TTO deposited on glass.',
            figLabel: 'Fig. 3',
            caption:
              'Thin film layer formation comparison of vacuum-annealed polycrystalline TTO deposited on glass substrates.',
          },
        ],
      },
      {
        id: 'structure',
        title: 'Phase Purity via GI-XRD & Micro-Raman',
        paragraphs: [
          'Grazing-incidence XRD (Bruker D8 Discover, Cu Kα₁, λ = 1.5406 Å, fixed α = 0.80°) and confocal micro-Raman spectroscopy (JASCO RMP-510) were used to isolate thin-film diffraction and vibrational modes from the amorphous glass substrate. At f(O₂) = 0.00% (pure Ar), oxygen deficiency destabilized the anatase framework and nucleated a secondary rutile (110) peak near 27.42°.',
          'Introducing ≥ 0.20% O₂ eliminated rutile segregation completely, producing phase-pure polycrystalline anatase indexed across (101) at 25.32° through 62.74°, with (101) FWHM of 0.32–0.38° corresponding to Scherrer crystallite sizes of 26–32 nm. X-ray reflectivity (XRR) confirmed uniform film thickness of 106.0 ± 1.1 nm, surface roughness ≤ 1.4 nm, and mass density of 3.88 g cm⁻³.',
        ],
        figures: [
          {
            src: './media/utrip-fig5.webp',
            alt: 'Micro-Raman spectroscopy comparing annealed TTO film on glass against bare glass baseline.',
            figLabel: 'Fig. 4',
            caption:
              'Raman spectroscopy comparison of annealed TTO film on glass (blue) against the bare glass baseline spectrum (red), highlighting the anatase E_g(1) mode near 144.2 cm⁻¹.',
          },
          {
            src: './media/utrip-fig6.webp',
            alt: 'High-resolution stacked GI-XRD patterns of Ti0.94Ta0.06O2 thin films across f(O2) from 0.00% to 0.95%.',
            figLabel: 'Fig. 5',
            caption:
              'High-resolution stacked GI-XRD diffraction patterns of Ti₀.₉₄Ta₀.₀₆O₂ thin films as a function of sputtering oxygen partial pressure f(O₂) (0.00% to 0.95%).',
          },
        ],
      },
      {
        id: 'transport',
        title: 'Electrical Transport & Van der Pauw Solver',
        paragraphs: [
          'Room-temperature sheet resistance and bulk resistivity were extracted using four-terminal Van der Pauw measurements with In/Al ohmic corner contacts across forward and reverse current polarities. I wrote an automated iterative Python solver to compute the exact geometric correction factor f from the symmetry ratio Q = R_A / R_B via (Q − 1)/(Q + 1) = (f / ln 2) arcosh(½ exp(ln 2 / f)).',
          'Bulk resistivity exhibits a sharp, non-monotonic dependence on oxygen partial pressure, plunging to a global minimum of ρ = 2.418 × 10⁻³ Ω·cm (derived sheet resistance R_s ≈ 228.1 Ω/sq at 106 nm) at f(O₂) = 0.20%. Explore the measured dataset, Kröger–Vink defect regimes, and live iterative solver directly below.',
        ],
        widget: 'tto-transport',
        callout: {
          label: 'Source Data Provenance Note',
          text: 'Plotted resistivity values match the embedded data table inside Figure 7 of the UTRIP 2026 final report (0.00%: 1.670 × 10⁻² Ω·cm; 0.20%: 2.418 × 10⁻³ Ω·cm; 0.60%: 9.745 × 10⁻³ Ω·cm; 0.80%: 1.190 × 10⁻² Ω·cm; 0.95%: 1.254 × 10⁻² Ω·cm). The original narrative prose on p. 4 reported 2.850 × 10⁻² Ω·cm at 0.00% and omitted 0.80%; the Figure 7 table & plotted marker are preserved here transparently.',
        },
        figures: [
          {
            src: './media/utrip-fig3.webp',
            alt: 'Van der Pauw four-terminal resistance configurations under forward and reverse current polarities.',
            figLabel: 'Fig. 6',
            caption:
              'Van der Pauw method four-terminal resistance measurement configurations under forward and reverse current polarities.',
          },
          {
            src: './media/utrip-fig7.webp',
            alt: 'Original UTRIP report plot of bulk electrical resistivity versus oxygen partial pressure.',
            figLabel: 'Fig. 7',
            caption:
              'Bulk electrical resistivity (ρ) of sputtered Ti₀.₉₄Ta₀.₀₆O₂ thin films plotted as a function of sputtering oxygen partial pressure f(O₂), showing the global minimum at f(O₂) = 0.20%.',
          },
        ],
      },
      {
        id: 'defect-model',
        title: 'Kröger–Vink Defect Thermodynamic Interpretation',
        paragraphs: [
          'The non-monotonic transport curve reflects a thermodynamic competition between three regimes. Under strongly reducing pure-Ar sputtering (0.00% O₂), high oxygen vacancy concentrations (V_O••) accompany minor rutile (110) precipitation, introducing inter-phase barriers and deep scattering states.',
          'At f(O₂) = 0.20%, phase-pure anatase forms while keeping oxygen chemical potential low enough for shallow Ta_Ti• donors and residual V_O•• to populate the Ti 3d conduction band efficiently. Above 0.60% O₂, excess oxygen incorporates as interstitial acceptor defects (O_i″) and neutral Ta_Ti•–O_i″ complexes, trapping free electrons and driving resistivity back above 1.2 × 10⁻² Ω·cm at 0.95% O₂.',
        ],
        figures: [
          {
            src: './media/utrip-fig8.webp',
            alt: 'Schematic illustration of point defect mechanisms in anatase TTO across oxygen partial pressure.',
            figLabel: 'Fig. 8',
            caption:
              'Schematic illustration of native and extrinsic point defect mechanisms in anatase TTO as a function of sputtering oxygen partial pressure f(O₂).',
          },
        ],
      },
    ],
    acknowledgments:
      'Conducted during UTRIP 2026 in the Solid-State Chemistry Laboratory at the University of Tokyo under Prof. Taro Hitosugi, with direct mentorship from Assoc. Prof. Dr. Tomohito Sudare and Asst. Prof. Dr. Augie Atqa. Supported by the University of Tokyo Graduate School of Science.',
  },

  {
    slug: 'rhac-supercapacitors',
    category: 'Research',
    title:
      'Interfacial Optimization of Fluorine-Free Rice-Husk Activated Carbon Supercapacitors',
    shortTitle: 'RHAC Supercapacitor Interfaces',
    subtitle:
      'Engineering electrode–collector contact resistance, pore compaction, and mechanical adhesion in aqueous 1 M Na₂SO₄ electric double-layer capacitors using rice-husk activated carbon and water-soluble CMC binder without conductive additives or fluorinated solvents.',
    cardSummary:
      'First- and corresponding-author manuscript submitted to Journal of Applied Electrochemistry (15 Dec 2026). Broadband EIS, optical microscopy, and torsional durability tests linking hot-pressing protocols to interfacial impedance.',
    coverType: '3d',
    coverWidget: 'hot-press-abstract',
    coverSrc: './media/rhac-graphical-abstract.webp',
    coverAlt:
      'Interactive 3D graphical abstract of hydraulic hot-pressing consolidation and real-data broadband Nyquist EIS comparison for RHAC supercapacitors.',
    kpis: [
      {
        value: '0.607 Ω',
        label: '100 kHz R_s (SSHP)',
        sublabel: '−94.3% vs. SSCP · −87.9% vs. SMNP',
      },
      {
        value: '10.6×',
        label: '1.0 Hz C Gain',
        sublabel: '5.651 mF (SSHP) vs. 0.535 mF (SMNP)',
      },
      {
        value: '83.0°',
        label: 'Phase Tail @ 7 MPa',
        sublabel: 'R_0 = 241.1 mΩ on etched 60M mesh',
      },
      {
        value: '28.88 mg/cm²',
        label: 'Interpolated M_opt',
        sublabel: 'Passive RC peak (~14.2 mF/g)',
      },
    ],
    metadata: [
      { label: 'Status', value: 'Submitted · J. Appl. Electrochem. (15 Dec 2026)' },
      { label: 'Prior Output', value: 'Proc. ICEAST 2025 (DOI: 10.24853/iceast.1.1.1-8)' },
      { label: 'Advisor', value: 'Assoc. Prof. Kushendarsyah Saptaji (SU)' },
      { label: 'Role', value: 'First & Corresponding Author (Jan 2025 – Present)' },
    ],
    recognition:
      '1st Prize Global & SEA (ISETS-ESCAP Youth Voice, July 2026) · Bronze Medal (CICSIC ASEAN-Indonesia, June 2026) · Best Student Award (BESTS Exchange, Institute of Science Tokyo).',
    links: [
      {
        label: 'Proc. ICEAST 2025 (DOI)',
        href: 'https://doi.org/10.24853/iceast.1.1.1-8',
      },
      {
        label: 'ACE ACCEPT II Feature',
        href: 'https://accept.aseanenergy.org/from-rice-husks-to-renewable-power-circular-supercapacitors-driving-aseans-energy-transition',
      },
    ],
    sections: [
      {
        id: 'context',
        title: 'Sustainable Electrode–Collector Architecture',
        paragraphs: [
          'Commercial electric double-layer capacitors (EDLCs) rely heavily on fluorinated binders (PVDF) and toxic organic solvents (NMP) paired with conductive carbon black additives. To investigate a fully benign alternative, we fabricated symmetric two-electrode pouch cells using rice-husk-derived activated carbon (RHAC, Oryza sativa precursor) bound exclusively with water-soluble sodium carboxymethyl cellulose (CMC, 2–6 wt%) in neutral aqueous 1 M Na₂SO₄ electrolyte — zero conductive nanofillers and zero fluorinated polymers.',
          'Type 316 stainless-steel current collectors — both 20 μm planar shims and 60-mesh (60M) woven wire grids — were acid-etched in 1 M HCl at 80 °C for 10 min to generate micro-pitted anchoring sites. Slurries were doctor-blade cast (500 μm wet gap, 10.29–40.00 mg cm⁻² areal mass loading) and consolidated via non-pressed (SMNP), cold-pressed (SSCP), or hydraulic hot-pressed (SSHP at 10 MPa; SMHP across 5–10 MPa, 200 °C heating element / 100 °C platen) protocols.',
        ],
        widget: 'hot-press-abstract',
        figures: [
          {
            src: './media/rhac-graphical-abstract.webp',
            alt: 'Graphical abstract showing 1 M HCl acid etching, hydraulic hot-pressing at 200 °C heating element, and broadband Nyquist comparison across 5–10 MPa.',
            figLabel: 'Fig. 1',
            caption:
              'Original manuscript graphical abstract summarizing 1 M HCl etching, RHAC/CMC hydraulic hot-pressing (200 °C element / 100 °C platen), and 5–10 MPa broadband Nyquist EIS response.',
          },
        ],
      },
      {
        id: 'mass-loading',
        title: 'Areal Mass-Loading Optimization',
        paragraphs: [
          'Passive RC discharge tests across a 2 kΩ load from 2.0 V quantified gravimetric capacitance utilization as electrode thickness increased. Specific capacitance followed a quadratic trajectory, rising more than threefold from 10.29 to 25.60 mg cm⁻² before ionic-transport tortuosity degraded deep-pore accessibility at 40.00 mg cm⁻².',
          'A parabolic fit located an interpolated optimum at M_opt ≈ 28.88 mg cm⁻² (~14.2 mF g⁻¹), setting the mass-loading regime for subsequent interfacial pressing and compaction-pressure screening.',
        ],
        figures: [
          {
            src: './media/rhac-fig4.webp',
            alt: 'Quadratic relationship between areal mass loading and specific capacitance of RHAC electrodes.',
            figLabel: 'Fig. 4',
            caption:
              'Mass loading vs. specific capacitance of RHAC supercapacitor electrodes from passive RC-discharge measurements (2 kΩ load from 2.0 V).',
          },
        ],
      },
      {
        id: 'durability',
        title: 'Microscopy & Mechanical Durability Trade-Off',
        paragraphs: [
          'Although hot-pressed planar shims delivered the lowest absolute series resistance, reflected-light optical microscopy (100 μm scale) revealed drying micro-cracks on flat foil surfaces. Manual torsional twisting induced delamination and edge peeling on planar shims.',
          'By contrast, the open-weave 60M stainless-steel mesh created 3D mechanical interlocking with the CMC-bound carbon layer, retaining uniform coating adhesion even after torsional twisting and double-folding (ASTM D1876-08 quantitative peel testing designated as follow-on work).',
        ],
        figures: [
          {
            src: './media/rhac-fig5.webp',
            alt: 'Optical microscopy comparison of stainless steel shim versus woven mesh current collectors.',
            figLabel: 'Fig. 5',
            caption:
              'Optical microscopy comparison of acid-etched stainless-steel shim vs. 60M woven mesh current collectors.',
          },
          {
            src: './media/rhac-fig6.webp',
            alt: 'Torsional twisting and folding mechanical durability comparison of shim versus mesh electrodes.',
            figLabel: 'Fig. 6',
            caption:
              'Torsional twisting and folding mechanical durability comparison of planar shim vs. woven mesh electrodes.',
          },
          {
            src: './media/rhac-exp-mesh-microscope.webp',
            alt: 'Close-up microscope view of RHAC-coated stainless steel mesh.',
            figLabel: 'Fig. 6a',
            caption:
              'Reflected-light microscope image of the RHAC-coated 60M stainless-steel mesh confirming conformal pore filling.',
          },
          {
            src: './media/rhac-exp-shim-microscope.webp',
            alt: 'Close-up microscope view of RHAC-coated stainless steel shim.',
            figLabel: 'Fig. 6b',
            caption:
              'Reflected-light microscope image of the RHAC-coated planar SS316 shim highlighting drying micro-cracks.',
          },
          {
            src: './media/rhac-exp-shim-twisted.webp',
            alt: 'Stainless steel shim electrode after torsional twisting showing peeling.',
            figLabel: 'Fig. 6c',
            caption:
              'Planar SS316 shim electrode following manual torsional twisting, showing interfacial cracking and peeling.',
          },
          {
            src: './media/rhac-exp-mesh-folded.webp',
            alt: 'Stainless steel mesh electrode after torsional twisting and folding twice.',
            figLabel: 'Fig. 6d',
            caption:
              'Woven 60M mesh electrode after torsional twisting and double-folding, preserving homogeneous active-layer adhesion.',
          },
        ],
      },
      {
        id: 'eis-explorer',
        title: 'Broadband EIS Screening & Interactive Explorer',
        paragraphs: [
          'Broadband electrochemical impedance spectroscopy (1.0 Hz – 100 kHz, 10 mV AC) separated pressing-protocol resistance drops from double-layer capacitance activation. Hot-pressing planar shims (SSHP) lowered 100 kHz series resistance to 0.607 Ω — an 87.9% reduction versus non-pressed mesh (SMNP, 4.998 Ω) and a 94.3% reduction versus cold-pressed shims (SSCP, 10.704 Ω) — while raising 1.0 Hz capacitance 10.6-fold relative to SMNP (5.651 vs. 0.535 mF, 79.0° blocking tail) and removing SSCP’s Kramers–Kronig-violating interfacial drift.',
          'Because woven mesh proved far more durable under deformation, we then swept uniaxial hot-press pressure across 5, 7, 8, and 10 MPa on etched 60M mesh (SMHP, 500 frequency points) and fitted the equivalent circuit L_HF – R_0 – (R_ct ∥ CPE_int) – CPE_DL. Pressures of 7–8 MPa suppressed the 5 MPa contact semicircle (R_ct = 567.5 mΩ) and restored steep capacitive tails above 73°: 7 MPa maximized ideality (83.0°, R_0 = 241.1 mΩ), while 8 MPa maximized charge storage (583.27 μF, +13.8% over 7 MPa and +20.4% over 10 MPa) before over-compaction increased resistance at 10 MPa (R_0 = 318.2 mΩ, +32.0% vs. 7 MPa).',
        ],
        widget: 'rhac-eis',
        figures: [
          {
            src: './media/rhac-fig7.webp',
            alt: 'Corrected Nyquist EIS screening spectra for SMNP, SSCP, and SSHP at 10 mV.',
            figLabel: 'Fig. 7',
            caption:
              'Corrected Nyquist EIS screening spectra for SMNP, SSCP, and SSHP at 10 mV AC amplitude.',
          },
          {
            src: './media/rhac-fig8.webp',
            alt: 'Corrected Bode magnitude and phase EIS screening spectra.',
            figLabel: 'Fig. 8',
            caption:
              'Corrected Bode magnitude and phase EIS screening spectra for SMNP, SSCP, and SSHP.',
          },
          {
            src: './media/rhac-fig9.webp',
            alt: 'EIS compaction pressure study on SMHP electrodes across 5, 7, 8, and 10 MPa.',
            figLabel: 'Fig. 9',
            caption:
              'EIS compaction pressure study on SMHP electrodes across 5, 7, 8, and 10 MPa at 10 mV AC amplitude.',
          },
        ],
      },
      {
        id: 'linearity',
        title: 'AC Amplitude Linearity & Collector Inductance',
        paragraphs: [
          'Diagnostic amplitude sweeps at 10 mV versus 50 mV AC confirmed that 10 mV preserves linear time-invariant (LTI) double-layer response, whereas 50 mV introduces harmonic and minor faradaic distortion on 10 MPa SMHP cells.',
          'Comparing collector geometries under identical hot-pressing also revealed a 4.1× lower high-frequency parasitic inductance in planar SSHP (57.8 nH) relative to woven SMHP (235.1 nH), establishing a quantitative design trade-off between high-frequency inductive reactance and mechanical peel durability.',
        ],
        figures: [
          {
            src: './media/rhac-fig10.webp',
            alt: 'Nyquist EIS amplitude linearity comparison at 10 mV vs 50 mV.',
            figLabel: 'Fig. 10',
            caption:
              'Nyquist EIS amplitude linearity comparison at 10 mV vs. 50 mV AC excitation for 10 MPa SMHP.',
          },
          {
            src: './media/rhac-fig11.webp',
            alt: 'Nyquist EIS collector geometry comparison of 10 MPa SMHP versus SSHP.',
            figLabel: 'Fig. 11',
            caption:
              'Nyquist EIS collector geometry comparison of 10 MPa SMHP vs. SSHP highlighting parasitic inductance differences.',
          },
        ],
      },
    ],
    acknowledgments:
      'Manuscript submitted 15 December 2026 to Journal of Applied Electrochemistry (Springer) by C. A. Keintjem*, K. Saptaji, M. J. A. Irsan, Y. Wu (Nanjing Forestry University), and P. N. Darma. Supported in part by NSFC Grant 62501288 and Sampoerna University Faculty of Engineering and Technology.',
  },

  {
    slug: 'uav-propeller-fea',
    category: 'Research',
    title:
      'Optimizing Lightweight UAV Propeller Design via Ashby Selection & Siemens NX FEA',
    shortTitle: 'UAV Propeller FEA & Ashby',
    subtitle:
      'Function–Geometry–Material (FGM) cantilever-blade screening, multi-index Ashby ranking, Siemens NX finite element deflection validation across 8 materials, and lifecycle sustainability evaluation for localized drone manufacturing.',
    cardSummary:
      'First-author ICETSD 2026 / INTI Journal study coupling Ashby indices (M₁, M₂, M₃) with Siemens NX FEA on an 80 × 14.8 × 0.5 mm blade — validating BFRP (3.40 mm) and BEL as sustainable, lower-cost alternatives to CFRP (2.35 mm).',
    coverSrc: './media/fme-prop-fea.webp',
    coverAlt:
      'Eight-panel Siemens NX finite element deflection contour maps comparing Polyester, CFRP, Bamboo, Wood, Polyamide, GFRP, BEL, and BFRP UAV propeller blades.',
    kpis: [
      {
        value: '2.348 mm',
        label: 'CFRP Max Deflection',
        sublabel: 'Lowest tip deflection (limit 10 mm)',
      },
      {
        value: '3.403 mm',
        label: 'BFRP Max Deflection',
        sublabel: 'Passes 10 mm limit · biodegradable',
      },
      {
        value: '9.329 mm',
        label: 'GFRP Max Deflection',
        sublabel: 'Low-cost glass composite baseline',
      },
      {
        value: '5 g / $0.20',
        label: 'Blade Mass / Cost Target',
        sublabel: '80 mm span · 15 mm chord · 0.5 mm h',
      },
    ],
    metadata: [
      { label: 'Venue / Status', value: 'ICETSD 2026 · INTI Journal Manuscript' },
      { label: 'Funding', value: 'CRCS Internal Grant · Sampoerna Univ.' },
      { label: 'Co-Authors', value: 'C. A. Keintjem*, C. K. Surya, K. Saptaji et al.' },
      { label: 'Simulation Tool', value: 'Siemens NX CAD & Linear Static FEA' },
    ],
    sections: [
      {
        id: 'prop-motivation',
        title: 'Problem Formulation & Cantilever Blade Parameters',
        paragraphs: [
          'Commercial UAV manufacturing relies heavily on imported carbon-fiber composites that are costly and difficult to recycle. Modeling each propeller blade as a rectangular cantilever beam (second moment of area I = bh³/12, mass m = ρhbL) subjected to a distributed triangular aerodynamic thrust load yields δ_max = 11FL⁴ / (120EI).',
          'Isolating material terms under the Ashby Function–Geometry–Material (FGM) methodology defines three competing performance indices: mass efficiency M₁ = E^(1/3)/ρ, absolute bending stiffness M₂ = E^(1/3), and cost-normalized stiffness efficiency M₃ = E^(1/3)/(C_v,R·ρ) (slide table reported as E^(1/3)/C_v,R × 10⁻³).',
        ],
        table: {
          title: 'Table 1 · Blade Design Constraints & Target Metrics (ICETSD 2026)',
          columns: ['Quantity', 'Design Value', 'Modeling Role'],
          rows: [
            ['Blade span (L)', '0.08 m (80 mm)', 'Cantilever beam length'],
            ['Chord width (b)', '0.015 m (15 mm)', 'CAD profile 14.8 mm nominal'],
            ['Target blade height (h)', '0.0005 m (0.5 mm)', 'Minimum airfoil root thickness'],
            ['Max tip deflection (δ_max)', '0.01 m (10 mm)', 'Bending stiffness constraint'],
            ['Target blade mass (m)', '0.005 kg (5 g / blade)', 'Lightweight rotor budget'],
            ['Target price per blade', '$0.20 USD', 'Localized manufacturing target'],
            ['Distributed load (F_stiff)', '15 × 0.08 × ½ N', 'Triangular thrust approximation'],
          ],
          caption:
            'Source: INTI _Propeller_Design_Draft_Working_2026 .docx (Table 1) and CONFERENCE PPT (Slide 7).',
        },
        figures: [
          {
            src: './media/fme-prop-cad.webp',
            alt: 'Dimensioned CAD drawing of mass-optimized propeller blade measuring 80 mm span, 14.8 mm chord, and 0.5 mm thickness.',
            figLabel: 'Fig. 1',
            caption:
              'Dimensioned CAD profile of the proposed mass-optimized propeller blade (span 80 mm, chord 14.8 mm, thickness 0.5 mm, leading/trailing radii R70, R55.2, R36.3).',
          },
          {
            src: './media/fme-prop-ashby.webp',
            alt: 'Ashby charts comparing Youngs modulus vs density and Youngs modulus vs relative cost per unit volume.',
            figLabel: 'Fig. 2',
            caption:
              'Ashby material screening plots of Young’s modulus E against (a) density ρ and (b) relative cost per unit volume C_v,R.',
          },
        ],
      },
      {
        id: 'prop-ashby',
        title: 'Multi-Index Ashby Ranking & Performance Landscape',
        paragraphs: [
          'Eight candidate materials spanning synthetic fiber composites, engineering polymers, and bio-based laminates were screened above the derived index bounds and mapped onto an interpolated performance landscape balancing M₁, M₂, and M₃.',
        ],
        table: {
          title: 'Table 2 · Verified Ashby Material Index Ranges (CONFERENCE PPT, Slide 11)',
          columns: ['Material', 'M₁ Range (×10⁻³)', 'M₂ Range', 'M₃ Range (×10⁻³)'],
          rows: [
            ['Wood', '3.21 – 4.59', '2.08 – 2.38', '1.3 – 2.1'],
            ['Bamboo', '2.71 – 4.04', '2.15 – 2.71', '1.5 – 2.5'],
            ['CFRP', '2.37 – 3.15', '4.12 – 5.24', '0.03 – 0.05'],
            ['GFRP', '1.77 – 2.22', '3.33 – 3.68', '0.3 – 0.7'],
            ['Polyester', '1.08 – 1.39', '1.26 – 1.59', '0.5 – 0.7'],
            ['Polyamide (PA)', '0.94 – 1.34', '1.00 – 1.44', '0.38 – 0.45'],
            ['BFRP', '1.75 – 2.12', '4.53 – 4.79', '0.20 – 0.23'],
            ['BEL (Bamboo/Epoxy)', '1.15 – 2.12', '2.26 – 2.36', '0.92 – 1.02'],
          ],
          caption:
            'Verbatim values from Slide 11 of CONFERENCE PPT_Optimization for Lightweight UAV Propeller Design to Mitigate.pptx.',
        },
        figures: [
          {
            src: './media/fme-prop-surface.webp',
            alt: 'Interpolated material performance landscape plotting M1 ratio vs M2 ratio with M3 heatmap.',
            figLabel: 'Fig. 3',
            caption:
              'Interpolated material performance landscape showing M₁ ratio (y-axis), M₂ ratio (x-axis), and M₃ cost-efficiency heatmap (blue = higher efficiency).',
          },
        ],
      },
      {
        id: 'prop-fea',
        title: 'Siemens NX Finite Element Bending Validation',
        paragraphs: [
          'The 80 mm propeller geometry was imported into Siemens NX for linear static finite element analysis under thrust bending load across all eight screened candidates. Only three fiber-reinforced composites satisfied the 10 mm maximum tip deflection limit: CFRP (2.348 mm), BFRP (3.403 mm), and GFRP (9.329 mm).',
          'Bio-based Bamboo (14.52 mm) and Bamboo/Epoxy Laminated BEL (24.82 mm) approached the deflection envelope with substantially lower cost and environmental footprint, whereas unreinforced polymers (PA: 409.27 mm; Polyester: 1.641 × 10⁵ mm linear estimate) and raw Wood (2.836 × 10⁴ mm linear estimate) exceeded small-deflection stiffness limits.',
        ],
        table: {
          title: 'Table 3 · Siemens NX FEA Max Tip Deflection Results (Fig. 4 Color Bars)',
          columns: ['Candidate Material', 'Max Tip Deflection (mm)', '10 mm Constraint'],
          rows: [
            ['CFRP', '2.348 mm', 'Pass (benchmark)'],
            ['BFRP (Basalt Fiber)', '3.403 mm', 'Pass (+1.06 mm vs. CFRP)'],
            ['GFRP (Glass Fiber)', '9.329 mm', 'Pass (marginal)'],
            ['Bamboo', '14.52 mm', 'Near limit (requires thickening)'],
            ['BEL (Bamboo/Epoxy)', '24.82 mm', 'Requires layup/thickness tuning'],
            ['Polyamide (PA)', '409.27 mm', 'Fail (excessive compliance)'],
            ['Wood (linear estimate)', '2.836 × 10⁴ mm', 'Fail (exceeds linear regime)'],
            ['Polyester (linear estimate)', '1.641 × 10⁵ mm', 'Fail (exceeds linear regime)'],
          ],
          caption:
            'Maximum displacements read directly from the 8-panel Siemens NX contour legends (Fig. 4).',
        },
        figures: [
          {
            src: './media/fme-prop-fea.webp',
            alt: 'Siemens NX finite element deflection contours for all eight candidate UAV propeller materials.',
            figLabel: 'Fig. 4',
            caption:
              'Siemens NX linear static FEA tip deflection contours (mm) across (a) Polyester, (b) CFRP, (c) Bamboo, (d) Wood, (e) Polyamide, (f) GFRP, (g) BEL, and (h) BFRP.',
          },
        ],
      },
      {
        id: 'prop-sustainability',
        title: 'Sustainability Trade-Offs & Recommended Materials',
        paragraphs: [
          'Combining mechanical ranking with literature-based lifecycle considerations identifies a clear hierarchy: CFRP delivers the highest stiffness and lowest deflection (2.348 mm) but carries high cost, brittle impact failure, and limited recyclability.',
          'Basalt Fiber Reinforced Polymer (BFRP) provides nearly comparable stiffness (3.403 mm) with non-toxic, non-combustible, moisture-resistant, and biodegradable properties at lower cost. For ultra-low-cost localized production, treated Bamboo/Epoxy Laminated (BEL) composites offer strong availability and workability provided moisture barriers are applied.',
        ],
      },
    ],
    acknowledgments:
      'Christian Abhipraya Keintjem, Catherine Kusuma Surya*, Vanya Evangeline Serene Panggabean, Kushendarsyah Saptaji, Yuli Panca Asamara (INTI International University), and Tedi Kurniawan (Community College Qatar). Funded by the Internal Grant, Center for Research and Community Services (CRCS), Sampoerna University.',
  },

  {
    slug: 'btms-ev-simulation',
    category: 'Research',
    title: 'Indirect Liquid-Cooled EV Battery Thermal Management System Simulation',
    shortTitle: 'EV Battery Thermal Management',
    subtitle:
      'MATLAB and XSteam modeling of a four-component indirect liquid cooling loop across repeated NEDC drive cycles — mapping outlet pressure, battery heat load, and coefficient of performance (COP) operating regimes for a 17.7 kWh pack.',
    cardSummary:
      'MATLAB + XSteam simulation of an MP150-pumped EV indirect liquid cooling loop predicting COP 5–11 at steady 0.5–1 kW loads and COP 30–40 under 2 kW aggressive discharge above 1.8 bar.',
    coverSrc: './media/btms-cop-surface.webp',
    coverAlt:
      '3D COP performance surface plotted against cooling-loop outlet pressure and battery heat load for the indirect liquid-cooled EV BTMS simulation.',
    kpis: [
      {
        value: '> 1.8 bar',
        label: 'Optimal Loop Pressure',
        sublabel: 'Pump & heat exchanger setpoint',
      },
      {
        value: 'COP 5–11',
        label: 'Steady Driving Regime',
        sublabel: '0.5–1 kW battery heat load',
      },
      {
        value: 'COP 30–40',
        label: 'Aggressive Discharge',
        sublabel: '2 kW peak battery heat load',
      },
      {
        value: '17.7 kWh',
        label: 'Battery Pack Capacity',
        sublabel: 'NEDC 1180 s · repeated TDC',
      },
    ],
    metadata: [
      { label: 'Simulation Stack', value: 'MATLAB · XSteam Water Properties' },
      { label: 'Drive Cycle', value: 'NEDC (1180 s/cycle · 120 kph max)' },
      { label: 'Co-Authors', value: 'C. A. Keintjem, M. J. A. Irsan, N. L. Long' },
      { label: 'Cooling Architecture', value: '4-Component Indirect Liquid Loop' },
    ],
    sections: [
      {
        id: 'btms-loop',
        title: 'Four-Component Indirect Liquid Cooling Architecture',
        paragraphs: [
          'Maintaining lithium-ion battery packs within a narrow safe operating temperature window requires active heat rejection that scales gracefully from urban cruising to high-rate discharge. This study constructs a MATLAB model coupled with XSteam water-property lookups to evaluate a four-component indirect liquid cooling loop comprising an electric circulation pump, a trap, a dynamic heat exchanger, and an aluminum cold plate thermally coupled to the battery pack.',
          'Rather than passing coolant directly over cell surfaces, the indirect cold-plate layout isolates electrical hardware from the liquid working fluid while preserving compact packaging and uniform lateral heat extraction across the 17.7 kWh pack.',
        ],
        figures: [
          {
            src: './media/btms-cycle.webp',
            alt: 'Schematic of the four-component indirect liquid cooling loop showing electric pump, trap, dynamic heat exchanger, and cooling plate.',
            figLabel: 'Fig. 1',
            caption:
              'Four-component indirect liquid cooling loop modeled in MATLAB with XSteam water-property tables (electric pump, trap, dynamic heat exchanger, and cooling plate).',
          },
        ],
        table: {
          title: 'Table 1 · Component & Pack Parameters Used in the Simulation',
          columns: ['Subsystem', 'Parameter', 'Model Value'],
          rows: [
            ['Electric Pump (MP150)', 'Flow rate range', '1200–3000 L/h'],
            ['Electric Pump (MP150)', 'Differential pressure · Efficiency', '1.0–1.9 bar · >40%'],
            ['Battery Pack', 'Available energy capacity', '17.7 kWh'],
            ['Battery Cell (Table 2)', 'Mass · Specific heat · Capacity', '2.5 kg · 75 J/(kg·K) · 28 mAh'],
            ['Cold Plate', 'Mass · Specific heat', '20 kg · 910 J/(kg·K)'],
            ['Cold Plate Geometry', 'Area · Thickness · Thermal cond.', '0.5 m² · 1 mm · 205 W/(m·K)'],
          ],
          caption:
            'Parameters transcribed verbatim from the project report specification tables (cell capacity 28 mAh as listed in Table 2).',
        },
      },
      {
        id: 'btms-nedc',
        title: 'NEDC Duty Cycle & Battery Heat-Generation Profile',
        paragraphs: [
          'Transient thermal loads were driven using the New European Driving Cycle (NEDC), lasting 1180 s per cycle with a peak vehicle speed of 120 kph and an average speed of 33.9 kph. Multiple cycles were concatenated as a repeated Testing Driving Cycle (TDC) until full depletion of the 17.7 kWh pack.',
          'Pairing the speed profile with pack discharge power captures the intermittent spikes in Joule and electrochemical heat generation produced during highway acceleration segments relative to lower-power urban stop-and-go cruising.',
        ],
        figures: [
          {
            src: './media/btms-nedc.webp',
            alt: 'NEDC vehicle speed profile and corresponding battery heat generation over a 1180-second cycle.',
            figLabel: 'Fig. 2',
            caption:
              'NEDC driving cycle speed trajectory (1180 s per cycle, 120 kph max, 33.9 kph average) and resulting battery heat-generation profile.',
          },
        ],
      },
      {
        id: 'btms-results',
        title: 'COP Performance Surface & Mitigation Pathways',
        paragraphs: [
          'Sweeping cooling-loop outlet pressure and battery heat load in MATLAB mapped a pronounced performance surface across the operating envelope. Optimal pump and heat-exchanger pressure sat above 1.8 bar, keeping parasitic pumping power low relative to rejected thermal duty.',
          'During steady driving conditions (0.5–1 kW battery heat load), the cooling loop achieved a coefficient of performance (COP) between 5 and 11. Under aggressive discharge loads reaching 2 kW, rejected thermal power climbed sharply while auxiliary pump draw rose modestly, driving COP into the 30–40 range. Future mitigation options identified for extreme ambient climates and peak fast-discharge spikes include phase-change material (PCM) coatings for passive transient buffering and comparative evaluation of R-134a coolant against liquid water.',
        ],
        figures: [
          {
            src: './media/btms-cop-surface.webp',
            alt: '3D surface plot of cooling-loop COP versus outlet pressure and battery heat load.',
            figLabel: 'Fig. 3',
            caption:
              'Simulated 3D coefficient of performance (COP) surface vs. pump/HEX outlet pressure and battery heat load across steady (0.5–1 kW → COP 5–11) and aggressive discharge (2 kW → COP 30–40) regimes.',
          },
        ],
        bullets: [
          'Optimal pump/HEX pressure setpoint: > 1.8 bar within the MP150 1.0–1.9 bar envelope.',
          'Steady driving (0.5–1 kW heat load): COP 5–11.',
          'Aggressive discharge (2 kW heat load): COP 30–40.',
          'Follow-on mitigation notes: PCM coatings and R-134a coolant evaluation.',
        ],
      },
    ],
    acknowledgments:
      'Joint simulation study conducted by C. A. Keintjem, M. J. A. Irsan, and N. L. Long using MATLAB and XSteam water-property routines.',
  },

  {
    slug: 'lammps-cnt-fracture',
    category: 'Simulations',
    title:
      'Atomistic Tensile Mechanics & Reactive Bond Rupture of Carbon Nanotubes',
    shortTitle: 'LAMMPS CNT Fracture MD',
    subtitle:
      'Benchmarking non-reactive harmonic force fields (OPLS-AA) against reactive bond-order potentials (AIREBO) in LAMMPS to resolve Young’s modulus, ultimate tensile strength, and catastrophic covalent rupture under uniaxial strain.',
    cardSummary:
      'LAMMPS atomistic tensile simulations comparing unbreakable OPLS-AA (E ≈ 1925.8 GPa) and reactive AIREBO (E ≈ 1728.0 GPa, UTS = 330.04 GPa @ 31.23%, rupture at 33.8%) carbon nanotubes (r = 5.2 Å) with live trajectory playback and 3D strain preview.',
    coverSrc: './media/md-cnt-fracture.mp4',
    coverAlt:
      'Looping LAMMPS molecular dynamics trajectory of a reactive AIREBO carbon nanotube undergoing axial tension and covalent fracture.',
    coverType: 'video',
    coverPoster: './media/md-cnt-ovito.webp',
    kpis: [
      {
        value: '1728 GPa',
        label: 'AIREBO Young’s Mod.',
        sublabel: 'Linear fit (0–2.5% strain)',
      },
      {
        value: '330.04 GPa',
        label: 'Reactive UTS',
        sublabel: 'Peak stress @ 31.23% strain',
      },
      {
        value: '33.8%',
        label: 'Rupture Strain',
        sublabel: 'Toughness ≈ 70.0 GJ/m³',
      },
      {
        value: 'r = 5.2 Å',
        label: 'CNT Geometry',
        sublabel: 'A = πr² = 84.95 Å²',
      },
    ],
    metadata: [
      { label: 'Engine & Vis.', value: 'LAMMPS · OVITO · Python' },
      { label: 'Force Fields', value: 'OPLS-AA (Harmonic) vs. AIREBO (Reactive)' },
      { label: 'Raw Outputs', value: '301 AIREBO / 101 OPLS-AA steps' },
      { label: 'Trajectory', value: '81 Frames · 0–40,000 Timesteps' },
    ],
    sections: [
      {
        id: 'overview',
        title: 'Why Force-Field Physics Governs Fracture Mechanics',
        paragraphs: [
          'Classical molecular dynamics (MD) force fields differ sharply in how they encode covalent C–C bonding. Non-reactive molecular mechanics potentials such as OPLS-AA represent bonds as fixed harmonic springs whose restoring force grows monotonically with extension — useful near equilibrium, but physically unable to dissociate a carbon–carbon bond under extreme tension.',
          'By contrast, the Adaptive Intermolecular Reactive Empirical Bond Order (AIREBO) potential dynamically updates bond order from local coordination geometry, smoothly softening bond stiffness at large strain and enabling realistic covalent rupture. This study runs paired uniaxial tensile tests in LAMMPS on a single-walled carbon nanotube (r = 5.2 Å, cross-sectional area A = 84.95 Å²) to quantify where the two descriptions diverge.',
        ],
        table: {
          title: 'Verified Force-Field & Mechanical Output Comparison',
          columns: ['Metric', 'OPLS-AA (Unbreakable)', 'AIREBO (Reactive Breakable)'],
          rows: [
            ['LAMMPS Unit System', 'real — kcal/(mol·Å³)', 'metal — eV/Å³'],
            ['Conversion Factor to GPa', '6.947695457 (sign-inverted)', '160.2176634'],
            ['Young’s Modulus E (0–2.5%)', '1,925.8 GPa (1.93 TPa)', '1,728.0 GPa (1.73 TPa)'],
            ['Peak Stress (UTS)', '386.45 GPa @ 17.85% (non-ruptured)', '330.04 GPa @ 31.23%'],
            ['Fracture / Rupture Behavior', 'No rupture (harmonic ceiling)', 'Catastrophic rupture @ 33.8%'],
            ['Integrated Energy / Toughness', '36.1 GJ/m³ (up to 18.03% max)', '70.0 GJ/m³ (to fracture)'],
          ],
          caption:
            'Computed directly from raw LAMMPS outputs (breakable.dat and unbreakable.dat) matching the unit-conversion pipeline in plot_stress_strain_comparison.py.',
        },
      },
      {
        id: 'stress-strain',
        title: 'Interactive Stress–Strain Comparison',
        paragraphs: [
          'In the low-strain elastic window (0 ≤ ε ≤ 2.5%), both models yield realistic TPa-scale stiffness consistent with sp² carbon frameworks (1.93 TPa for OPLS-AA vs. 1.73 TPa for AIREBO). Beyond ~5% strain, AIREBO exhibits physically expected nonlinear bond softening, reaching an ultimate tensile strength of 330.04 GPa at 31.23% strain before stress collapses sharply to zero near 33.8%.',
        ],
        widget: 'cnt-stress-strain',
        figures: [
          {
            src: './media/md-cnt-comparison.webp',
            alt: 'LAMMPS stress-strain comparison plot of OPLS-AA unbreakable vs AIREBO breakable carbon nanotubes.',
            figLabel: 'Fig. 1',
            caption:
              'Tensile stress–strain comparison of unbreakable (OPLS-AA) vs. breakable (AIREBO) carbon nanotubes generated from LAMMPS output data.',
          },
          {
            src: './media/md-cnt-hw-4.webp',
            alt: 'Breakable CNT AIREBO stress-strain curve from LAMMPS YAML output.',
            figLabel: 'Fig. 2',
            caption:
              'Breakable CNT (AIREBO) tensile stress–strain curve generated from LAMMPS YAML output.',
          },
        ],
      },
      {
        id: 'trajectory',
        title: 'Bond Rupture Trajectory & Interactive 3D Lattice',
        paragraphs: [
          'Animating all 81 exported LAMMPS frames (timestep 0 to 40,000) shows localized necking and sudden covalent cleavage near the center of the tube, followed by elastic recoil of the severed segments. Use the interactive 3D armchair CNT schematic below to scrub axial strain from 0% to 35% and inspect how bond-stress redistribution precedes fracture.',
        ],
        widget: 'cnt-atomistic',
        figures: [
          {
            src: './media/md-cnt-fracture.mp4',
            alt: 'Looping video of breakable CNT AIREBO tensile deformation and rupture.',
            figLabel: 'Video 1',
            caption:
              'LAMMPS breakable CNT (AIREBO) tensile deformation and fracture trajectory (81 frames, timesteps 0–40,000, 16 fps).',
            mediaType: 'video',
            poster: './media/md-cnt-comparison.webp',
          },
          {
            src: './media/md-cnt-hw-5.webp',
            alt: 'Breakable CNT total energy versus simulation time and tensile force.',
            figLabel: 'Fig. 3',
            caption:
              'Breakable CNT total energy vs. simulation time and tensile force during deformation, capturing the sharp energy release at bond rupture.',
          },
        ],
      },
      {
        id: 'ovito-views',
        title: 'OVITO & LAMMPS-GUI Verification Snapshots',
        paragraphs: [
          'Cross-checking trajectories inside OVITO and LAMMPS-GUI confirmed bond-topology integrity in the harmonic model (frames 1, 16, and 31 stretched indefinitely with zero missing bonds) and cleanly localized bond-breaking regions in the reactive AIREBO simulation.',
        ],
        figures: [
          {
            src: './media/md-cnt-ovito.webp',
            alt: 'OVITO visualization of CNT tensile simulation snapshot at timestep 20000.',
            figLabel: 'Fig. 4',
            caption:
              'OVITO visualization of the CNT tensile simulation snapshot at timestep 20,000.',
          },
          {
            src: './media/md-cnt-hw-6.webp',
            alt: 'OVITO visualization highlighting deformed and fractured region of breakable CNT.',
            figLabel: 'Fig. 5',
            caption:
              'OVITO visualization of the breakable CNT highlighting the deformed and fractured region.',
          },
          {
            src: './media/md-cnt-hw-1.webp',
            alt: 'LAMMPS-GUI slideshow of unbreakable CNT at frames 1, 16, and 31.',
            figLabel: 'Fig. 6',
            caption:
              'LAMMPS-GUI slideshow of the unbreakable CNT (OPLS-AA) at frames 1, 16, and 31 showing continuous harmonic stretching.',
          },
          {
            src: './media/md-cnt-hw-3.webp',
            alt: 'LAMMPS-GUI slideshow of breakable CNT during deformation and fracture.',
            figLabel: 'Fig. 7',
            caption:
              'LAMMPS-GUI slideshow of the breakable CNT (AIREBO) during tensile deformation and fracture.',
          },
        ],
      },
    ],
    acknowledgments:
      'Independent computational mechanics study executed with LAMMPS, Python, and OVITO using verified YAML/DAT outputs from the CNT tensile benchmark suite.',
  },

  {
    slug: 'lammps-fcc-copper',
    category: 'Simulations',
    title: 'Cohesive Energy, Elastic Tensor & Uniaxial Mechanics of Bulk FCC Copper',
    shortTitle: 'Bulk FCC Copper (EAM MD)',
    subtitle:
      'Embedded-atom-method (Cu_u3.eam) molecular dynamics characterization of defect-free 10×10×10 FCC copper (4,000 atoms): 0 K cohesive energy, six-direction Voigt elastic constants with Born stability checks, and asymmetric ±50% uniaxial-strain tension and compression at 300 K.',
    cardSummary:
      'Full LAMMPS mechanical benchmark yielding E_coh = −3.54 eV/atom, C₁₁/C₁₂/C₄₄ = 167.3 / 124.2 / 76.5 GPa (Zener A = 3.55), and 15.75 GPa ideal tensile peak vs. anharmonic compression stiffening.',
    coverType: 'video',
    coverSrc: './media/md-cu-tensile.mp4',
    coverPoster: './media/md-cu-tensile-poster.webp',
    coverAlt:
      'Looping OVITO trajectory of 4,000-atom bulk FCC copper undergoing [001] uniaxial tensile cleavage in LAMMPS.',
    kpis: [
      {
        value: '−3.54 eV/atom',
        label: 'Cohesive Energy (0 K)',
        sublabel: 'E_total = −14,160.0 eV · 4,000 atoms',
      },
      {
        value: '167.3 GPa',
        label: 'Elastic C₁₁ (Born Stable)',
        sublabel: 'C₁₂ = 124.2 · C₄₄ = 76.5 GPa',
      },
      {
        value: '15.75 GPa',
        label: 'Ideal Tensile Peak',
        sublabel: 'At ε = 19.1% (300 K, [001])',
      },
      {
        value: '3.55',
        label: 'Zener Anisotropy A',
        sublabel: 'E_H = 124.7 · E_[100] = 61.4 GPa',
      },
    ],
    metadata: [
      { label: 'Potential & Solver', value: 'LAMMPS · Cu_u3.eam (Foiles–Baskes–Daw)' },
      { label: 'Supercell', value: '10×10×10 FCC (4,000 atoms · a₀ = 3.615 Å)' },
      { label: 'Co-Author', value: 'Christian A. Keintjem & Raphael Antonio' },
      { label: 'Institution', value: 'Sampoerna University (FME Final Project)' },
    ],
    sections: [
      {
        id: 'cu-cohesive',
        title: 'System Construction & Cohesive Energy Verification',
        paragraphs: [
          'A defect-free 10×10×10 single-crystal FCC copper supercell (4,000 atoms, initial box 36.15 × 36.15 × 36.15 Å³, full periodic boundary conditions) was constructed in LAMMPS using the Foiles–Baskes–Daw embedded-atom-method (EAM) potential (Cu_u3.eam).',
          'Conjugate-gradient energy minimization at 0 K converged in a single iteration owing to cubic lattice symmetry, producing a total potential energy of −14,160.00 eV (cohesive energy −3.540 eV/atom, close to the ~3.5 eV/atom experimental value) and residual hydrostatic pressure of −0.028 bar.',
        ],
        table: {
          title: 'Verified Simulation Parameters & Cohesive Output',
          columns: ['Property', 'Simulated Value', 'Reference / Context'],
          rows: [
            ['Lattice Parameter a₀ (0 K / 300 K)', '3.615 Å / 3.631 Å', '+0.45% thermal expansion at 300 K'],
            ['Atom Count / Box', '4,000 atoms · 36.15³ Å³', 'Periodic boundaries (p p p)'],
            ['Cohesive Energy E_coh', '−3.540 eV/atom', 'Experimental Cu ≈ −3.5 eV/atom'],
            ['Minimization Pressure', '−0.028 bar', '1 CG iteration (force-balanced)'],
            ['Loading Protocol', 'NVT 300 K · Δt = 5 fs', 'ε̇ = ±2.0 × 10⁸ s⁻¹ (uniaxial strain)'],
          ],
        },
      },
      {
        id: 'cu-stress-strain',
        title: 'Tension–Compression Asymmetry & Interactive Explorer',
        paragraphs: [
          'After NPT equilibration at 300 K and 0 bar (150,000 steps total), the crystal was loaded in uniaxial strain along [001] with transverse x and y box edges held fixed. In the small-strain regime both tension and compression probe the same harmonic lattice curvature (~146–162 GPa apparent longitudinal stiffness, close to C₁₁ = 167.3 GPa).',
          'At large strain, interatomic anharmonicity drives dramatic asymmetry: tensile loading peaks at 15.75 GPa (19.1% strain) before collapsing to ~2.4 GPa alongside a +292 eV permanent potential-energy increase (~1.8 J/m² estimated surface energy), whereas short-range repulsion under compression stiffens stress to 1.6× tension at 10% strain, 2.2× at 15%, and −387.16 GPa at −50% strain (with a lateral stress symmetry break near −32% and a second structural rearrangement at −45.2%).',
        ],
        widget: 'fcc-copper-mechanics',
        callout: {
          label: 'Data Provenance Note',
          text: 'The interactive curve plots verified LAMMPS .dat outputs bounded to [−50%, +50%] strain matching FCC_Cu_tension_compression.png. At −50.0% compression, the final point is −383.3 GPa in the deduplicated .dat sweep, −387.16 GPa in the written report prose, and −389.77 GPa in FCC_Cu_mechanical_summary.csv due to minor step-averaging/extension differences.',
        },
        figures: [
          {
            src: './media/md-cu-combined.webp',
            alt: 'Combined uniaxial-strain tensile and compressive stress-strain plot of bulk FCC copper.',
            figLabel: 'Fig. 1',
            caption:
              'Combined uniaxial-strain tensile and compressive stress–strain response of bulk FCC copper (300 K, Cu_u3.eam).',
          },
          {
            src: './media/md-cu-tensile.webp',
            alt: 'Tensile stress-strain response of bulk FCC copper showing peak at 19.1% strain.',
            figLabel: 'Fig. 2',
            caption:
              'Uniaxial-strain tensile response along [001] at 300 K showing nonlinear softening to 15.75 GPa peak stress and abrupt collapse.',
          },
        ],
      },
      {
        id: 'cu-elastic',
        title: 'Six-Direction Elastic Stiffness Constants & Born Stability',
        paragraphs: [
          'Anisotropic zero-pressure box relaxation reduced residual stress to the 10⁻⁹–10⁻¹⁰ bar level before applying eight small strains (±0.2%, ±0.4%, ±0.6%, ±0.8%) independently across all six Voigt components (xx, yy, zz, yz, xz, xy). Linear regression recovered exact cubic symmetry with off-axis stresses at ~10⁻¹¹ bar.',
          'The computed constants — C₁₁ = 167.28 GPa, C₁₂ = 124.19 GPa, and C₄₄ = 76.45 GPa — agree closely with room-temperature experimental copper (168 / 121 / 75 GPa) and satisfy all three Born mechanical stability criteria (C₁₁ − C₁₂ = 43.09 GPa > 0, C₁₁ + 2C₁₂ = 415.65 GPa > 0, C₄₄ > 0). Positive Cauchy pressure (+47.73 GPa) confirms many-body metallic bonding, while Zener anisotropy A = 3.55 highlights why E_[100] = 61.4 GPa is less than half the isotropic Hill average (124.7 GPa).',
        ],
        table: {
          title: 'Derived Voigt–Reuss–Hill & Directional Elastic Moduli',
          columns: ['Elastic Property', 'Value', 'Physical Significance'],
          rows: [
            ['C₁₁ / C₁₂ / C₄₄', '167.3 / 124.2 / 76.5 GPa', 'Exp. Cu ≈ 168 / 121 / 75 GPa'],
            ['Bulk Modulus B', '138.55 GPa', '(C₁₁ + 2C₁₂) / 3'],
            ['Shear Modulus (V / R / H)', '54.49 / 37.86 / 46.17 GPa', 'Voigt / Reuss / Hill averages'],
            ['Young’s Modulus E_H / E_[100]', '124.67 / 61.4 GPa', 'Strong directional anisotropy'],
            ['Poisson Ratio ν_H / ν_[100]', '0.350 / 0.426', 'Ductile metallic response'],
            ['Zener Anisotropy A', '3.55', '2C₄₄ / (C₁₁ − C₁₂)'],
            ['Cauchy Pressure', '+47.73 GPa', 'C₁₂ − C₄₄ > 0 (EAM metallic bonding)'],
          ],
        },
        figures: [
          {
            src: './media/md-cu-elastic.webp',
            alt: 'Small-strain Voigt elastic stress-strain linear fits for bulk FCC copper.',
            figLabel: 'Fig. 3',
            caption:
              'Linear small-strain (±0.2% to ±0.8%) elastic stress–strain fits across all six Voigt directions yielding C₁₁, C₁₂, and C₄₄.',
          },
          {
            src: './media/md-cu-compression.webp',
            alt: 'Uniaxial-strain compressive stress-strain response of bulk FCC copper to -50% strain.',
            figLabel: 'Fig. 4',
            caption:
              'Uniaxial-strain compressive stress–strain response to −50% engineering strain highlighting steep repulsive stiffening.',
          },
        ],
      },
      {
        id: 'cu-ovito',
        title: 'OVITO Atomic-Scale Deformation Trajectories & Snapshots',
        paragraphs: [
          'Saved LAMMPS trajectories were rendered in OVITO to visualize the lattice throughout extreme deformation. Under [001] tension, cohesive rupture opens a clean cleavage void across the periodic cross-section consistent with the abrupt energy release above 19.1% strain; under −50% compression, severe planar packing collapse reflects the extreme hydrostatic pressure (~365 GPa mean pressure).',
        ],
        figures: [
          {
            src: './media/md-cu-tensile.mp4',
            alt: 'Looping OVITO trajectory of bulk FCC copper undergoing [001] tensile cleavage.',
            figLabel: 'Video 1',
            caption:
              'OVITO trajectory of 4,000-atom bulk FCC copper under [001] uniaxial tensile loading to cohesive cleavage (51 frames, 5.1 s loop).',
            mediaType: 'video',
            poster: './media/md-cu-tensile-poster.webp',
          },
          {
            src: './media/md-cu-compression.mp4',
            alt: 'Looping OVITO trajectory of bulk FCC copper undergoing uniaxial-strain compression to -50%.',
            figLabel: 'Video 2',
            caption:
              'OVITO trajectory of 4,000-atom bulk FCC copper under uniaxial-strain compression to −50% engineering strain (76 frames, 7.6 s loop).',
            mediaType: 'video',
            poster: './media/md-cu-compression-poster.webp',
          },
          {
            src: './media/md-cu-ovito-tensile.webp',
            alt: 'OVITO atomic snapshots of FCC copper before and after tensile loading.',
            figLabel: 'Fig. 5',
            caption:
              'OVITO atomic snapshots of bulk FCC copper (a, b) prior to loading and (c, d) following [001] tensile rupture.',
          },
          {
            src: './media/md-cu-ovito-compression.webp',
            alt: 'OVITO atomic snapshots of FCC copper before and after compression loading.',
            figLabel: 'Fig. 6',
            caption:
              'OVITO atomic snapshots of bulk FCC copper (a) unloaded and (b) after −50% uniaxial-strain compression.',
          },
        ],
      },
      {
        id: 'cu-limits',
        title: 'Methodological Boundaries & Model Caveats',
        paragraphs: [
          'As documented in the final report, three constraints govern quantitative interpretation of high-strain MD outputs relative to macroscopic copper experiments:',
        ],
        bullets: [
          'High strain rate (2 × 10⁸ s⁻¹): ~11 orders of magnitude faster than quasistatic lab testing (~10⁻³ s⁻¹), suppressing slow thermally activated dislocation relaxation.',
          'Ideal defect-free periodic cell: No pre-existing dislocations, grain boundaries, or free surfaces are present, so 15.75 GPa represents an ideal cohesive peak rather than experimental yield strength.',
          'Uniaxial-strain constraint & EAM range: Fixed lateral edges induce triaxial stress (σ_xx ≈ σ_yy ≈ 0.7σ_zz at 10% tension); beyond 20–30% compression, interatomic spacings fall outside the Cu_u3.eam equilibrium fitting domain, making extreme compressive stresses qualitative.',
        ],
      },
    ],
    acknowledgments:
      'Completed as the Final Project for Fundamentals of Materials Engineering / Molecular Dynamics at Sampoerna University by Christian Abhipraya Keintjem and Raphael Antonio.',
  },

  {
    slug: 'diy-cv-potentiostat',
    category: 'Coding & Embedded',
    title: 'Custom STM32 Cyclic Voltammetry Potentiostat for Supercapacitor Diagnostics',
    shortTitle: 'DIY STM32 CV Potentiostat',
    subtitle:
      'Gated systems design (Gates 1–5) of a battery-isolated, 5-decade ±100 mA cyclic voltammetry potentiostat validated against real measured RHAC supercapacitor EIS spectra, 1,000-corner Monte Carlo stability sweeps, and Virtual HIL firmware tests.',
    cardSummary:
      'Pre-build engineering package (simulated & Virtual HIL verified; not yet bench-assembled) combining STM32F411, DAC8563, ADS1220, ADuM3160 isolation, and Indonesian-stocked BOM (~Rp 1.80M / $110 USD).',
    coverSrc: './media/potentiostat-hardware-preview.webp',
    coverAlt:
      'Isometric technical hardware illustration of the battery-isolated STM32 cyclic voltammetry potentiostat with cutaway PCB, relay bank, heatsinks, dual 3S 18650 power bay, and 3-electrode leads connected to a pouch supercapacitor cell.',
    kpis: [
      {
        value: '99.9%',
        label: '1,000-Corner MC Pass',
        sublabel: 'Min PM: 56.9° CA / 62.8° TIA (nom.)',
      },
      {
        value: '±10 µA–100 mA',
        label: '5-Decade TIA Range',
        sublabel: 'Permanent 200 kΩ loop safety',
      },
      {
        value: '−0.30% / −0.55%',
        label: 'Virtual HIL CV Error',
        sublabel: 'SS_CP 50 mV/s · SS_HP 500 mV/s',
      },
      {
        value: 'Rp 1.80M',
        label: 'Local ID BOM (~$110)',
        sublabel: '49 lines, 100% stocked locally',
      },
    ],
    metadata: [
      { label: 'Verification Status', value: 'Gates 1–5 PASS (Sim & Virtual HIL)' },
      { label: 'Core MCU / Converters', value: 'STM32F411 · DAC8563 · ADS1220' },
      { label: 'Current & Sweep Span', value: '±100 mA · ±2.50 V · 1 mV/s–1 V/s' },
      { label: 'Target DUT', value: 'RHAC EDLC (0.13–13.23 mF, 0.21–10.7 Ω)' },
    ],
    links: [
      {
        label: 'Based on IO Rodeo Backbone',
        href: 'https://github.com/iorodeo/potentiostat',
      },
    ],
    sections: [
      {
        id: 'architecture',
        title: 'CV-Only Architecture & Honest Build Status',
        paragraphs: [
          'Commercial electrochemical workstations cost thousands of dollars and often ship overseas with long lead times. To enable accessible cyclic voltammetry (CV) testing on our lab’s rice-husk activated carbon (RHAC) supercapacitors (0.13–13.23 mF measured; 100 mF–1 F headroom; sub-ohm ESR down to 0.214 Ω), I engineered a CV-only potentiostat using an IO Rodeo Rodeostat backbone augmented with five targeted patches and an Occam’s-Razor cut list removing EIS/FRA, galvanostat, and hardware iR feedback loops.',
          'Rather than improvising on a breadboard first, the design progressed through five audited gates (Gate 0 Charter through Gate 5 Bring-Up Playbook & Pitch Deck), locking a single-source-of-truth specification (design_spec.json v2.1.0) paired with a 49-line bill of materials stocked entirely in Indonesia (~Rp 1,800,500 / ~$110 USD).',
        ],
        callout: {
          label: 'Engineering Transparency — Pre-Build Status',
          text: 'All electrical stability margins, 50 Hz rejection metrics, 5-decade calibration residuals, and cyclic voltammetry curves shown here are verified via SPICE/SciPy simulation against real measured RHAC EIS CSVs and Virtual Hardware-in-the-Loop (HIL) testing. Physical soldering and bench bring-up follow the locked Gate 5 playbook as the next hardware milestone.',
        },
        figures: [
          {
            src: './media/potentiostat-fig0.webp',
            alt: 'Complete system architecture diagram showing STM32F411, ADuM3160 USB isolation, DAC8563, analog front-end, and dual 3S battery rails.',
            figLabel: 'Fig. 0',
            caption:
              'Unified system architecture of the DIY CV-only potentiostat showing signal chain, relay bank, single-supply ADS1220 interface, ADuM3160 USB isolation, and floating dual 3S 18650 power tree.',
          },
        ],
        table: {
          title: 'Locked Electrical & System Specifications (design_spec.json v2.1.0)',
          columns: ['Subsystem', 'Locked Specification', 'Design Rationale'],
          rows: [
            ['Operating Modes', 'CV, OCP, CAL_HOLD (3-el / 2-el)', 'Eliminates EIS/FRA & pulse complexity'],
            ['Analog Rails & Isolation', '±8.50 V (LM317/337), 2× 3S 18650 + ADuM3160', 'Breaks 50 Hz PC ground loop; 2.0 V dropout margin'],
            ['Op-Amps & Boosters', '3× TL072 (DIP-8) + BD139/BD140 Class-AB', 'T_J ≤ 62.0 °C (CA) & 63.4 °C (LM7805) w/ HS'],
            ['DAC & Reconstruction LPF', 'DAC8563 (16-bit) → 0.25× → ±2.50 V, 10.73/107.3 Hz', '76.29 µV/LSB; 4× charge-pump noise reduction'],
            ['ADC & 50 Hz Rejection', 'ADS1220 (24-bit, +3.3 V), 20 SPS / 1 kSPS+boxcar', '−61.0 dB @ 50 mV/s; −47.3 dB @ 500 mV/s'],
            ['TIA Range Switching', 'Permanent 200 kΩ + 4× HK4100F-DC5V-SHG relays', 'Feedback loop never opens during switching'],
          ],
        },
      },
      {
        id: 'stability',
        title: 'Real-EIS Bode Stability & 1,000-Corner Monte Carlo',
        paragraphs: [
          'Supercapacitors with sub-ohm ESR (0.214 Ω) and millifarad-to-farad capacitance severely erode op-amp phase margin. Instead of simulating idealized RC dummy cells, we loaded five real measured lab EIS CSVs (SM_NP_001, SS_CP_001, SS_HP_001, SMHP_8MPa, SMHP_10MPa) plus three synthetic headroom cells (0.13 mF low-ESR to 1 F high/low-ESR) across all five TIA decades — 40 nominal corners total.',
          'Locking C_c = 1.0 nF, R_iso = 10.0 Ω, and per-range feedback capacitors (C_f = 1, 1, 22, 100, 470 nF) achieved ≥ 56.9° CA phase margin and ≥ 62.8° TIA phase margin with no −180° crossing below 5 MHz. Across a 1,000-corner Monte Carlo tolerance sweep (seed = 42), joint pass rate reached 99.90% (CA: 99.90%, TIA: 100.00%) and CAL_HOLD nulling compressed raw gain error (±1.75% max) down to 0.036% RMS.',
        ],
        figures: [
          {
            src: './media/potentiostat-fig1.webp',
            alt: 'Bode stability plot of CA and TIA loops across real measured RHAC EIS impedance.',
            figLabel: 'Fig. 1',
            caption:
              'Analog potentiostat Bode stability analysis evaluated against real measured RHAC EIS impedance spectra and synthetic headroom cells (40 nominal corners).',
          },
          {
            src: './media/potentiostat-fig2.webp',
            alt: '1000-corner Monte Carlo tolerance analysis histogram of phase margins and gain errors.',
            figLabel: 'Fig. 2',
            caption:
              '1,000-corner Monte Carlo tolerance analysis of the analog front-end confirming 99.9% joint stability pass rate and 0.036% RMS post-calibration gain error.',
          },
        ],
      },
      {
        id: 'hil-validation',
        title: '50 Hz Rejection, Firmware Parity & Virtual HIL',
        paragraphs: [
          'The Gate 4 software suite pairs STM32F411CEU6 C++ firmware (verified bit-by-bit against TI DAC8563 SLAS719G and ADS1220 SBAS501C datasheets) with a Python host client communicating via NDJSON over isolated USB CDC. An automated three-way consistency check verified 0.000% drift across design_spec.json, protocol_contract.json, and config_ssot.h (23 constants, 25 pins, 5 ranges).',
          'Time-domain 50 Hz interference simulations showed dual-rate filtering suppresses Indonesia mains error from +24.0% down to −0.29% (−61.0 dB) on SS_CP_001 at 50 mV/s, and from +53.3% down to −0.55% (−47.3 dB) on SS_HP_001 at 500 mV/s. Virtual HIL tests reproduced 5-decade Ohm’s-law calibration (R² = 1.000000, 0.758% raw → 0.0057% post-cal residual) and extracted capacitance within −0.30% (13.191 mF) and −0.55% (5.619 mF) with zero saturation.',
        ],
        figures: [
          {
            src: './media/potentiostat-fig3.webp',
            alt: 'Simulated RHAC cyclic voltammetry response under 50 Hz mains interference.',
            figLabel: 'Fig. 3',
            caption:
              'Simulated RHAC cyclic voltammetry response under 50 Hz mains interference comparing unfiltered waveforms against dual-rate notch/boxcar rejection.',
          },
          {
            src: './media/potentiostat-fig4.webp',
            alt: 'Virtual HIL validation results showing 5-decade calibration and reconstructed CV rectangles.',
            figLabel: 'Fig. 4',
            caption:
              'Virtual hardware-in-the-loop (HIL) validation: 5-decade calibration (R² = 1.000000, 0.0057% residual) and extracted SS_CP_001 / SS_HP_001 CV curves.',
          },
        ],
      },
      {
        id: 'bringup',
        title: 'Local Sourcing & Counterfeit-Defense Playbook',
        paragraphs: [
          'The Gate 5 bring-up playbook establishes strict Stage 0 incoming checks tailored to Indonesian online marketplaces (Tokopedia, Shopee, DigiWare): JFET input-bias screening of TL072CP across a 10 MΩ resistor (< 2 mV pass vs. > 50 mV remarked bipolar fake), DMM reverse-block check on WeAct Black Pill Schottky diode D4 (B5819WS) to avoid back-feeding ADuM3160, 125 Ω coil screening for high-sensitivity HK4100F-DC5V-SHG relays, and > 1 MΩ mica/sil-pad tab isolation checks across all seven heatsink assemblies.',
        ],
        bullets: [
          'Stage 0–1: Incoming counterfeit screening, unpowered short checks, and ±8.507 / +5.00 / +3.30 / +1.650 V rail verification.',
          'Stage 2–3: PlatformIO compile-first check (pio run), DAC8563 DMM midpoint/full-scale test, and 1.000 kΩ dummy loop check with IUPAC sign validation.',
          'Stage 4–7: Automated 5-decade CAL_HOLD calibration (R² ≥ 0.9999) and live RHAC cell CV with post-run Python iR correction (E_corr = E_app − I · R_s).',
        ],
      },
    ],
    acknowledgments:
      'Independent instrumentation engineering project developed to support RHAC supercapacitor testing at Sampoerna University. Audited internally across Gates 1–5 against measured lab EIS data.',
  },

  {
    slug: 'thermotalkers',
    category: 'Coding & Embedded',
    title:
      'Thermotalkers: Open-Hardware Talking Lab Thermometer & Inclusive STEM Outreach',
    shortTitle: 'Thermotalkers (YSEALI Grant)',
    subtitle:
      'Two-part initiative uniting an offline Indonesian LPC speech laboratory thermometer (Part I: Device) with multinational wet-lab chemistry workshops and donations across Indonesia and Malaysia (Part II: Initiative).',
    cardSummary:
      'YSEALI Seeds for the Future ($5,000 USD) open-hardware Arduino Nano & Talkie LPC thermometer paired with SLB-A Jakarta & Johor Bahru chemistry workshops — 90+ devices donated.',
    coverSrc: './media/thermotalkers-hero-3128.webp',
    coverAlt:
      'Thermotalkers inclusive STEM chemistry workshop showing blind and low-vision students using the talking laboratory thermometer.',
    kpis: [
      {
        value: '$5,000 USD',
        label: 'YSEALI Seeds Grant',
        sublabel: 'U.S. Mission to ASEAN · 2025',
      },
      {
        value: '90+',
        label: 'Devices Distributed',
        sublabel: 'Jakarta (ID) & Johor Bahru (MY)',
      },
      {
        value: '50+',
        label: 'Youth & Educators',
        sublabel: 'Inclusive chemistry workshops',
      },
      {
        value: '10 Iterations',
        label: 'Firmware Tracked',
        sublabel: 'v1 → v5_4Indo_ImprovedInterval',
      },
    ],
    metadata: [
      { label: 'Role', value: 'Founder & Project Leader' },
      { label: 'Timeline', value: 'April 2024 – January 2026' },
      { label: 'Team Scale', value: '5 Core Members · 30 Volunteers' },
      { label: 'Repository', value: 'Chripsss/Thermotalkers (C++ / Arduino)' },
    ],
    recognition:
      'YSEALI Seeds for the Future 2025 Grant Awardee ($5,000 USD), supported by the U.S. Mission to ASEAN and implemented by Biji-biji Initiative.',
    links: [
      {
        label: 'GitHub: Chripsss/Thermotalkers',
        href: 'https://github.com/Chripsss/Thermotalkers',
      },
      {
        label: 'Live Onshape Assembly V4',
        href: 'https://cad.onshape.com/documents/8980ee64fae7dcde96c3e1ee/w/b0fc9457772dae52b31b9e12/e/db6b0db92af0a8c1e0c79672',
      },
    ],
    sections: [
      {
        id: 'part-1-device',
        title: 'Part I · The Device — Open-Hardware Assistive Thermometer',
        paragraphs: [
          'Standard glass and LCD laboratory thermometers exclude blind and low-vision students from tracking exothermic and endothermic reactions independently. Thermotalkers replaces expensive imported talking instruments with a reproducible, offline, battery-powered Indonesian audio thermometer built from commodity components and open-source firmware.',
          'The hardware chain pairs an NTC 10 kΩ (β = 3950) thermistor probe and 10 kΩ fixed-resistor voltage divider on an Arduino Nano V3.0 analog input (A0) with on-device Talkie Linear Predictive Coding (LPC) speech output routed through an SJ1-355 3.5 mm TRS audio jack — zero internet connection or cloud TTS dependencies required. An SPDT toggle switch controls 9V battery power across a half-size solderless breadboard prototype layout before enclosure assembly.',
        ],
        widget: 'thermotalkers-assembly',
        figures: [
          {
            src: './media/thermotalkers-working-principle.svg',
            alt: 'Graphical illustration of the four-stage Thermotalkers working principle: NTC thermistor sensing, Arduino Nano v5.4 predictive smoothing, offline Talkie LPC speech synthesis, and accessible audio readout.',
            figLabel: 'Fig. 1a',
            caption:
              'Graphical illustration of the four-stage Thermotalkers working principle: NTC thermistor sensing, Arduino Nano v5.4 predictive smoothing, offline Talkie LPC speech synthesis, and accessible audio readout.',
          },
          {
            src: './media/thermotalkers-demo.mp4',
            alt: 'Closeup product demonstration video of the Thermotalkers assistive talking thermometer with 3.5 mm audio jack plug-in.',
            figLabel: 'Video 1',
            caption:
              'Thermotalkers hardware demonstration excerpt (00:46.0–01:00.0 from Thermo_ENG_1.mp4) showing 3.5 mm audio jack connection and live spoken temperature readout.',
            mediaType: 'video',
            poster: './media/thermotalkers-demo-poster.webp',
          },
          {
            src: './media/thermotalkers-cirkit-wiring.webp',
            alt: 'Cirkit Designer breadboard wiring schematic showing Arduino Nano V3.0, SJ1-355 3.5 mm audio jack, NTC thermistor, 10 kOhm resistors, SPDT toggle switch, and 9V battery.',
            figLabel: 'Fig. 1',
            caption:
              'Reproducible Cirkit Designer wiring schematic: Arduino Nano V3.0, SJ1-355 3.5 mm TRS audio jack, NTC 10 kΩ thermistor probe, 10 kΩ divider resistors, SPDT toggle switch, and 9V battery on a half-size breadboard.',
          },
          {
            src: './media/thermotalkers-rd-1.webp',
            alt: 'Thermotalkers early R&D hardware prototyping bench photo.',
            figLabel: 'Fig. 2a',
            caption:
              'R&D electronics prototyping and bench calibration of the thermistor sensing stage and spoken readout firmware.',
          },
          {
            src: './media/thermotalkers-rd-mfg.webp',
            alt: 'Thermotalkers small-batch manufacturing and enclosure assembly photo.',
            figLabel: 'Fig. 2b',
            caption:
              'Small-batch device assembly and manufacturing run preparing units for school workshops and donation.',
          },
        ],
        table: {
          title: 'Table 1 · Reproducible Prototype Bill of Materials (Cirkit Designer Schematic)',
          columns: ['Component', 'Specification / Part', 'Qty', 'Role in Circuit'],
          rows: [
            ['Microcontroller', 'Arduino Nano V3.0 (ATmega328P)', '1', 'ADC sampling, Steinhart–Hart & Talkie LPC synthesis'],
            ['Temperature Sensor', 'NTC Thermistor Probe (10 kΩ @ 25 °C, β = 3950)', '1', 'Immersible analog temperature sensing node'],
            ['Audio Output Jack', 'SJ1-355 3.5 mm TRS Audio Jack', '1', 'Connects wired earphones or external speaker'],
            ['Fixed Resistors', '10 kΩ Resistor (breadboard network)', '3', 'Voltage-divider & reference conditioning network'],
            ['Power Switch', 'SPDT Toggle Switch', '1', 'Manual 9V battery power disconnect'],
            ['Power Source', '9V Battery + Snap Connector', '1', 'Portable standalone power to Nano VIN/GND'],
            ['Prototyping Base', 'Half-Size Solderless Breadboard (30 col.)', '1', 'Reproducible solderless assembly & bench testing'],
          ],
          caption:
            'Matched directly to the verified Cirkit Designer schematic (Fig. 1).',
        },
      },
      {
        id: 'part-1-firmware',
        title: 'Part I · Firmware & Signal-Processing Architecture (v5.4)',
        paragraphs: [
          'The public repository (Chripsss/Thermotalkers, 29 tracked files across 10 sketch iterations from v1 through v5_4Indo_ImprovedInterval) tracks the evolution from fixed-interval English readouts to adaptive, slope-aware Indonesian narration built specifically for live wet-lab titration and calorimetry.',
          'Raw ADC readings on pin A0 are linearized via the Steinhart–Hart beta model, stabilized with an exponential moving average (EMA_ALPHA = 0.20), and monitored with an 8-sample ring-buffer slope estimator (calcSlopeDegPerSec). When temperature shifts rapidly, predictive lead-time narration triggers spoken updates early so students track reaction transients without lag.',
        ],
        table: {
          title: 'Table 2 · Verified Firmware Parameters (Chripsss/Thermotalkers)',
          columns: ['Parameter / Module', 'Repository Value', 'Function'],
          rows: [
            ['Latest Sketch', 'thermotalker_code_v5_4Indo_ImprovedInterval', 'Adaptive integer/decimal readout'],
            ['Speech Engine', 'Talkie LPC + Vocab_ID_Large.h (PROGMEM)', 'Offline Indonesian spoken numerals & words'],
            ['Thermistor Model', 'NTC 10 kΩ, β = 3950, R_fixed = 10 kΩ, T₀ = 298.15 K', 'Buffered analog measurement on pin A0'],
            ['Smoothing & Slope', 'EMA_ALPHA = 0.20 · 8-sample ring buffer', 'Suppresses ADC jitter without lag'],
            ['Predictive Triggers', 'LEAD_TIME_S = 0.60 s · SLOPE_FAST_THRESH = 0.40 °C/s', 'Pre-empts narration delta ≥ 0.30 °C'],
            ['Audio Amplifier Mute', 'AUDIO_MUTE_PIN = D6', 'Prevents idle hiss between readouts'],
          ],
          caption:
            'Extracted directly from Chripsss/Thermotalkers public source headers (snapshot 2026-12-28).',
        },
      },
      {
        id: 'part-2-initiative',
        title: 'Part II · The Initiative — Multinational Inclusive STEM Outreach',
        paragraphs: [
          'Beyond hardware engineering, Thermotalkers operates as a multinational outreach initiative funded by the $5,000 USD YSEALI Seeds for the Future 2025 grant (U.S. Mission to ASEAN, implemented by Biji-biji Initiative) in collaboration with IMechE Sampoerna University Student Chapter. Across Indonesia and Malaysia, a team of 5 core members and 30 volunteers fabricated, calibrated, and donated 90+ units while delivering hands-on accessible chemistry workshops reaching 50+ visually impaired youth and educators.',
          'The documented Thermotalkers Collaboration Workshop 2025 took place on Friday, 3 October 2025 (08:00–11:00 WIB) at SLB-A Pembina Tingkat Nasional Jakarta (Jl. Pertanian Raya No. 12, Lebak Bulus, Cilandak, South Jakarta). Ten participating SMPLB students (grades VII–IX; 9 totally blind, 1 low vision — aggregate only) joined accompanying educators and 6–10 on-site volunteers (18 total volunteers across cohorts 2023–2025 spanning Mechanical Engineering, Industrial Engineering, Information Systems, Management, Psychology, VCD, and English Education) to run live exothermic (KOH + water) and endothermic (HNO₃ + water) experiments independently.',
        ],
        figures: [
          {
            src: './media/thermotalkers-yseali-cert.webp',
            alt: 'YSEALI Seeds for the Future 2025 Completion Certificate signed by U.S. Mission to ASEAN and Biji-biji Initiative.',
            figLabel: 'Fig. 3',
            caption:
              'YSEALI Seeds for the Future 2025 Completion Certificate signed by Joy M. Sakurai (Chargé d’Affaires a.i., U.S. Mission to ASEAN) and Nalindra Pelekai (Chief Program Officer, Biji-biji Initiative).',
          },
          {
            src: './media/thermotalkers-workshop-1.webp',
            alt: 'Thermotalkers Collaboration Workshop 2025 briefing session at SLB-A Pembina Tingkat Nasional Jakarta.',
            figLabel: 'Fig. 4a',
            caption:
              'Thermotalkers Collaboration Workshop 2025 briefing and tactile orientation at SLB-A Pembina Tingkat Nasional Jakarta (3 October 2025).',
          },
          {
            src: './media/thermotalkers-workshop-2.webp',
            alt: 'Student performing gloved beaker temperature measurement during chemistry experiment.',
            figLabel: 'Fig. 4b',
            caption:
              'Hands-on exothermic (KOH + water) and endothermic (HNO₃ + water) beaker temperature measurements with gloved tactile guidance.',
          },
          {
            src: './media/thermotalkers-workshop-3.webp',
            alt: 'Batch of assembled Thermotalkers units prepared in shipping box for donation.',
            figLabel: 'Fig. 4c',
            caption:
              'Batch of calibrated Thermotalkers devices boxed and staged for distribution across partner schools.',
          },
          {
            src: './media/thermotalkers-workshop-4.webp',
            alt: 'Closeup of an assembled Thermotalkers unit alongside its printed instruction manual.',
            figLabel: 'Fig. 4d',
            caption:
              'Assembled Thermotalkers unit paired with its accessible classroom instruction manual for educator onboarding.',
          },
        ],
        bullets: [
          'Event: Thermotalkers Collaboration Workshop 2025 — Friday, 3 Oct 2025 (08:00–11:00 WIB) at SLB-A Pembina Tingkat Nasional Jakarta.',
          'Experiments performed: live device demonstration, exothermic reaction (KOH + water), and endothermic reaction (HNO₃ + water).',
          'Multinational reach: 90+ devices donated and 50+ visually impaired youth and educators engaged across Jakarta (Indonesia) and Johor Bahru (Malaysia).',
          'Organizational approvals & mentorship: Christian Abhipraya Keintjem (Head of Thermotalkers Team / Head of UKM), Dr. Kushendarsyah Saptaji (UKM Advisor), Nadya Geraldine (Student Executive Board President), Arry Andriansyah (Student Enrichment & Org. Dev.), and Farrah Mahdaly (Head of Student & Alumni Affairs).',
        ],
      },
    ],
    acknowledgments:
      'Funded by the U.S. Mission to ASEAN through YSEALI Seeds for the Future 2025 ($5,000 USD), implemented by Biji-biji Initiative, and organized in collaboration with IMechE Sampoerna University Student Chapter. Individual student names are omitted for privacy.',
  },

  {
    slug: 'cps-rover-iot',
    category: 'Coding & Embedded',
    title: 'ROS 2 Differential-Drive Localization & Wireless Sports-Science IoT Telemetry',
    shortTitle: 'ROS 2 Rover & IoT Telemetry',
    subtitle:
      'Embedded robotics and multi-station sensor architecture developed at the Sampoerna University Cyber Physical Systems Lab — spanning Gazebo/EKF rover localization (Chripsss/rover_ws) and ESP32 RFID/HTTP sports telemetry (Chripsss/SportHub).',
    cardSummary:
      'Six custom ROS 2 packages implementing wheel-odometry, IMU republishing, 30 Hz EKF fusion, and RPLIDAR A1M8 / SLAM Toolbox mapping alongside a multi-station ESP32/Arduino athlete-timing and MySQL telemetry suite.',
    coverSrc: './media/ros2-rviz-lidar-scan.webp',
    coverAlt:
      'Live RViz2 window showing 360-degree RPLIDAR A1M8 /scan point cloud outlining indoor wall geometry on ROS 2 Jazzy.',
    kpis: [
      {
        value: '6 Packages',
        label: 'ROS 2 Authored Source',
        sublabel: 'Under src/ in Chripsss/rover_ws',
      },
      {
        value: '30 Hz EKF',
        label: 'State Estimation',
        sublabel: 'robot_localization 2D fusion',
      },
      {
        value: '5 Drill Domains',
        label: 'SportHub Telemetry',
        sublabel: 'Sprint, agility, reaction, wall, shot',
      },
      {
        value: '10 Months',
        label: 'CPS Lab Tenure',
        sublabel: 'June 2025 – April 2026',
      },
    ],
    metadata: [
      { label: 'Laboratory', value: 'Sampoerna University CPS Lab' },
      { label: 'Timeline', value: 'June 2025 – April 2026' },
      { label: 'Stack', value: 'ROS 2 Jazzy · RPLIDAR A1M8 · SLAM Toolbox · RViz2 · ESP32' },
      { label: 'Repositories', value: 'Chripsss/rover_ws & Chripsss/SportHub' },
    ],
    links: [
      {
        label: 'GitHub: Chripsss/rover_ws',
        href: 'https://github.com/Chripsss/rover_ws',
      },
      {
        label: 'GitHub: Chripsss/SportHub',
        href: 'https://github.com/Chripsss/SportHub',
      },
    ],
    sections: [
      {
        id: 'rover-localization',
        title: 'Differential-Drive Rover Localization (Chripsss/rover_ws)',
        paragraphs: [
          'As a Research Assistant at the Sampoerna University Cyber Physical Systems (CPS) Lab, I modeled and implemented differential-drive robot odometry and localization in ROS 2 Jazzy on Linux. The authored workspace contains six packages under src/ supporting both Gazebo Ignition (Humble) and modern Gazebo (Iron+/Jazzy) via conditional package.xml dependencies and ros_gz_bridge.',
          'Sensor fusion combines wheel Hall-effect RPM encoder odometry and IMU measurements inside both a robot_localization Extended Kalman Filter (ekf_filter_node at 30 Hz in 2D mode, publishing /tf) and a custom C++ Kalman filter node. Supporting hardware-interface nodes handle gamepad teleoperation and serial motor commands via libserial-dev.',
        ],
        table: {
          title: 'Verified ROS 2 Package Architecture (Chripsss/rover_ws/src/)',
          columns: ['Package', 'Key Source Files', 'Responsibility'],
          rows: [
            ['halleffect_controller', 'simple_controller.cpp, noisy_controller.cpp, rpm_republisher.cpp', 'Differential-drive kinematics & noisy wheel odometry'],
            ['rover_localization', 'ekf.yaml, kalman_filter.cpp, imu_republisher.cpp', '30 Hz EKF fusion & custom C++ Kalman filter'],
            ['rover_description', 'rover.urdf.xacro, rover_ros2_control.xacro', 'URDF kinematics & ros2_control simulation plugins'],
            ['rover_firmware', 'simple_serial_transmitter.cpp', 'Serial microcontroller motor bridge (libserial-dev)'],
            ['rover_utils', 'trajectory_drawer.cpp', 'Real-time path/trajectory visualization node'],
            ['urdf_tutorial_cpp', 'Reference URDF package', 'Simulation scaffolding & verification'],
          ],
          caption:
            'Note: the rover_ws GitHub repo also commits colcon build/install/log artifacts; authored source lives in these six src/ packages.',
        },
      },
      {
        id: 'ros2-lidar-slam',
        title: '2D LiDAR Perception, TF Chain & SLAM Toolbox (RPLIDAR A1M8)',
        paragraphs: [
          'Documented hardware bring-up integrated a SLAMTEC RPLIDAR A1M8 360° laser scanner over /dev/ttyUSB0 (115200 baud) on Ubuntu 24.04 / ROS 2 Jazzy. Initial USB-serial diagnostics resolved Linux brltty driver contention and verified live streaming (theta, Dist, Q) samples via rplidar_sdk (ultra_simple) prior to ROS 2 driver handoff.',
          'Launching rplidar_ros (rplidar_a1_launch.py, use_scan_mode:=false) or sllidar_ros2 (view_sllidar_a3_launch.py) aggregates sequential angular rays into 360° sensor_msgs/LaserScan frames on /scan, visualized in RViz2 at 30 Hz. Establishing the canonical map → odom → base_link → laser transform chain enables Iterative Closest Point (ICP) scan matching and real-time occupancy-grid mapping with ros-jazzy-slam-toolbox (async_slam_toolbox_node), exported as my_map.yaml / my_map.pgm via nav2_map_server map_saver_cli.',
        ],
        figures: [
          {
            src: './media/ros2-rviz-lidar-scan.webp',
            alt: 'Live RViz2 window showing 360-degree RPLIDAR A1M8 /scan point cloud outlining room walls at 30 Hz.',
            figLabel: 'Fig. 1',
            caption:
              'Live RViz2 visualization of /scan (sensor_msgs/LaserScan, intensity-colored points at 30 fps) capturing indoor wall geometry with the RPLIDAR A1M8 on ROS 2 Jazzy.',
          },
          {
            src: './media/ros2-rplidar-a1m8.webp',
            alt: 'SLAMTEC RPLIDAR A1M8-R6 360-degree laser scanner development kit with USB serial adapter.',
            figLabel: 'Fig. 2',
            caption:
              'SLAMTEC RPLIDAR A1M8-R6 360° laser scanner development kit and USB-to-serial interface board used for 2D LiDAR perception and SLAM mapping.',
          },
        ],
      },
      {
        id: 'sporthub-telemetry',
        title: 'Multi-Station Sports-Science IoT Telemetry (Chripsss/SportHub)',
        paragraphs: [
          'In parallel at the CPS Lab, I developed wireless ESP32 and Arduino peripheral nodes (including UDP-based wireless IoT speed-tracking peripherals reported in lab milestones) and integrated them with a modular sports-science timing and registration suite archived in Chripsss/SportHub (98 tracked files across C++, Python, PHP, and SQL).',
          'Five drill domains — Sprint, Agility, Reaction, Smart Wall, and Shooting Accuracy — connect RFID athlete onboarding (via serial UID reads into a Python Tkinter client using pymysql) with paired wireless button stations, LED rings, agility gate poles, and local PHP/MySQL HTTP ingestion endpoints backed by display.sql.',
        ],
        bullets: [
          'Sprint & Agility nodes: SPRINT32_LEFT/RIGHT, SPRINT_FINALE, AGILITY_FINALE3, and wireless Pole1–3 / Station1–6 sketches.',
          'Reaction & Smart Wall nodes: ButtonStation_Latest_RFID_wPairing.ino with LED rings, buzzers, and wireless pairing.',
          'Backend stack: PHP GET endpoints (AGILITY32.php, REACTION_TRAINING32.php, SPRINT32_LEFT/RIGHT.php, SMART_WALL32.php, SHOOTING_ACCURACY32.php) plus test_send_data.py smoke test.',
        ],
      },
    ],
    acknowledgments:
      'Developed at the Cyber Physical Systems (CPS) Laboratory, Faculty of Engineering and Technology, Sampoerna University (June 2025 – April 2026).',
  },

  {
    slug: 'rapidcad-2026',
    category: 'CAD Projects',
    title: 'RapidCAD 2026: National Siemens NX Workshop & Speed Modeling Tournament',
    shortTitle: 'RapidCAD 2026 National CAD',
    subtitle:
      'National-scale dual-phase CAD competency program organized by IMechE Sampoerna University Student Chapter under the theme “Precision and Persistence” — uniting a 4.5-hour certified Siemens NX workshop with a live 5-hour speed modeling finals across 8 Indonesian universities.',
    cardSummary:
      'Founded and supervised Indonesia’s national dual-phase Siemens NX workshop and live Speed Modeling Tournament (24 Jan & 6 Feb 2026) — 100+ total participants, 22 finalists across 8 universities, and a 24-member organizing committee.',
    coverSrc: './media/rapidcad-winners.webp',
    coverAlt:
      'RapidCAD 2026 National Winners Podium with Chapter President Christian A. Keintjem and UKM Advisor Dr. Kushendarsyah Saptaji.',
    kpis: [
      {
        value: '8 Universities',
        label: 'National Representation',
        sublabel: 'ITB, ITS, UGM, SU, UNJ, UMB, UNTIRTA, UMS',
      },
      {
        value: '22 Finalists',
        label: 'Tournament Competitors',
        sublabel: 'Selected for live finals · 100+ program reach',
      },
      {
        value: '4.5 h + 5 h',
        label: 'Dual-Phase Execution',
        sublabel: '24 Jan Workshop · 6 Feb Live Finals',
      },
      {
        value: '24 Committee',
        label: 'Organizing Team',
        sublabel: 'IMechE SU Chapter · Trello Kanban',
      },
    ],
    metadata: [
      { label: 'Role', value: 'Founder & Executive Supervisor · IMechE SU President' },
      { label: 'Program Dates', value: '24 Jan 2026 & 6 Feb 2026' },
      { label: 'Organizer', value: 'IMechE Sampoerna University Student Chapter' },
      { label: 'Theme & Platform', value: '“Precision and Persistence” · Siemens NX & CAD' },
    ],
    recognition:
      'National-scale dual-phase CAD competency program organized by IMechE Sampoerna University Student Chapter (SUSC) with industry workshop support from Hitachi Sunway.',
    sections: [
      {
        id: 'rapidcad-overview',
        title: 'Dual-Phase Program Architecture & Industry Alignment',
        paragraphs: [
          'RapidCAD 2026 was designed to bridge formal undergraduate mechanical engineering coursework and the efficiency-driven demands of modern industrial CAD workflows. Operating under the theme “Precision and Persistence,” the program combined structured software upskilling with timed, high-pressure modeling execution.',
          'Phase I opened on 24 January 2026 with an offline 4.5-hour professional Siemens NX workshop led by two certified industry experts in partnership with Hitachi Sunway. Phase II followed on 6 February 2026 as a 5-hour live national Speed Modeling Tournament featuring dual-screen projection, live commentary, and broadcast recording at Sampoerna University, Jakarta.',
        ],
        figures: [
          {
            src: './media/rapidcad-workshop.webp',
            alt: 'Engineering students attending the hands-on Siemens NX workshop inside Sampoerna University computer lab.',
            figLabel: 'Fig. 1a',
            caption:
              'Phase I · Offline Siemens NX workshop in the Sampoerna University computer lab (24 Jan 2026, ~4.5 hours) featuring two certified industry experts.',
          },
          {
            src: './media/rapidcad-stage.webp',
            alt: 'RapidCAD 2026 main stage flanked by twin projection screens during the live tournament ceremony.',
            figLabel: 'Fig. 1b',
            caption:
              'Phase II · Main stage, dual projection setup, livestream rig, and audience seating at Sampoerna University (6 Feb 2026, ~5 hours).',
          },
        ],
      },
      {
        id: 'rapidcad-universities',
        title: 'National Footprint — 8 Indonesian Universities',
        paragraphs: [
          'The finals brought together 22 student competitors representing 8 engineering universities across Indonesia — spanning West Java, Central Java, East Java, Banten, and Jakarta. Individual competitor names from the official attendance roster are omitted here for privacy.',
        ],
        table: {
          title: 'Table 1 · Official RapidCAD 2026 Finalist Distribution by University',
          columns: ['University', 'City / Region', 'Finalists'],
          rows: [
            ['Sampoerna University (SU)', 'Jakarta', '10'],
            ['Institut Teknologi Bandung (ITB)', 'Bandung', '2'],
            ['Universitas Gadjah Mada (UGM)', 'Yogyakarta', '2'],
            ['Universitas Negeri Jakarta (UNJ)', 'Jakarta', '2'],
            ['Universitas Mercu Buana (UMB)', 'Jakarta', '2'],
            ['Universitas Sultan Ageng Tirtayasa (UNTIRTA)', 'Cilegon / Banten', '2'],
            ['Institut Teknologi Sepuluh Nopember (ITS)', 'Surabaya', '1'],
            ['Universitas Muhammadiyah Surakarta (UMS)', 'Surakarta', '1'],
            ['Total National Finals Roster', '8 Universities', '22'],
          ],
          caption:
            'Counts tabulated directly from the official RapidCAD 2026 Final Report participant roster (individual names omitted for privacy).',
        },
        figures: [
          {
            src: './media/rapidcad-cohort.webp',
            alt: 'Full group photograph of RapidCAD 2026 finalists, committee members, and faculty advisor.',
            figLabel: 'Fig. 2a',
            caption:
              'Full RapidCAD 2026 national cohort group photograph bringing together finalists across 8 universities, the 24-member organizing committee, and faculty advisor.',
          },
          {
            src: './media/rapidcad-audience.webp',
            alt: 'Participants and student spectators watching live tournament proceedings.',
            figLabel: 'Fig. 2b',
            caption:
              'Audience and competing university delegations observing the live national Speed Modeling finals.',
          },
        ],
      },
      {
        id: 'rapidcad-finals-ops',
        title: 'Live Finals Execution & Operational Takeaways',
        paragraphs: [
          'As Chapter President / Head of UKM, I oversaw a 24-member organizing committee structured with Trello Kanban and Sprint workflows — coordinating technical problem design, industry alignment, and live event logistics alongside Project Officer Daver Azriel Putra and UKM Advisor Assoc. Prof. Dr. Kushendarsyah Saptaji.',
          'Post-event review documented concrete operational improvements for subsequent editions of the national competition.',
        ],
        figures: [
          {
            src: './media/rapidcad-hero-duel.webp',
            alt: 'Two finalists modeling side by side under timed competition conditions at RapidCAD 2026.',
            figLabel: 'Fig. 3a',
            caption:
              'Head-to-head live finals modeling round displaying real-time CAD screens on stage projection during the 6 Feb 2026 tournament.',
          },
          {
            src: './media/rapidcad-winners.webp',
            alt: 'RapidCAD 2026 winners podium holding plaques and certificates alongside Christian Keintjem and Dr. Kushendarsyah Saptaji.',
            figLabel: 'Fig. 3b',
            caption:
              'National winners podium with Chapter President Christian A. Keintjem (left) and UKM Advisor Dr. Kushendarsyah Saptaji (right) on 6 Feb 2026.',
          },
        ],
        bullets: [
          'Event flow & announcement script: Lock final podium announcement sequence and stage run-throughs with MC and committee leads.',
          'MC & commentator boundaries: Separate live CAD play-by-play commentary from ceremony hosting duties to prevent overlap.',
          'Liaison Officer (LO) wayfinding: Deploy clearer campus signage and LO escort checkpoints for visiting out-of-town universities.',
          'Projector & livestream lighting: Manage floor traffic around projection cones and balance ambient window lighting for broadcast clarity.',
        ],
      },
    ],
    acknowledgments:
      'Organized by Institution of Mechanical Engineers (IMechE) Sampoerna University Student Chapter (SUSC) under Chapter President / Head of UKM Christian Abhipraya Keintjem, Project Officer Daver Azriel Putra, and UKM Advisor Assoc. Prof. Dr. Kushendarsyah Saptaji, with industry workshop support from Hitachi Sunway. Individual competitor names are omitted for privacy.',
  },
];

export const RAPIDCAD_SHOWCASE: RapidCadShowcaseData = {
  kicker: 'Mechanical Design Leadership · National Competition',
  title: 'RapidCAD 2026: National Siemens NX Workshop & Speed Modeling Tournament',
  period: 'January – February 2026 · IMechE SU Student Chapter',
  summary:
    'Founded and supervised Indonesia’s national dual-phase Siemens NX workshop and live Speed Modeling Tournament with Hitachi Sunway under the theme “Precision and Persistence,” uniting mechanical engineering students across 8 universities.',
  heroImageSrc: './media/rapidcad-winners.webp',
  heroImageAlt:
    'RapidCAD 2026 National Winners Podium with Chapter President Christian A. Keintjem and Dr. Kushendarsyah Saptaji.',
  metrics: [
    { value: '100+', label: 'Total Participants', sublabel: 'Workshop & tournament' },
    { value: '8 Universities', label: 'National Reach', sublabel: 'ITB, ITS, UGM, SU & more' },
    { value: '22 Finalists', label: 'Live Finals Roster', sublabel: 'Hitachi Sunway · Siemens NX' },
  ],
  tags: ['Siemens NX', 'RapidCAD 2026', 'Hitachi Sunway', 'IMechE SU Chapter'],
  routeSlug: 'rapidcad-2026',
  ctaLabel: 'View Event Overview',
};

export const COMMITTEE_POSITIONS: CommitteePositionItem[] = [
  {
    id: 'imeche-president',
    role: 'President / Head of Chapter (UKM)',
    organization: 'Institution of Mechanical Engineers (IMechE) · Sampoerna University Student Chapter (SUSC)',
    period: 'Mar 2025 – Jun 2026',
    scopeTag: 'Executive Committee',
    summary:
      'Led overall chapter governance, technical programming, and cross-university collaborations for Sampoerna University’s mechanical engineering student chapter.',
    highlights: [
      'Directed executive and event committees using Trello Kanban and Sprint workflows.',
      'Supervised national-scale CAD, public speaking, and assistive-technology outreach initiatives across Indonesia.',
      'Represented the chapter alongside UKM Advisor Assoc. Prof. Dr. Kushendarsyah Saptaji and institutional stakeholders.',
    ],
  },
  {
    id: 'rapidcad-supervisor',
    role: 'Founder & Executive Supervisor',
    organization: 'RapidCAD 2026 · IMechE SUSC × Hitachi Sunway',
    period: 'Jan – Feb 2026',
    scopeTag: 'Competition Committee',
    summary:
      'Created and oversaw Indonesia’s national dual-phase Siemens NX workshop and live Speed Modeling Tournament under the theme “Precision and Persistence.”',
    highlights: [
      'Supervised a 24-member organizing committee from technical problem framing through live dual-screen finals.',
      'Engaged 100+ total participants and 22 finalists across 8 universities (SU, ITB, UGM, UNJ, UMB, UNTIRTA, ITS, UMS).',
      'Coordinated industry workshop delivery with two certified Siemens NX specialists via Hitachi Sunway.',
    ],
    routeSlug: 'rapidcad-2026',
    ctaLabel: 'View Event Overview',
  },
  {
    id: 'tedx-su-head-events',
    role: 'Head of Event Division',
    organization: 'TEDxSampoernaUniversity 2026',
    period: 'Sep 2025 – Mar 2026',
    scopeTag: 'Event Division Lead',
    summary:
      'Oversaw, coordinated, and organized event planning for TEDxSampoernaUniversity 2026 in Jakarta using the Kanban framework via Trello.',
    highlights: [
      'Coordinated venue and event planning in collaboration with @america Jakarta and Taman Ismail Marzuki Jakarta.',
      'Directed Event Division workflows and milestone tracking via Trello Kanban.',
    ],
  },
  {
    id: 'thermotalkers-leader',
    role: 'Founder & Project Leader (Head of Thermotalkers Team)',
    organization: 'Thermotalkers · US-ASEAN YSEALI Seeds for the Future 2025',
    period: 'Apr 2024 – Jan 2026',
    scopeTag: 'Multinational Committee',
    summary:
      'Founded and directed a cross-disciplinary student committee engineering and distributing offline Indonesian talking thermometers for visually impaired STEM students.',
    highlights: [
      'Managed 5 core leads and 30 volunteers across Indonesia and Malaysia.',
      'Delivered 90+ assistive devices and wet-lab chemistry workshops reaching 50+ youth and educators in Jakarta and Johor Bahru.',
      'Awarded $5,000 USD YSEALI Seeds for the Future grant in partnership with Biji-biji Initiative and IMechE SUSC.',
    ],
    routeSlug: 'thermotalkers',
    ctaLabel: 'Explore Initiative Dossier',
  },
  {
    id: 'sofe-project-lead',
    role: 'Project Lead — Institutional & National Rounds',
    organization: 'IMechE Speak Out for Engineering (SOfE) 2025 Indonesia',
    period: 'Aug – Oct 2025',
    scopeTag: 'National Event Committee',
    summary:
      'Directed planning, coordination, and execution of the 2025 SOfE institutional and national technical-presentation rounds connecting IMechE student chapters nationwide.',
    highlights: [
      'Coordinated participation across 5 Indonesian engineering universities: ITB, UGM, UMJ, Sampoerna University, and Akamigas.',
      'Managed round logistics, judging workflows, and cross-chapter communication schedules.',
    ],
  },
  {
    id: 'tedx-su-event-organizer',
    role: 'Event Organizer (Event Division)',
    organization: 'TEDxSampoernaUniversity 2025',
    period: 'Oct 2024 – Oct 2025',
    scopeTag: 'Event Division',
    summary:
      'Planned and managed operations for TEDxSampoernaUniversity 2025 across pre-event and main-stage programs in Jakarta.',
    highlights: [
      'Key organizer of the pre-event in collaboration with @america, Jakarta and the main event at Salihara Theatre, Jakarta.',
      'Authored event rundowns, developed event concepts, and ushered VIP guests during event days.',
    ],
  },
];

export const THERMOTALKERS_SHOWCASE: ThermotalkersShowcaseData = {
  kicker: 'YSEALI Seeds for the Future 2025 · $5,000 USD Grant',
  title: 'Thermotalkers: Offline Talking Lab Thermometer & Inclusive STEM Outreach',
  subtitle:
    'Bridging accessible hardware engineering and multinational wet-lab education so blind and low-vision students can measure exothermic and endothermic chemistry reactions independently in Indonesian.',
  heroImageSrc: './media/thermotalkers-hero-3128.webp',
  heroImageAlt:
    'Thermotalkers inclusive STEM chemistry workshop featuring hands-on accessible temperature measurements.',
  componentsImageSrc: './media/thermotalkers-components.webp',
  componentsImageAlt:
    'Labeled Thermotalkers hardware components diagram highlighting the USB-C plug, 3.5 mm audio jack, temperature sensor probe, and power switch.',
  demoVideoSrc: './media/thermotalkers-demo.mp4',
  demoPosterSrc: './media/thermotalkers-demo-poster.webp',
  wiringImageSrc: './media/thermotalkers-cirkit-wiring.webp',
  wiringImageAlt:
    'Cirkit Designer wiring diagram of Thermotalkers with Arduino Nano V3.0, NTC 10 kOhm thermistor, SJ1-355 3.5 mm audio jack, 10 kOhm resistors, SPDT switch, and 9V battery.',
  metrics: [
    { value: '90+ Units', label: 'Devices Donated', sublabel: 'Jakarta (ID) & Johor Bahru (MY)' },
    { value: '50+', label: 'Youth & Educators', sublabel: 'Hands-on chemistry workshops' },
    { value: '$5,000 USD', label: 'YSEALI Grant', sublabel: 'U.S. Mission to ASEAN' },
    { value: 'ID & MY', label: 'Regional Footprint', sublabel: '5 core · 30 volunteers' },
  ],
  sponsors: [
    {
      name: 'U.S. Mission to ASEAN',
      role: 'Funding Partner',
      logoSrc: './media/logo-us-asean.webp',
    },
    {
      name: 'YSEALI Seeds for the Future',
      role: 'Grant Program (2025)',
      logoSrc: './media/logo-yseali.webp',
    },
    {
      name: 'Biji-biji Initiative',
      role: 'Implementing Partner',
      logoSrc: './media/logo-bijibiji.webp',
    },
    {
      name: 'IMechE SU Chapter',
      role: 'Student Organizer',
      logoSrc: './media/logo-imeche.webp',
    },
    {
      name: 'Sampoerna University',
      role: 'Host Institution',
      logoSrc: './media/logo-su.webp',
    },
    {
      name: 'Thermotalkers',
      role: 'Open-Hardware Project',
      logoSrc: './media/logo-thermotalkers.webp',
      url: 'https://github.com/Chripsss/Thermotalkers',
    },
  ],
  deviceTitle: 'Part I · The Device — Open-Hardware Thermometer',
  deviceSubtitle: 'Offline Arduino Nano V3.0 + Talkie LPC Indonesian Speech Engine',
  devicePoints: [
    'Arduino Nano V3.0 reading an NTC 10 kΩ (β = 3950) thermistor probe through a 10 kΩ resistor network on pin A0.',
    'Offline Talkie LPC speech synthesis (Vocab_ID_Large.h) via SJ1-355 3.5 mm TRS audio jack — no internet needed.',
    'Predictive v5.4 firmware with EMA smoothing (α = 0.20) and 8-sample slope look-ahead (0.60 s lead time).',
    'Powered by a standalone 9V battery and SPDT toggle switch on a reproducible half-size solderless breadboard.',
  ],
  projectTitle: 'Part II · The Initiative — Inclusive STEM Outreach',
  projectSubtitle: 'SLB-A Jakarta (3 Oct 2025) & Johor Bahru Wet-Lab Workshops',
  projectPoints: [
    'Thermotalkers Collaboration Workshop 2025 at SLB-A Pembina Tingkat Nasional Jakarta (10 SMPLB students, grades VII–IX).',
    'Guided tactile experiments covering live device demos, exothermic (KOH + water), and endothermic (HNO₃ + water) reactions.',
    'Cross-disciplinary team of 5 core leads and 30 volunteers (18 roster members across 7 majors in 2023–2025 cohorts).',
    'YSEALI Seeds for the Future 2025 Completion Certificate issued by U.S. Mission to ASEAN & Biji-biji Initiative.',
  ],
  routeSlug: 'thermotalkers',
  ctaLabel: 'Explore Device Wiring & Full Initiative Dossier',
};

export const RESEARCH_LAB_NOTE: SecondaryProject = {
  id: 'electroplating-genchem2',
  category: 'Research',
  title: 'Copper Electroplating of FDM (PLA) 3D-Printed Models',
  summary:
    'Electrochemistry and surface engineering study coating insulating hexagonal PLA coupons with conductive graphite spray and electroplating them in acidic CuSO₄/H₂SO₄ using a custom 3D-printed tank bridge (electroplatingassembly.prt).',
  thumbnailSrc: './media/ep-setup.webp',
  thumbnailAlt:
    'Benchtop copper electroplating apparatus operating at 0.7 V and 0.25 A with Corning magnetic stirrer and custom blue 3D-printed electrode bridge.',
  tags: ['Electrochemistry', 'CuSO₄ / H₂SO₄', 'FDM PLA', 'Custom CAD Rig'],
  paragraphs: [
    'Because FDM-printed PLA is electrically insulating, hexagonal coupons were first coated with conductive graphite spray (CRC Graphit 33) and resistance-checked via multimeter prior to immersion in an acidic copper sulfate / sulfuric acid (CuSO₄ + H₂SO₄) electrolyte with a 4 × 10 cm copper plate anode.',
    'The cell ran on a benchtop DC supply (0.7 V, 0.25 A) over a Corning magnetic stirrer using the custom blue 3D-printed electrode suspension bridge modeled in Siemens NX (electroplatingassembly.prt in the CAD gallery below).',
    'Over a 1.5-hour run (vs. 4 hours planned), 2 of 4 coupons plated successfully — exclusively the polished graphite-coated surfaces, confirming that lower surface resistance enables effective charge transfer. Deposition concentrated along edges and corners due to higher local current density, and exposed copper developed blue-green oxidation after 5 days.',
  ],
  figures: [
    {
      src: './media/ep-setup.webp',
      alt: 'Benchtop copper electroplating rig at 0.7 V and 0.25 A with custom 3D-printed gantry.',
      figLabel: 'Fig. 1',
      caption:
        'Live experimental rig: DC supply (0.7 V, 0.25 A), Corning magnetic stirrer, CuSO₄/H₂SO₄ bath, and custom 3D-printed bridge (electroplatingassembly.prt).',
    },
    {
      src: './media/ep-methodology.webp',
      alt: 'Hexagonal PLA coupons before and after conductive graphite coating with multimeter check.',
      figLabel: 'Fig. 2',
      caption:
        'FDM hexagonal PLA coupons, graphite conductive coating, and multimeter continuity check prior to plating.',
    },
    {
      src: './media/ep-results.webp',
      alt: 'Electroplating results slide showing preferential edge deposition and 5-day oxidation patina.',
      figLabel: 'Fig. 3',
      caption:
        'Observed outcomes (1.5 h run, 2/4 polished coupons plated), edge current-density effect, and 5-day surface oxidation.',
    },
  ],
};

export const SIMULATION_MODALS: SecondaryProject[] = [
  {
    id: 'lammps-cunw-zn5',
    category: 'Simulations',
    title: 'Cu–5 at.% Zn Alloy Nanowire: End-Grip Uniaxial Tension (EAM/Alloy)',
    summary:
      '10,752-atom finite cylindrical copper nanowire (5.20 at.% substitutional Zn, 4 nm diameter, CuZn.eam.alloy) pulled at 300 K to 20.1% engineering strain, yielding E = 73.0 GPa and UTS = 7.20 GPa at 9.07% strain.',
    thumbnailSrc: './media/md-cunw-zn5-tensile.mp4?v=2',
    thumbnailAlt:
      'Looping OVITO trajectory of a 10,752-atom Cu-5 at.% Zn alloy nanowire under uniaxial tension in LAMMPS.',
    thumbnailType: 'video',
    thumbnailPoster: './media/md-cunw-zn5-poster.webp?v=2',
    tags: ['LAMMPS', 'EAM/Alloy', 'Cu–Zn Nanowire', 'OVITO'],
    paragraphs: [
      'A finite cylindrical copper nanowire alloyed with substitutional zinc (10,752 total atoms: 10,193 Cu and 559 Zn, 5.20 at.% Zn) was modeled in LAMMPS with non-periodic free boundaries (f f f) using the CuZn.eam.alloy embedded-atom-method potential.',
      'Following conjugate-gradient energy minimization, thin 0.5 Å end grips were frozen at the bottom (175 atoms) and top (177 atoms) while the mobile middle core (10,400 atoms) equilibrated under NVT at 300 K to a reference grip separation of L₀ = 99.46 Å (nominal circular cross-section A = π × (20 Å)² = 1,256.6 Å²).',
      'Equal-and-opposite end-grip velocities of ±0.05 Å/ps drove uniaxial tension to 20.11% engineering strain (2,001 logged stress–strain points). Linear regression across 0.2%–5.0% strain recovers an apparent axial modulus of E = 73.0 GPa, peaking at UTS = 7.20 GPa (56.51 eV/Å grip force) at 9.07% strain before yielding and ductile plastic flow down to 3.46 GPa at 20.11% strain.',
    ],
    figures: [
      {
        src: './media/md-cunw-zn5-tensile.mp4?v=2',
        alt: 'Looping OVITO trajectory of Cu-5 at.% Zn alloy nanowire under uniaxial tension.',
        figLabel: 'Video 1',
        caption:
          'OVITO trajectory of the 10,752-atom Cu–5.20 at.% Zn alloy nanowire under end-grip uniaxial tension at 300 K (101 frames, 10.1 s loop).',
        mediaType: 'video',
        poster: './media/md-cunw-zn5-poster.webp?v=2',
      },
      {
        src: './media/md-cunw-zn5-stress-strain.webp',
        alt: 'Uniaxial tensile stress-strain curve of Cu-5 at.% Zn nanowire showing E=73.0 GPa and UTS=7.20 GPa at 9.07% strain.',
        figLabel: 'Fig. 1',
        caption:
          'Verified stress–strain curve from CuNW_Zn5_tensile_stress_strain.dat (2,001 points): E = 73.0 GPa (0.2%–5% fit), UTS = 7.20 GPa at 9.07% strain.',
      },
    ],
  },
  {
    id: 'sw-silicon-md',
    category: 'Simulations',
    title: 'Stillinger–Weber Silicon: Condensed-Phase MD & Elastic Constants',
    summary:
      'Three-body Stillinger–Weber simulation of diamond-cubic silicon in LAMMPS — combining a 48-frame trajectory animation with a ±0.8% Voigt elastic scan yielding C₁₁ = 151 GPa, C₁₂ = 76 GPa, and C₄₄ = 56 GPa.',
    thumbnailSrc: './media/md-silicon-sw.mp4',
    thumbnailAlt: 'Stillinger-Weber silicon LAMMPS simulation animation.',
    thumbnailType: 'video',
    thumbnailPoster: './media/md-si-persp.webp',
    tags: ['LAMMPS', 'Stillinger–Weber', 'Silicon', 'Elastic Constants'],
    paragraphs: [
      'A companion condensed-phase molecular dynamics study modeling tetrahedral diamond-cubic silicon using the three-body Stillinger–Weber potential (Si.sw), which penalizes bond-angle distortion away from the ideal 109.47° sp³ angle.',
      'Frames were exported across 48 steps in perspective, orthographic, and x–y plane views alongside a looping 960×540 H.264 trajectory video.',
      'Extended with the six-direction small-strain elastic constants scan (matsci-tutorial9/elastic.lmp, ±0.2% to ±0.8% Voigt strains), recovering C₁₁ = 151 GPa (σ_xx vs ε_xx), C₁₂ = 76 GPa (σ_yy vs ε_xx), and C₄₄ = 56 GPa (σ_yz vs ε_yz).',
    ],
    figures: [
      {
        src: './media/md-si-elastic.webp',
        alt: 'Stillinger-Weber silicon small-strain elastic stress-strain response yielding C11=151, C12=76, C44=56 GPa.',
        figLabel: 'Fig. 1',
        caption:
          'Small-strain (±0.8%) elastic stress–strain scan for Stillinger–Weber silicon (elastic.lmp / scan.yaml): C₁₁ = 151 GPa, C₁₂ = 76 GPa, and C₄₄ = 56 GPa.',
      },
      {
        src: './media/md-silicon-sw.mp4',
        alt: 'Stillinger-Weber silicon LAMMPS molecular dynamics trajectory animation.',
        figLabel: 'Video 1',
        caption:
          'Stillinger–Weber silicon LAMMPS molecular dynamics simulation (frames 0–8 animation, 4.90 s loop).',
        mediaType: 'video',
        poster: './media/md-si-persp.webp',
      },
      {
        src: './media/md-si-persp.webp',
        alt: 'Perspective projection of Stillinger-Weber silicon simulation frame 24.',
        figLabel: 'Fig. 2',
        caption: 'Stillinger–Weber silicon simulation — perspective view (frame 24 of 48).',
      },
      {
        src: './media/md-si-ortho.webp',
        alt: 'Orthographic projection of Stillinger-Weber silicon simulation frame 24.',
        figLabel: 'Fig. 3',
        caption: 'Stillinger–Weber silicon simulation — orthographic view (frame 24 of 48).',
      },
      {
        src: './media/md-si-xy.webp',
        alt: 'x-y plane projection of Stillinger-Weber silicon simulation frame 24.',
        figLabel: 'Fig. 4',
        caption: 'Stillinger–Weber silicon simulation — x–y plane projection (frame 24 of 48).',
      },
    ],
  },
  {
    id: 'boids-matlab',
    category: 'Simulations',
    title: '3D Boids Swarm & Leader-Following Simulation (MATLAB)',
    summary:
      'Self-contained 3D Craig Reynolds flocking models (alignment, cohesion, inverse-distance separation) with toroidal boundaries, circular leader guidance, and optional KDTreeSearcher acceleration.',
    thumbnailSrc: './media/schematic-boids-3d.svg',
    thumbnailAlt: '3D trajectory projection and verified parameter schematic for the MATLAB Boids simulation.',
    tags: ['MATLAB', 'Swarm Dynamics', 'KD-Tree', 'Simulation'],
    paragraphs: [
      'Two single-file 3D MATLAB scripts archived in Chripsss/boids explore emergent collective motion from local interaction rules analogous to short-range particle potentials.',
      'boids3d.m (141 lines) simulates N = 50 agents in a [-50, 50]³ periodic box (dt = 0.05 s, neighRad = 8.0, sepRad = 3.0, maxSpeed = 6.0, maxSteer = 0.35, weights wAlign = 0.8, wCoh = 0.7, wSep = 1.5).',
      'boids3d_leader.m (196 lines) tracks N = 20 followers in [-500, 500]³ (dt = 0.005 s) following a leader on a circular trajectory (R = 180, z₀ = 0, ω = 0.05 rad/s) with position/velocity guidance (wLeadPos = 400, wLeadVel = 320.2) and automatic fallback when KDTreeSearcher is unavailable.',
    ],
    figures: [
      {
        src: './media/schematic-boids-3d.svg',
        alt: '3D Boids steering vector schematic and source-verified MATLAB parameters.',
        figLabel: 'Fig. 1',
        caption:
          '3D orbital leader projection and source-verified parameter table extracted from boids3d.m and boids3d_leader.m (Chripsss/boids).',
      },
    ],
    links: [
      {
        label: 'GitHub: Chripsss/boids',
        href: 'https://github.com/Chripsss/boids',
      },
    ],
  },
  {
    id: 'impeller-fem',
    category: 'Simulations',
    title: 'Centrifugal Impeller Linear Static FEM — Simcenter Nastran SOL 101',
    summary:
      '28,055-element CTETRA structural simulation (45,644 nodes, 273,864 DOFs) in Simcenter Nastran 2312 evaluating a steel-equivalent impeller under uniform 100.0 psi blade face pressure — peak Von-Mises stress 2,452.32 psi (~16.91 MPa).',
    thumbnailSrc: './media/md-impeller-fea.mp4',
    thumbnailAlt:
      'Animated Simcenter Nastran SOL 101 linear static deformation and Von-Mises stress contour of the centrifugal impeller.',
    thumbnailType: 'video',
    thumbnailPoster: './media/md-impeller-fea-poster.webp',
    tags: ['Simcenter Nastran', 'SOL 101 FEM', 'Siemens NX', 'CTETRA Mesh'],
    paragraphs: [
      'A parametric centrifugal impeller modeled in Siemens NX (Impeller_Impeller_Chris.prt) was meshed and solved in Simcenter Nastran 2312 using SOL 101 (Linear Statics — Single Constraint; Subcase: Static Loads 1, Static Step 1) in the LBF-IN unit system (in, lbf, lbf·s²/in, psi).',
      'The solid finite element discretization comprises 45,644 GRID nodes and 28,055 CTETRA tetrahedral elements (273,864 total DOFs, PSOLID #1). Material card MAT1 #1 specifies steel-equivalent isotropic elastic properties: E = 3.0000 × 10⁷ psi (~206.84 GPa), Poisson’s ratio ν = 0.27, and density ρ = 7.3558 × 10⁻⁴ lbf·s²/in⁴ (~7.85 g/cm³).',
      'Boundary conditions enforce SPC constraints on 2,877 fixed nodes (DOFs 123456 = 0.0) and PLOAD4 uniform pressure loading of 100.0 psi applied across 1,090 blade pressure faces (static pressure load case; no RFORCE card). At maximum animation deformation (Frame 20/20), elemental Von-Mises stress spans 0.16 psi minimum to 2,452.32 psi maximum (~16.91 MPa, absolute rectangular CSYS).',
    ],
    figures: [
      {
        src: './media/md-impeller-fea.mp4',
        alt: 'Looping Simcenter Nastran SOL 101 deformation and stress animation of the centrifugal impeller.',
        figLabel: 'Video 1',
        caption:
          'Simcenter Nastran 2312 SOL 101 animation (38 source frames) showing nodal displacement magnitude and elemental Von-Mises stress under 100.0 psi uniform blade pressure.',
        mediaType: 'video',
        poster: './media/md-impeller-fea-poster.webp',
      },
      {
        src: './media/md-impeller-fea-poster.webp',
        alt: 'Frame 20 of 20 peak deformation Von-Mises stress contour with verified legend reading Min 0.16 psi and Max 2452.32 psi.',
        figLabel: 'Fig. 1',
        caption:
          'Maximum deformation frame (20/20): Elemental Von-Mises stress contour legend reading Min: 0.16 psi, Max: 2,452.32 psi (~16.91 MPa), CSYS: Absolute Rectangular.',
      },
      {
        src: './media/cad-nx-impeller.webp',
        alt: 'Native Siemens NX CAD preview of Impeller_Impeller_Chris.prt.',
        figLabel: 'Fig. 2',
        caption:
          'Native Siemens NX part preview extracted from Impeller_Impeller_Chris.prt.',
      },
    ],
  },
];

export const CAD_ASSEMBLIES: CadAssemblyItem[] = [
  {
    id: 'magnetron-sputter-cathode',
    title: '2-Inch Planar RF Magnetron Sputter Cathode',
    subtitle: 'Ongoing Mechanical Design · Balanced Magnetic Array & Water-Cooled Backing Block',
    status: 'Current Ongoing Project',
    software: ['Siemens NX', 'Three.js / GLTF'],
    summary:
      'Active CAD design of a 2-inch planar RF magnetron sputter cathode featuring a ConFlat stainless-steel mounting flange, cutaway dark-space anode shield skirt, water-cooled OFHC copper backing block with chilled-water manifold tubes, central alumina-insulated RF coaxial feedthrough, balanced NdFeB N/S magnet pack on a soft-iron yoke, and a sintered ceramic target with an annular erosion racetrack beneath an E×B confined plasma ring.',
    specs: [
      { label: 'Target Diameter', value: '2 in. (50.8 mm) sintered ceramic disc' },
      { label: 'Cooling Architecture', value: 'OFHC copper backing block · twin water tubes' },
      { label: 'Magnetic Pack', value: 'Balanced NdFeB N-core + S-ring + soft-iron yoke' },
      { label: 'Primary CAD Tool', value: 'Siemens NX' },
    ],
  },
];

export const CAD_HIGHLIGHT: CadHighlightItem = {
  id: 'imeche-cad-tournament',
  kicker: 'Mechanical Design Leadership · National Event',
  title: 'IMechE 2026 National CAD Tournament & Workshop',
  period: 'March 2025 – June 2026 · IMechE SU Chapter President',
  summary:
    'Founded and supervised a national-level CAD competition and technical workshop in partnership with Hitachi Sunway, alongside leading Speak Out for Engineering (SOfE) 2025 institutional and national rounds across Indonesian engineering universities.',
  metrics: [
    { value: '100+', label: 'Tournament Participants', sublabel: 'Across Indonesia' },
    { value: 'Hitachi Sunway', label: 'Industry Partner', sublabel: 'CAD Workshop Co-Host' },
    { value: '5 Universities', label: 'SOfE 2025 Rounds', sublabel: 'ITB, UGM, UMJ, SU, Akamigas' },
  ],
  details: [
    'Directed chapter team execution using Trello Kanban and Sprint workflows during presidency.',
    'Designed the end-to-end event structure, judging coordination, and industry partnership with Hitachi Sunway.',
  ],
  tags: ['CAD Tournament', 'SolidWorks / NX', 'Hitachi Sunway', 'IMechE Leadership'],
};

export const CAD_GALLERY: CadGalleryItem[] = [
  {
    id: 'nx-clawbase',
    title: 'Articulated Gripper & Claw Base',
    filename: 'clawbase.prt',
    software: 'Siemens NX',
    category: 'Mechanism Assembly',
    summary:
      'Parallel-linkage dual-jaw mechanical gripper base with cylindrical pivot shaft and slotted mounting frame modeled in Siemens NX.',
    previewSrc: './media/cad-nx-clawbase.webp',
    previewAlt: 'Siemens NX preview of articulated dual-jaw gripper claw base mechanism.',
    fileSizeKb: '177 KB',
  },
  {
    id: 'nx-electroplating',
    title: 'Electroplating Tank & Electrode Bridge',
    filename: 'electroplatingassembly.prt',
    software: 'Siemens NX',
    category: 'Lab Apparatus',
    summary:
      'Tapered immersion bath vessel featuring stepped side handles and an overhead gantry bridge with centered electrode suspension bore.',
    previewSrc: './media/cad-nx-electroplating.webp',
    previewAlt: 'Siemens NX preview of tapered electroplating tank with overhead electrode bridge.',
    fileSizeKb: '92 KB',
  },
  {
    id: 'nx-casting',
    title: 'Casting & Machine-Shop Helical Cone',
    filename: 'Casting_MachineShop.prt',
    software: 'Siemens NX',
    category: 'Manufacturing Part',
    summary:
      'Tapered helical-flute conical tool/pattern joined to a C-profile collar base created for casting and machine-shop CAD coursework.',
    previewSrc: './media/cad-nx-casting.webp',
    previewAlt: 'Siemens NX preview of helical tapered cone mounted on C-profile collar base.',
    fileSizeKb: '642 KB',
  },
  {
    id: 'nx-dragonslayer',
    title: 'Dragonslayer Greatsword Solid Model',
    filename: 'Dragonslayer CLIOD Final.prt',
    software: 'Siemens NX',
    category: 'Surface & Solid CAD',
    summary:
      'Multi-bevel tapered blade geometry with faceted spine, arched guard transition, and cylindrical tang modeled in Siemens NX — includes the companion 2D orthographic engineering drawing inside the detail view.',
    previewSrc: './media/cad-nx-dragonslayer.webp',
    previewAlt: 'Siemens NX 3D solid model preview of beveled Dragonslayer greatsword blade.',
    fileSizeKb: '652 KB',
    detailModal: {
      id: 'nx-dragonslayer-detail',
      category: 'CAD Projects',
      title: 'Dragonslayer Greatsword — 3D Solid Model & 2D Drafting Sheet',
      summary:
        'Paired Siemens NX solid assembly (Dragonslayer CLIOD Final.prt, 652 KB) and dimensioned multi-view orthographic engineering drawing (dragonslayer_dwg1.prt, 515 KB).',
      thumbnailSrc: './media/cad-nx-dragonslayer.webp',
      thumbnailAlt: 'Siemens NX 3D solid model preview of beveled Dragonslayer greatsword blade.',
      tags: ['Siemens NX', 'Solid Modeling', '2D Drafting', 'Orthographic Drawing'],
      paragraphs: [
        'Dragonslayer CLIOD Final.prt (652 KB) models a multi-bevel tapered blade geometry with a faceted spine, arched guard transition, and cylindrical tang built using parametric sketch profiles and swept/chamfered solid operations in Siemens NX.',
        'The accompanying engineering drawing sheet (dragonslayer_dwg1.prt, 515 KB) documents orthographic front, side, and plan projections alongside magnified tip and guard detail views, sectional profiles, and a standard title block.',
      ],
      figures: [
        {
          src: './media/cad-nx-dragonslayer.webp',
          alt: 'Siemens NX 3D solid model preview of beveled Dragonslayer greatsword blade.',
          figLabel: 'Fig. 1',
          caption: '3D solid model preview — Dragonslayer CLIOD Final.prt (Siemens NX, 652 KB).',
        },
        {
          src: './media/cad-nx-dragonslayer-dwg.webp',
          alt: 'Siemens NX multi-view orthographic engineering drawing of the Dragonslayer blade.',
          figLabel: 'Fig. 2',
          caption:
            'Dimensioned multi-view orthographic engineering drawing sheet — dragonslayer_dwg1.prt (Siemens NX Drafting, 515 KB).',
        },
      ],
    },
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'jae-2026',
    type: 'Journal Manuscript',
    status: 'Submitted · Under Review',
    title:
      'Interfacial Optimization of Sustainable Aqueous Rice Husk Activated Carbon Supercapacitors',
    authors:
      'C. A. Keintjem*, K. Saptaji, M. J. A. Irsan, Y. Wu, and P. N. Darma',
    venue: 'Journal of Applied Electrochemistry (Springer)',
    year: '2026',
    summary:
      'First- and corresponding-author manuscript (submitted 15 December 2026) demonstrating fluorine-free RHAC/CMC electrodes on acid-etched SS316 shims and 60M mesh, achieving 94.3% R_s reduction via hot-pressing and 83.0° capacitive tails at 7 MPa.',
    bibtex: `@article{keintjem2026interfacial,
  author  = {Keintjem, Christian Abhipraya and Saptaji, Kushendarsyah and Irsan, Muhammad Jibril Afzal and Wu, Yang and Darma, Panji Nursetia},
  title   = {Interfacial Optimization of Sustainable Aqueous Rice Husk Activated Carbon Supercapacitors},
  journal = {Journal of Applied Electrochemistry},
  year    = {2026},
  note    = {Submitted 15 December 2026; under review}
}`,
    apa: 'Keintjem, C. A., Saptaji, K., Irsan, M. J. A., Wu, Y., & Darma, P. N. (2026). Interfacial optimization of sustainable aqueous rice husk activated carbon supercapacitors [Manuscript submitted for publication, December 15, 2026]. Journal of Applied Electrochemistry.',
  },
  {
    id: 'jamt-2026',
    type: 'Journal Article',
    status: 'Published · Peer-Reviewed',
    title:
      'Electric Linear Actuator-Driven Benchtop Injection Molding Machine: Performance of CNC-Milled Aluminium Versus SLA 3D-Printed Resin Molds',
    authors:
      'K. Saptaji*, S. R. Abdillah, Ifat, F. Triawan, C. A. Keintjem, I. Setiawan, A. Azhari, and A. I. Ramadhan',
    venue: 'Journal of Advanced Manufacturing Technology (JAMT), Vol. 20, No. 3, pp. 33–55',
    year: '2026',
    url: 'https://jamt.utem.edu.my/jamt/article/view/7135',
    summary:
      'Co-authored peer-reviewed study (data collection) developing a compact electric linear actuator benchtop injection molding machine (1,500 N actuator, 76.43 MPa pressure, FEA safety factor 3.94) and comparing CNC-milled Al-6061 molds (2.71–3.37% dimensional error across 10 PP runs at 170 °C, 300 s hold, 5.88 mm/s) against SLA High Temp resin molds (3.36–5.97% error, core fracture after run 6).',
    bibtex: `@article{saptaji2026benchtop,
  author  = {Saptaji, K. and Abdillah, S. R. and Ifat and Triawan, F. and Keintjem, C. A. and Setiawan, I. and Azhari, A. and Ramadhan, A. I.},
  title   = {Electric Linear Actuator-Driven Benchtop Injection Molding Machine: Performance of CNC-Milled Aluminium Versus SLA 3D-Printed Resin Molds},
  journal = {Journal of Advanced Manufacturing Technology (JAMT)},
  volume  = {20},
  number  = {3},
  pages   = {33--55},
  year    = {2026},
  issn    = {1985-3157},
  url     = {https://jamt.utem.edu.my/jamt/article/view/7135}
}`,
    apa: 'Saptaji, K., Abdillah, S. R., Ifat, Triawan, F., Keintjem, C. A., Setiawan, I., Azhari, A., & Ramadhan, A. I. (2026). Electric linear actuator-driven benchtop injection molding machine: Performance of CNC-milled aluminium versus SLA 3D-printed resin molds. Journal of Advanced Manufacturing Technology (JAMT), 20(3), 33–55. https://jamt.utem.edu.my/jamt/article/view/7135',
  },
  {
    id: 'pub-uav-propeller-2026',
    type: 'Conference / Journal Manuscript',
    status: 'Working Submission · 2026',
    title:
      'Optimizing Lightweight Propeller Design to Mitigate Thrust Bending Force Based on Ashby Selection Method, Finite Element Analysis, and Sustainability Considerations',
    authors:
      'C. A. Keintjem, C. K. Surya*, V. E. S. Panggabean, K. Saptaji, Y. P. Asamara, and T. Kurniawan',
    venue: 'ICETSD 2026 / INTI Journal Manuscript (CRCS Internal Grant)',
    year: '2026',
    summary:
      'Couples Ashby multi-index material screening (M₁, M₂, M₃) with Siemens NX linear static FEA on an 80 mm UAV blade, validating BFRP (3.40 mm) and BEL alongside CFRP (2.35 mm) for sustainable localized drone manufacturing.',
    bibtex: `@misc{keintjem2026propeller,
  author = {Keintjem, Christian Abhipraya and Surya, Catherine Kusuma and Panggabean, Vanya Evangeline Serene and Saptaji, Kushendarsyah and Asamara, Yuli Panca and Kurniawan, Tedi},
  title  = {Optimizing Lightweight Propeller Design to Mitigate Thrust Bending Force Based on Ashby Selection Method, Finite Element Analysis, and Sustainability Considerations},
  year   = {2026},
  note   = {ICETSD 2026 / INTI Journal working manuscript; Sampoerna University CRCS Internal Grant}
}`,
    apa: 'Keintjem, C. A., Surya, C. K., Panggabean, V. E. S., Saptaji, K., Asamara, Y. P., & Kurniawan, T. (2026). Optimizing lightweight propeller design to mitigate thrust bending force based on Ashby selection method, finite element analysis, and sustainability considerations [Conference/journal manuscript]. ICETSD 2026 / INTI Journal.',
  },
  {
    id: 'iceast-2025',
    type: 'Conference Paper',
    status: 'Published · Peer-Reviewed',
    title:
      'Rice Husk-Derived Activated Carbon Electrodes: Effect of Mass Loading, Current Collector, and Porosity on Capacitance Performance Introduction',
    authors: 'C. A. Keintjem and K. Saptaji',
    venue: 'Proceedings of ICEAST 2025',
    year: '2025',
    doi: '10.24853/iceast.1.1.1-8',
    url: 'https://doi.org/10.24853/iceast.1.1.1-8',
    summary:
      'Baseline peer-reviewed study investigating how areal mass loading, stainless-steel collector geometry, and electrode porosity govern capacitance in aqueous biomass-derived EDLCs.',
    bibtex: `@inproceedings{keintjem2025rhac,
  author    = {Keintjem, Christian Abhipraya and Saptaji, Kushendarsyah},
  title     = {Rice Husk-Derived Activated Carbon Electrodes: Effect of Mass Loading, Current Collector, and Porosity on Capacitance Performance Introduction},
  booktitle = {Proceedings of ICEAST 2025},
  year      = {2025},
  pages     = {1--8},
  doi       = {10.24853/iceast.1.1.1-8}
}`,
    apa: 'Keintjem, C. A., & Saptaji, K. (2025). Rice husk-derived activated carbon electrodes: Effect of mass loading, current collector, and porosity on capacitance performance introduction. Proceedings of ICEAST 2025, 1–8. https://doi.org/10.24853/iceast.1.1.1-8',
  },
  {
    id: 'ace-accept-2025',
    type: 'Feature Article',
    status: 'Published · Policy Outreach',
    title:
      'From Rice Husks to Renewable Power: Circular Supercapacitors Driving ASEAN’s Energy Transition',
    authors: 'C. A. Keintjem',
    venue: 'ASEAN Centre of Energy — ACCEPT II',
    year: '2025',
    url: 'https://accept.aseanenergy.org/from-rice-husks-to-renewable-power-circular-supercapacitors-driving-aseans-energy-transition',
    summary:
      'Public-facing sustainability analysis linking agricultural waste valorization and aqueous supercapacitor engineering to ASEAN renewable grid resilience.',
    bibtex: `@online{keintjem2025accept,
  author       = {Keintjem, Christian Abhipraya},
  title        = {From Rice Husks to Renewable Power: Circular Supercapacitors Driving ASEAN's Energy Transition},
  organization = {ASEAN Centre of Energy (ACCEPT II)},
  year         = {2025},
  url          = {https://accept.aseanenergy.org/from-rice-husks-to-renewable-power-circular-supercapacitors-driving-aseans-energy-transition}
}`,
    apa: 'Keintjem, C. A. (2025). From rice husks to renewable power: Circular supercapacitors driving ASEAN’s energy transition. ASEAN Centre of Energy (ACCEPT II). https://accept.aseanenergy.org/from-rice-husks-to-renewable-power-circular-supercapacitors-driving-aseans-energy-transition',
  },
];

export const HONORS: HonorItem[] = [
  {
    date: 'Dec 2026',
    title: 'Regional Semifinalist — Stanford Global Sustainability 2026–27 Challenge',
    org: 'Stanford Doerr School of Sustainability & Global University Network',
    url: 'https://hub.globalsustainabilitychallenge.org/en/challenges/2026-27',
    linkText: 'Stanford Global Sustainability 2026–27 Challenge',
    detail:
      'Selected as a Regional Semifinalist advancing to Phase 2 (Build Up) & Regional Showcases in the international sustainability innovation program.',
  },
  {
    date: 'Jul 2026',
    title: '1st Prize — Global & Southeast Asian Divisions',
    org: 'United Nations ISETS-ESCAP Youth Voice Competition',
    url: 'https://isets.org/youth2026/',
    linkText: 'United Nations ISETS-ESCAP Youth Voice Competition',
    detail: 'Awarded for sustainable rice-husk activated carbon EDLC research.',
  },
  {
    date: 'Jun–Aug 2026',
    title: 'University of Tokyo Research Internship Program 2026 — Research Fellowship (1 of 16 Selected)',
    org: 'The University of Tokyo · Graduate School of Science',
    url: 'https://www.s.u-tokyo.ac.jp/en/utrip/',
    linkText: 'University of Tokyo Research Internship Program 2026',
    detail: 'Selected from 3,000+ international applicants; Hitosugi Solid-State Chemistry Lab.',
  },
  {
    date: 'Jun 2026',
    title: 'Bronze Medal — China International College Students’ Innovation Competition',
    org: 'CICSIC ASEAN-Indonesia · Southeast Asian Division',
    url: 'https://events.xmu.edu.my/seacicsic26/',
    linkText: 'China International College Students’ Innovation Competition',
    detail: 'China International College Students’ Innovation Competition for RHAC EDLC electrodes.',
  },
  {
    date: 'Oct 2025',
    title: '1st Place — Indonesian Country Rounds',
    org: 'ASEAN-China-India Youth Leadership Sustainability Startathon (ACIYLS)',
    url: 'https://www.osgyouthalliance.org/',
    linkText: 'ASEAN-China-India Youth Leadership Sustainability Startathon (ACIYLS)',
    detail: 'Renewable energy case-study modeling and technical pitch.',
  },
  {
    date: 'Sep–Oct 2025',
    title: 'Best Participant / Best Student Award',
    org: 'BESTS Exchange · Institute of Science Tokyo',
    url: 'https://www.isct.ac.jp/en',
    linkText: 'BESTS Exchange · Institute of Science Tokyo',
    detail: 'International exchange research program supervised by Dr. Eng. Ir. Farid Triawan.',
  },
  {
    date: 'Apr 2025',
    title: 'YSEALI Seeds for the Future Grant ($5,000 USD)',
    org: 'U.S. Department of State · US-ASEAN',
    url: 'https://ysealiseeds.com',
    linkText: 'YSEALI Seeds for the Future Grant',
    detail: '"Emerging Leaders" award funding 90+ Thermotalkers assistive devices.',
  },
  {
    date: 'Oct 2024',
    title: '1st Place (Indonesia) & 2nd Place (Southeast Asia)',
    org: 'IMechE Speak Out for Engineering (SOfE)',
    url: 'https://www.imeche.org/get-involved/young-members-network/speak-out-for-engineering/about-the-competition',
    linkText: 'IMechE Speak Out for Engineering (SOfE)',
    detail: 'International engineering technical presentation competition.',
  },
];
