// Verified bulk FCC Copper EAM (Cu_u3.eam) dataset parsed from LAMMPS outputs.
// Sources:
//   - Personal Research/[Extra] Molecular dynamics/lammps_final/01_Cohesive_Energy/cohesive_energy.dat
//   - Personal Research/[Extra] Molecular dynamics/lammps_final/02_Tensile_Test/tensile_stress_strain.dat
//   - Personal Research/[Extra] Molecular dynamics/lammps_final/03_Elastic_Constants/copper_elastic_constants_summary.txt
//   - Personal Research/[Extra] Molecular dynamics/lammps_final/03_Elastic_Constants/copper_elastic_stiffness_matrix.csv
//   - Personal Research/[Extra] Molecular dynamics/lammps_final/04_Compression_Test/compression_stress_strain.dat

export interface CuStressStrainPoint {
  strainPct: number;
  stressGpa: number;
}

export const CU_METRICS = {
  system: '10×10×10 FCC Cu (4,000 atoms)',
  potential: 'Cu_u3.eam (Foiles–Baskes–Daw)',
  latticeA0: 3.615,
  equilLatticeA300K: 3.63125,
  boxSizeA: 36.15,
  totalEnergyEv: -14160.0,
  cohesiveEnergyEvAtom: -3.54,
  finalMinPressureBar: -0.02786,
  strainRateSInv: '2.0 × 10⁸ s⁻¹',
  temperatureK: 300,
  timestepFs: 5.0,
  tensileInitialSlopeGpa: 146.2,
  tensilePeakGpa: 15.75,
  tensilePeakStrainPct: 19.1,
  tensilePostDropGpa: 2.4,
  permanentPeRiseEv: 292,
  estSurfaceEnergyJm2: 1.8,
  compressionInitialSlopeGpa: 162.0,
  compressionSymBreakStrainPct: -32.0,
  compressionRearrangeStrainPct: -45.2,
  compressionFinalGpa: -389.77,
  compressionReportFinalGpa: -387.16,
  c11Gpa: 167.28,
  c12Gpa: 124.19,
  c44Gpa: 76.45,
  bulkModulusGpa: 138.55,
  shearVoigtGpa: 54.49,
  shearReussGpa: 37.86,
  shearHillGpa: 46.17,
  youngsHillGpa: 124.67,
  poissonHill: 0.350,
  youngs100Gpa: 61.4,
  poisson100: 0.426,
  zenerAnisotropy: 3.55,
  cauchyPressureGpa: 47.73,
  bornC11MinusC12Gpa: 43.09,
  bornC11Plus2C12Gpa: 415.65,
} as const;

export const CU_STIFFNESS_LABELS = ['σ_xx', 'σ_yy', 'σ_zz', 'σ_yz', 'σ_xz', 'σ_xy'] as const;
export const CU_STRAIN_LABELS = ['ε_xx', 'ε_yy', 'ε_zz', 'ε_yz', 'ε_xz', 'ε_xy'] as const;

export const CU_STIFFNESS_MATRIX: number[][] = [
  [167.28, 124.19, 124.19, 0.0, 0.0, 0.0],
  [124.19, 167.28, 124.19, 0.0, 0.0, 0.0],
  [124.19, 124.19, 167.28, 0.0, 0.0, 0.0],
  [0.0, 0.0, 0.0, 76.45, 0.0, 0.0],
  [0.0, 0.0, 0.0, 0.0, 76.45, 0.0],
  [0.0, 0.0, 0.0, 0.0, 0.0, 76.45],
];

export const CU_TENSION_DATA: CuStressStrainPoint[] = [
  {
    "strainPct": 0.0,
    "stressGpa": -0.1695
  },
  {
    "strainPct": 0.4,
    "stressGpa": 0.3939
  },
  {
    "strainPct": 0.9,
    "stressGpa": 1.2072
  },
  {
    "strainPct": 1.3,
    "stressGpa": 1.7237
  },
  {
    "strainPct": 1.8,
    "stressGpa": 2.4801
  },
  {
    "strainPct": 2.2,
    "stressGpa": 3.0568
  },
  {
    "strainPct": 2.7,
    "stressGpa": 3.7648
  },
  {
    "strainPct": 3.1,
    "stressGpa": 4.2592
  },
  {
    "strainPct": 3.6,
    "stressGpa": 4.8641
  },
  {
    "strainPct": 4.0,
    "stressGpa": 5.4372
  },
  {
    "strainPct": 4.5,
    "stressGpa": 6.0478
  },
  {
    "strainPct": 4.9,
    "stressGpa": 6.5284
  },
  {
    "strainPct": 5.4,
    "stressGpa": 7.1144
  },
  {
    "strainPct": 5.8,
    "stressGpa": 7.5607
  },
  {
    "strainPct": 6.3,
    "stressGpa": 8.2257
  },
  {
    "strainPct": 6.7,
    "stressGpa": 8.5862
  },
  {
    "strainPct": 7.1,
    "stressGpa": 8.986
  },
  {
    "strainPct": 7.6,
    "stressGpa": 9.5635
  },
  {
    "strainPct": 8.0,
    "stressGpa": 9.9777
  },
  {
    "strainPct": 8.5,
    "stressGpa": 10.4524
  },
  {
    "strainPct": 8.9,
    "stressGpa": 10.832
  },
  {
    "strainPct": 9.4,
    "stressGpa": 11.2971
  },
  {
    "strainPct": 9.8,
    "stressGpa": 11.6464
  },
  {
    "strainPct": 10.3,
    "stressGpa": 12.05
  },
  {
    "strainPct": 10.7,
    "stressGpa": 12.3902
  },
  {
    "strainPct": 11.2,
    "stressGpa": 12.6817
  },
  {
    "strainPct": 11.6,
    "stressGpa": 13.0655
  },
  {
    "strainPct": 12.1,
    "stressGpa": 13.3724
  },
  {
    "strainPct": 12.5,
    "stressGpa": 13.4237
  },
  {
    "strainPct": 12.9,
    "stressGpa": 13.4073
  },
  {
    "strainPct": 13.2,
    "stressGpa": 13.5469
  },
  {
    "strainPct": 13.3,
    "stressGpa": 13.2177
  },
  {
    "strainPct": 13.4,
    "stressGpa": 13.3405
  },
  {
    "strainPct": 13.8,
    "stressGpa": 13.6319
  },
  {
    "strainPct": 14.3,
    "stressGpa": 14.0386
  },
  {
    "strainPct": 14.7,
    "stressGpa": 14.1753
  },
  {
    "strainPct": 15.2,
    "stressGpa": 14.492
  },
  {
    "strainPct": 15.6,
    "stressGpa": 14.7695
  },
  {
    "strainPct": 16.1,
    "stressGpa": 15.0272
  },
  {
    "strainPct": 16.5,
    "stressGpa": 15.1465
  },
  {
    "strainPct": 17.0,
    "stressGpa": 15.4359
  },
  {
    "strainPct": 17.4,
    "stressGpa": 15.6246
  },
  {
    "strainPct": 17.9,
    "stressGpa": 15.4524
  },
  {
    "strainPct": 18.3,
    "stressGpa": 15.6038
  },
  {
    "strainPct": 18.8,
    "stressGpa": 15.623
  },
  {
    "strainPct": 19.1,
    "stressGpa": 15.7533
  },
  {
    "strainPct": 19.2,
    "stressGpa": 15.4446
  },
  {
    "strainPct": 19.6,
    "stressGpa": 15.6764
  },
  {
    "strainPct": 19.7,
    "stressGpa": 15.6744
  },
  {
    "strainPct": 19.8,
    "stressGpa": 2.7155
  },
  {
    "strainPct": 19.9,
    "stressGpa": 3.1046
  },
  {
    "strainPct": 20.0,
    "stressGpa": 2.4052
  },
  {
    "strainPct": 20.1,
    "stressGpa": 2.1977
  },
  {
    "strainPct": 20.5,
    "stressGpa": 2.374
  },
  {
    "strainPct": 21.0,
    "stressGpa": 2.4535
  },
  {
    "strainPct": 21.2,
    "stressGpa": 2.378
  },
  {
    "strainPct": 21.3,
    "stressGpa": 2.6777
  },
  {
    "strainPct": 21.4,
    "stressGpa": 2.563
  },
  {
    "strainPct": 21.9,
    "stressGpa": 2.6883
  },
  {
    "strainPct": 22.3,
    "stressGpa": 2.9477
  },
  {
    "strainPct": 22.8,
    "stressGpa": 2.9893
  },
  {
    "strainPct": 23.2,
    "stressGpa": 3.2327
  },
  {
    "strainPct": 23.5,
    "stressGpa": 3.1425
  },
  {
    "strainPct": 23.6,
    "stressGpa": 3.4334
  },
  {
    "strainPct": 23.7,
    "stressGpa": 3.0476
  },
  {
    "strainPct": 24.1,
    "stressGpa": 3.5477
  },
  {
    "strainPct": 24.2,
    "stressGpa": 3.2483
  },
  {
    "strainPct": 24.6,
    "stressGpa": 3.2879
  },
  {
    "strainPct": 24.9,
    "stressGpa": 2.8502
  },
  {
    "strainPct": 25.0,
    "stressGpa": 2.567
  },
  {
    "strainPct": 25.4,
    "stressGpa": 2.1797
  },
  {
    "strainPct": 25.9,
    "stressGpa": 2.2075
  },
  {
    "strainPct": 26.2,
    "stressGpa": 2.4432
  },
  {
    "strainPct": 26.3,
    "stressGpa": 2.1216
  },
  {
    "strainPct": 26.8,
    "stressGpa": 2.4529
  },
  {
    "strainPct": 27.2,
    "stressGpa": 2.6236
  },
  {
    "strainPct": 27.7,
    "stressGpa": 2.726
  },
  {
    "strainPct": 28.1,
    "stressGpa": 2.8296
  },
  {
    "strainPct": 28.6,
    "stressGpa": 2.7365
  },
  {
    "strainPct": 29.0,
    "stressGpa": 2.6146
  },
  {
    "strainPct": 29.1,
    "stressGpa": 2.5356
  },
  {
    "strainPct": 29.2,
    "stressGpa": 2.2547
  },
  {
    "strainPct": 29.3,
    "stressGpa": 1.8275
  },
  {
    "strainPct": 29.4,
    "stressGpa": 1.3804
  },
  {
    "strainPct": 29.5,
    "stressGpa": 1.3222
  },
  {
    "strainPct": 29.9,
    "stressGpa": 1.1667
  },
  {
    "strainPct": 30.4,
    "stressGpa": 1.3137
  },
  {
    "strainPct": 30.8,
    "stressGpa": 1.3725
  },
  {
    "strainPct": 31.3,
    "stressGpa": 1.4668
  },
  {
    "strainPct": 31.7,
    "stressGpa": 1.5318
  },
  {
    "strainPct": 31.8,
    "stressGpa": 1.2279
  },
  {
    "strainPct": 32.1,
    "stressGpa": 1.2192
  },
  {
    "strainPct": 32.6,
    "stressGpa": 0.8238
  },
  {
    "strainPct": 33.0,
    "stressGpa": 0.9995
  },
  {
    "strainPct": 33.5,
    "stressGpa": 0.9616
  },
  {
    "strainPct": 33.9,
    "stressGpa": 1.0725
  },
  {
    "strainPct": 34.4,
    "stressGpa": 1.1864
  },
  {
    "strainPct": 34.5,
    "stressGpa": 1.0882
  },
  {
    "strainPct": 34.6,
    "stressGpa": 0.3837
  },
  {
    "strainPct": 34.8,
    "stressGpa": 0.4811
  },
  {
    "strainPct": 35.3,
    "stressGpa": 0.6785
  },
  {
    "strainPct": 35.7,
    "stressGpa": 0.765
  },
  {
    "strainPct": 36.2,
    "stressGpa": 0.8548
  },
  {
    "strainPct": 36.3,
    "stressGpa": 0.5416
  },
  {
    "strainPct": 36.6,
    "stressGpa": 0.4463
  },
  {
    "strainPct": 37.1,
    "stressGpa": 0.5668
  },
  {
    "strainPct": 37.5,
    "stressGpa": 0.625
  },
  {
    "strainPct": 37.9,
    "stressGpa": 0.3244
  },
  {
    "strainPct": 38.4,
    "stressGpa": 0.269
  },
  {
    "strainPct": 38.8,
    "stressGpa": 0.3141
  },
  {
    "strainPct": 39.3,
    "stressGpa": 0.2836
  },
  {
    "strainPct": 39.7,
    "stressGpa": 0.5266
  },
  {
    "strainPct": 40.2,
    "stressGpa": 0.5287
  },
  {
    "strainPct": 40.6,
    "stressGpa": 0.3895
  },
  {
    "strainPct": 41.1,
    "stressGpa": 0.6149
  },
  {
    "strainPct": 41.5,
    "stressGpa": 0.4652
  },
  {
    "strainPct": 42.0,
    "stressGpa": 0.6341
  },
  {
    "strainPct": 42.4,
    "stressGpa": 0.4726
  },
  {
    "strainPct": 42.9,
    "stressGpa": 0.1503
  },
  {
    "strainPct": 43.3,
    "stressGpa": 0.2311
  },
  {
    "strainPct": 43.8,
    "stressGpa": 0.2367
  },
  {
    "strainPct": 44.2,
    "stressGpa": 0.25
  },
  {
    "strainPct": 44.6,
    "stressGpa": 0.2237
  },
  {
    "strainPct": 45.1,
    "stressGpa": 0.3461
  },
  {
    "strainPct": 45.4,
    "stressGpa": 0.4455
  },
  {
    "strainPct": 45.5,
    "stressGpa": 0.1495
  },
  {
    "strainPct": 46.0,
    "stressGpa": 0.3227
  },
  {
    "strainPct": 46.4,
    "stressGpa": 0.2243
  },
  {
    "strainPct": 46.9,
    "stressGpa": 0.2726
  },
  {
    "strainPct": 47.3,
    "stressGpa": 0.402
  },
  {
    "strainPct": 47.8,
    "stressGpa": 0.2751
  },
  {
    "strainPct": 48.2,
    "stressGpa": 0.1166
  },
  {
    "strainPct": 48.7,
    "stressGpa": 0.1799
  },
  {
    "strainPct": 49.1,
    "stressGpa": 0.1329
  },
  {
    "strainPct": 49.6,
    "stressGpa": 0.1192
  },
  {
    "strainPct": 50.0,
    "stressGpa": 0.2435
  }
];

export const CU_COMPRESSION_DATA: CuStressStrainPoint[] = [
  {
    "strainPct": -50.0,
    "stressGpa": -383.2973
  },
  {
    "strainPct": -49.9,
    "stressGpa": -380.2508
  },
  {
    "strainPct": -49.8,
    "stressGpa": -377.1522
  },
  {
    "strainPct": -49.7,
    "stressGpa": -373.7147
  },
  {
    "strainPct": -49.6,
    "stressGpa": -370.8586
  },
  {
    "strainPct": -49.5,
    "stressGpa": -367.4096
  },
  {
    "strainPct": -49.2,
    "stressGpa": -360.2418
  },
  {
    "strainPct": -49.1,
    "stressGpa": -353.0739
  },
  {
    "strainPct": -49.0,
    "stressGpa": -366.749
  },
  {
    "strainPct": -48.7,
    "stressGpa": -364.0331
  },
  {
    "strainPct": -48.3,
    "stressGpa": -352.8817
  },
  {
    "strainPct": -48.2,
    "stressGpa": -350.0585
  },
  {
    "strainPct": -48.1,
    "stressGpa": -347.0405
  },
  {
    "strainPct": -47.9,
    "stressGpa": -341.7567
  },
  {
    "strainPct": -47.8,
    "stressGpa": -338.6597
  },
  {
    "strainPct": -47.7,
    "stressGpa": -336.3299
  },
  {
    "strainPct": -47.6,
    "stressGpa": -333.2743
  },
  {
    "strainPct": -47.4,
    "stressGpa": -327.7121
  },
  {
    "strainPct": -47.0,
    "stressGpa": -317.0104
  },
  {
    "strainPct": -46.6,
    "stressGpa": -306.8851
  },
  {
    "strainPct": -46.4,
    "stressGpa": -301.6154
  },
  {
    "strainPct": -46.3,
    "stressGpa": -298.4045
  },
  {
    "strainPct": -46.1,
    "stressGpa": -294.1696
  },
  {
    "strainPct": -45.7,
    "stressGpa": -283.8323
  },
  {
    "strainPct": -45.4,
    "stressGpa": -276.0213
  },
  {
    "strainPct": -45.3,
    "stressGpa": -311.7899
  },
  {
    "strainPct": -45.2,
    "stressGpa": -316.9035
  },
  {
    "strainPct": -45.1,
    "stressGpa": -313.428
  },
  {
    "strainPct": -45.0,
    "stressGpa": -310.2315
  },
  {
    "strainPct": -44.9,
    "stressGpa": -307.1276
  },
  {
    "strainPct": -44.8,
    "stressGpa": -304.2768
  },
  {
    "strainPct": -44.7,
    "stressGpa": -301.1967
  },
  {
    "strainPct": -44.6,
    "stressGpa": -298.0143
  },
  {
    "strainPct": -44.4,
    "stressGpa": -292.6271
  },
  {
    "strainPct": -44.3,
    "stressGpa": -289.5303
  },
  {
    "strainPct": -44.0,
    "stressGpa": -280.9312
  },
  {
    "strainPct": -43.5,
    "stressGpa": -267.873
  },
  {
    "strainPct": -43.1,
    "stressGpa": -257.5379
  },
  {
    "strainPct": -42.7,
    "stressGpa": -248.1645
  },
  {
    "strainPct": -42.2,
    "stressGpa": -236.685
  },
  {
    "strainPct": -41.8,
    "stressGpa": -228.5849
  },
  {
    "strainPct": -41.4,
    "stressGpa": -220.2328
  },
  {
    "strainPct": -40.9,
    "stressGpa": -210.8749
  },
  {
    "strainPct": -40.5,
    "stressGpa": -203.7179
  },
  {
    "strainPct": -40.1,
    "stressGpa": -197.0495
  },
  {
    "strainPct": -39.7,
    "stressGpa": -190.6684
  },
  {
    "strainPct": -39.2,
    "stressGpa": -183.2601
  },
  {
    "strainPct": -38.8,
    "stressGpa": -177.9538
  },
  {
    "strainPct": -38.4,
    "stressGpa": -172.5582
  },
  {
    "strainPct": -37.9,
    "stressGpa": -166.4308
  },
  {
    "strainPct": -37.5,
    "stressGpa": -161.2445
  },
  {
    "strainPct": -37.1,
    "stressGpa": -156.9002
  },
  {
    "strainPct": -36.6,
    "stressGpa": -151.013
  },
  {
    "strainPct": -36.2,
    "stressGpa": -146.2699
  },
  {
    "strainPct": -35.8,
    "stressGpa": -141.7359
  },
  {
    "strainPct": -35.3,
    "stressGpa": -136.6495
  },
  {
    "strainPct": -34.9,
    "stressGpa": -132.9791
  },
  {
    "strainPct": -34.5,
    "stressGpa": -129.198
  },
  {
    "strainPct": -34.1,
    "stressGpa": -126.1957
  },
  {
    "strainPct": -33.6,
    "stressGpa": -122.3227
  },
  {
    "strainPct": -33.2,
    "stressGpa": -119.7307
  },
  {
    "strainPct": -32.8,
    "stressGpa": -116.8428
  },
  {
    "strainPct": -32.3,
    "stressGpa": -113.608
  },
  {
    "strainPct": -31.9,
    "stressGpa": -111.61
  },
  {
    "strainPct": -31.5,
    "stressGpa": -108.5957
  },
  {
    "strainPct": -31.0,
    "stressGpa": -105.2259
  },
  {
    "strainPct": -30.6,
    "stressGpa": -102.2064
  },
  {
    "strainPct": -30.2,
    "stressGpa": -99.4232
  },
  {
    "strainPct": -29.7,
    "stressGpa": -95.9352
  },
  {
    "strainPct": -29.3,
    "stressGpa": -93.2189
  },
  {
    "strainPct": -28.9,
    "stressGpa": -90.6119
  },
  {
    "strainPct": -28.4,
    "stressGpa": -87.4547
  },
  {
    "strainPct": -28.0,
    "stressGpa": -85.0461
  },
  {
    "strainPct": -27.6,
    "stressGpa": -82.5989
  },
  {
    "strainPct": -27.2,
    "stressGpa": -80.2936
  },
  {
    "strainPct": -26.7,
    "stressGpa": -77.4669
  },
  {
    "strainPct": -26.3,
    "stressGpa": -75.3597
  },
  {
    "strainPct": -25.9,
    "stressGpa": -73.2197
  },
  {
    "strainPct": -25.4,
    "stressGpa": -70.6797
  },
  {
    "strainPct": -25.0,
    "stressGpa": -68.7283
  },
  {
    "strainPct": -24.6,
    "stressGpa": -66.7496
  },
  {
    "strainPct": -24.1,
    "stressGpa": -64.632
  },
  {
    "strainPct": -23.7,
    "stressGpa": -62.968
  },
  {
    "strainPct": -23.3,
    "stressGpa": -61.2647
  },
  {
    "strainPct": -22.8,
    "stressGpa": -59.3071
  },
  {
    "strainPct": -22.4,
    "stressGpa": -57.5723
  },
  {
    "strainPct": -22.0,
    "stressGpa": -55.9607
  },
  {
    "strainPct": -21.6,
    "stressGpa": -54.4485
  },
  {
    "strainPct": -21.1,
    "stressGpa": -52.5314
  },
  {
    "strainPct": -20.7,
    "stressGpa": -51.1405
  },
  {
    "strainPct": -20.3,
    "stressGpa": -49.6586
  },
  {
    "strainPct": -19.8,
    "stressGpa": -47.8748
  },
  {
    "strainPct": -19.4,
    "stressGpa": -45.3815
  },
  {
    "strainPct": -19.0,
    "stressGpa": -43.9829
  },
  {
    "strainPct": -18.5,
    "stressGpa": -42.32
  },
  {
    "strainPct": -18.1,
    "stressGpa": -41.0021
  },
  {
    "strainPct": -17.7,
    "stressGpa": -39.7775
  },
  {
    "strainPct": -17.2,
    "stressGpa": -38.2471
  },
  {
    "strainPct": -16.8,
    "stressGpa": -37.0172
  },
  {
    "strainPct": -16.4,
    "stressGpa": -35.9264
  },
  {
    "strainPct": -15.9,
    "stressGpa": -34.5082
  },
  {
    "strainPct": -15.5,
    "stressGpa": -33.3949
  },
  {
    "strainPct": -15.1,
    "stressGpa": -32.3274
  },
  {
    "strainPct": -14.7,
    "stressGpa": -31.2299
  },
  {
    "strainPct": -14.2,
    "stressGpa": -29.9218
  },
  {
    "strainPct": -13.8,
    "stressGpa": -28.8967
  },
  {
    "strainPct": -13.4,
    "stressGpa": -27.9063
  },
  {
    "strainPct": -12.9,
    "stressGpa": -26.6193
  },
  {
    "strainPct": -12.5,
    "stressGpa": -25.4811
  },
  {
    "strainPct": -12.1,
    "stressGpa": -24.5184
  },
  {
    "strainPct": -11.6,
    "stressGpa": -23.1549
  },
  {
    "strainPct": -11.2,
    "stressGpa": -22.1416
  },
  {
    "strainPct": -10.8,
    "stressGpa": -21.0944
  },
  {
    "strainPct": -10.3,
    "stressGpa": -19.7927
  },
  {
    "strainPct": -9.9,
    "stressGpa": -18.7881
  },
  {
    "strainPct": -9.5,
    "stressGpa": -17.8282
  },
  {
    "strainPct": -9.1,
    "stressGpa": -16.843
  },
  {
    "strainPct": -8.6,
    "stressGpa": -15.6679
  },
  {
    "strainPct": -8.2,
    "stressGpa": -14.7689
  },
  {
    "strainPct": -7.8,
    "stressGpa": -13.9581
  },
  {
    "strainPct": -7.3,
    "stressGpa": -12.9044
  },
  {
    "strainPct": -6.9,
    "stressGpa": -12.0887
  },
  {
    "strainPct": -6.5,
    "stressGpa": -11.3013
  },
  {
    "strainPct": -6.0,
    "stressGpa": -10.2867
  },
  {
    "strainPct": -5.6,
    "stressGpa": -9.4885
  },
  {
    "strainPct": -5.2,
    "stressGpa": -8.8116
  },
  {
    "strainPct": -4.7,
    "stressGpa": -7.8368
  },
  {
    "strainPct": -4.3,
    "stressGpa": -7.1604
  },
  {
    "strainPct": -3.9,
    "stressGpa": -6.3996
  },
  {
    "strainPct": -3.4,
    "stressGpa": -5.5352
  },
  {
    "strainPct": -3.0,
    "stressGpa": -4.7844
  },
  {
    "strainPct": -2.6,
    "stressGpa": -4.1387
  },
  {
    "strainPct": -2.2,
    "stressGpa": -3.4585
  },
  {
    "strainPct": -1.7,
    "stressGpa": -2.6147
  },
  {
    "strainPct": -1.3,
    "stressGpa": -1.9654
  },
  {
    "strainPct": -0.9,
    "stressGpa": -1.3129
  },
  {
    "strainPct": -0.4,
    "stressGpa": -0.6013
  },
  {
    "strainPct": 0.0,
    "stressGpa": 0.007
  }
];
