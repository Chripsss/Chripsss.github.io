// Auto-generated from verified LAMMPS CNT tensile deformation outputs.
// Source: Personal Research/[Extra] Molecular dynamics/Tutorials/{breakable,unbreakable}.dat
// Conversion math matches Tutorials/plot_stress_strain_comparison.py exactly:
//   - Unbreakable (OPLS-AA, units real): 1 kcal/(mol*A^3) = 6.947695457 GPa (sign-inverted to positive tensile)
//   - Breakable (AIREBO, units metal):  1 eV/A^3 = 160.2176634 GPa
//   - CNT radius r = 5.2 A (cross-sectional area A = pi*r^2 = 84.95 A^2)
//   - Linear elastic fit for Young's modulus E over 0 <= strain <= 2.5%.

export interface CntPoint {
  strainPct: number;
  stressGpa: number;
  rawStress: number;
}

export interface CntSeriesMetrics {
  rawPointCount: number;
  sampledPointCount: number;
  detectedRawUnit: string;
  signInverted: boolean;
  youngsModulusGpa: number | null;
  youngsModulusTpa: number | null;
  utsGpa: number;
  utsStrainPct: number;
  maxStrainPct: number;
  hasRuptured: boolean;
  ruptureStrainPct: number | null;
  toughnessGjM3: number;
  sourceFile: string;
}

export const CNT_CONSTANTS = {
  radiusAngstrom: 5.2,
  crossSectionAreaA2: 84.95,
  kcalMolA3ToGpa: 6.947695457,
  evA3ToGpa: 160.2176634,
  elasticFitMaxStrainPct: 2.5,
} as const;

export const CNT_METRICS: {
  breakable: CntSeriesMetrics;
  unbreakable: CntSeriesMetrics;
} = {
  "breakable": {
    "rawPointCount": 301,
    "sampledPointCount": 151,
    "detectedRawUnit": "eV/A^3",
    "signInverted": false,
    "youngsModulusGpa": 1728.0,
    "youngsModulusTpa": 1.73,
    "utsGpa": 330.04,
    "utsStrainPct": 31.23,
    "maxStrainPct": 40.56,
    "hasRuptured": true,
    "ruptureStrainPct": 33.8,
    "toughnessGjM3": 70.0,
    "sourceFile": "Personal Research/[Extra] Molecular dynamics/Tutorials/breakable.dat"
  },
  "unbreakable": {
    "rawPointCount": 101,
    "sampledPointCount": 101,
    "detectedRawUnit": "kcal/(mol*A^3)",
    "signInverted": true,
    "youngsModulusGpa": 1925.8,
    "youngsModulusTpa": 1.93,
    "utsGpa": 386.45,
    "utsStrainPct": 17.85,
    "maxStrainPct": 18.03,
    "hasRuptured": false,
    "ruptureStrainPct": null,
    "toughnessGjM3": 36.1,
    "sourceFile": "Personal Research/[Extra] Molecular dynamics/Tutorials/unbreakable.dat"
  }
};

export const CNT_BREAKABLE_DATA: CntPoint[] = [
  {
    "strainPct": 0.0,
    "stressGpa": 24.446,
    "rawStress": 0.152577
  },
  {
    "strainPct": 0.2704,
    "stressGpa": 25.123,
    "rawStress": 0.156805
  },
  {
    "strainPct": 0.5408,
    "stressGpa": 28.972,
    "rawStress": 0.180829
  },
  {
    "strainPct": 0.8112,
    "stressGpa": 36.685,
    "rawStress": 0.228967
  },
  {
    "strainPct": 1.0816,
    "stressGpa": 63.59,
    "rawStress": 0.396895
  },
  {
    "strainPct": 1.352,
    "stressGpa": 37.581,
    "rawStress": 0.234562
  },
  {
    "strainPct": 1.6224,
    "stressGpa": 51.91,
    "rawStress": 0.323996
  },
  {
    "strainPct": 1.8928,
    "stressGpa": 56.488,
    "rawStress": 0.352573
  },
  {
    "strainPct": 2.1633,
    "stressGpa": 62.024,
    "rawStress": 0.387122
  },
  {
    "strainPct": 2.4337,
    "stressGpa": 60.663,
    "rawStress": 0.378632
  },
  {
    "strainPct": 2.7041,
    "stressGpa": 73.167,
    "rawStress": 0.456674
  },
  {
    "strainPct": 2.9745,
    "stressGpa": 82.358,
    "rawStress": 0.514039
  },
  {
    "strainPct": 3.2449,
    "stressGpa": 79.641,
    "rawStress": 0.497082
  },
  {
    "strainPct": 3.5153,
    "stressGpa": 88.768,
    "rawStress": 0.554048
  },
  {
    "strainPct": 3.7857,
    "stressGpa": 93.471,
    "rawStress": 0.5834
  },
  {
    "strainPct": 4.0561,
    "stressGpa": 90.215,
    "rawStress": 0.56308
  },
  {
    "strainPct": 4.3265,
    "stressGpa": 96.62,
    "rawStress": 0.603052
  },
  {
    "strainPct": 4.5969,
    "stressGpa": 111.451,
    "rawStress": 0.695624
  },
  {
    "strainPct": 4.8673,
    "stressGpa": 108.536,
    "rawStress": 0.677426
  },
  {
    "strainPct": 5.1377,
    "stressGpa": 118.537,
    "rawStress": 0.739847
  },
  {
    "strainPct": 5.4081,
    "stressGpa": 112.155,
    "rawStress": 0.700017
  },
  {
    "strainPct": 5.6785,
    "stressGpa": 127.661,
    "rawStress": 0.796799
  },
  {
    "strainPct": 5.9489,
    "stressGpa": 123.709,
    "rawStress": 0.772134
  },
  {
    "strainPct": 6.2194,
    "stressGpa": 123.66,
    "rawStress": 0.771827
  },
  {
    "strainPct": 6.4898,
    "stressGpa": 136.559,
    "rawStress": 0.852335
  },
  {
    "strainPct": 6.7602,
    "stressGpa": 142.47,
    "rawStress": 0.889229
  },
  {
    "strainPct": 7.0306,
    "stressGpa": 136.955,
    "rawStress": 0.854806
  },
  {
    "strainPct": 7.301,
    "stressGpa": 140.681,
    "rawStress": 0.878064
  },
  {
    "strainPct": 7.5714,
    "stressGpa": 148.902,
    "rawStress": 0.929376
  },
  {
    "strainPct": 7.8418,
    "stressGpa": 149.29,
    "rawStress": 0.931792
  },
  {
    "strainPct": 8.1122,
    "stressGpa": 154.651,
    "rawStress": 0.965255
  },
  {
    "strainPct": 8.3826,
    "stressGpa": 153.46,
    "rawStress": 0.957819
  },
  {
    "strainPct": 8.653,
    "stressGpa": 159.83,
    "rawStress": 0.997578
  },
  {
    "strainPct": 8.9234,
    "stressGpa": 159.746,
    "rawStress": 0.997055
  },
  {
    "strainPct": 9.1938,
    "stressGpa": 157.211,
    "rawStress": 0.981236
  },
  {
    "strainPct": 9.4642,
    "stressGpa": 165.876,
    "rawStress": 1.035314
  },
  {
    "strainPct": 9.7346,
    "stressGpa": 169.179,
    "rawStress": 1.055934
  },
  {
    "strainPct": 10.005,
    "stressGpa": 180.855,
    "rawStress": 1.128806
  },
  {
    "strainPct": 10.2755,
    "stressGpa": 164.16,
    "rawStress": 1.024607
  },
  {
    "strainPct": 10.5459,
    "stressGpa": 168.909,
    "rawStress": 1.054244
  },
  {
    "strainPct": 10.8163,
    "stressGpa": 176.208,
    "rawStress": 1.099806
  },
  {
    "strainPct": 11.0867,
    "stressGpa": 192.749,
    "rawStress": 1.203046
  },
  {
    "strainPct": 11.3571,
    "stressGpa": 181.35,
    "rawStress": 1.131896
  },
  {
    "strainPct": 11.6275,
    "stressGpa": 185.652,
    "rawStress": 1.158751
  },
  {
    "strainPct": 11.8979,
    "stressGpa": 189.939,
    "rawStress": 1.185506
  },
  {
    "strainPct": 12.1683,
    "stressGpa": 195.793,
    "rawStress": 1.222045
  },
  {
    "strainPct": 12.4387,
    "stressGpa": 197.517,
    "rawStress": 1.232804
  },
  {
    "strainPct": 12.7091,
    "stressGpa": 203.277,
    "rawStress": 1.268754
  },
  {
    "strainPct": 12.9795,
    "stressGpa": 193.639,
    "rawStress": 1.208597
  },
  {
    "strainPct": 13.2499,
    "stressGpa": 189.843,
    "rawStress": 1.184907
  },
  {
    "strainPct": 13.5203,
    "stressGpa": 199.224,
    "rawStress": 1.243458
  },
  {
    "strainPct": 13.7907,
    "stressGpa": 194.697,
    "rawStress": 1.215201
  },
  {
    "strainPct": 14.0611,
    "stressGpa": 200.111,
    "rawStress": 1.248998
  },
  {
    "strainPct": 14.3316,
    "stressGpa": 207.275,
    "rawStress": 1.293712
  },
  {
    "strainPct": 14.602,
    "stressGpa": 194.931,
    "rawStress": 1.216663
  },
  {
    "strainPct": 14.8724,
    "stressGpa": 206.044,
    "rawStress": 1.286025
  },
  {
    "strainPct": 15.1428,
    "stressGpa": 224.576,
    "rawStress": 1.401694
  },
  {
    "strainPct": 15.4132,
    "stressGpa": 214.857,
    "rawStress": 1.341032
  },
  {
    "strainPct": 15.6836,
    "stressGpa": 207.94,
    "rawStress": 1.29786
  },
  {
    "strainPct": 15.954,
    "stressGpa": 209.114,
    "rawStress": 1.305187
  },
  {
    "strainPct": 16.2244,
    "stressGpa": 235.088,
    "rawStress": 1.467302
  },
  {
    "strainPct": 16.4948,
    "stressGpa": 216.832,
    "rawStress": 1.35336
  },
  {
    "strainPct": 16.7652,
    "stressGpa": 226.928,
    "rawStress": 1.416373
  },
  {
    "strainPct": 17.0356,
    "stressGpa": 220.471,
    "rawStress": 1.376074
  },
  {
    "strainPct": 17.306,
    "stressGpa": 252.682,
    "rawStress": 1.577117
  },
  {
    "strainPct": 17.5764,
    "stressGpa": 245.637,
    "rawStress": 1.533146
  },
  {
    "strainPct": 17.8468,
    "stressGpa": 226.926,
    "rawStress": 1.416358
  },
  {
    "strainPct": 18.1172,
    "stressGpa": 216.894,
    "rawStress": 1.353744
  },
  {
    "strainPct": 18.3877,
    "stressGpa": 238.953,
    "rawStress": 1.491429
  },
  {
    "strainPct": 18.6581,
    "stressGpa": 271.865,
    "rawStress": 1.696847
  },
  {
    "strainPct": 18.9285,
    "stressGpa": 223.304,
    "rawStress": 1.393751
  },
  {
    "strainPct": 19.1989,
    "stressGpa": 231.914,
    "rawStress": 1.44749
  },
  {
    "strainPct": 19.4693,
    "stressGpa": 243.603,
    "rawStress": 1.520449
  },
  {
    "strainPct": 19.7397,
    "stressGpa": 240.763,
    "rawStress": 1.502727
  },
  {
    "strainPct": 20.0101,
    "stressGpa": 248.629,
    "rawStress": 1.551822
  },
  {
    "strainPct": 20.4157,
    "stressGpa": 231.133,
    "rawStress": 1.442617
  },
  {
    "strainPct": 20.6861,
    "stressGpa": 251.569,
    "rawStress": 1.57017
  },
  {
    "strainPct": 20.9565,
    "stressGpa": 228.132,
    "rawStress": 1.423889
  },
  {
    "strainPct": 21.2269,
    "stressGpa": 238.086,
    "rawStress": 1.486014
  },
  {
    "strainPct": 21.4973,
    "stressGpa": 267.034,
    "rawStress": 1.666697
  },
  {
    "strainPct": 21.7677,
    "stressGpa": 259.197,
    "rawStress": 1.617781
  },
  {
    "strainPct": 22.0381,
    "stressGpa": 268.996,
    "rawStress": 1.678942
  },
  {
    "strainPct": 22.3086,
    "stressGpa": 253.157,
    "rawStress": 1.580082
  },
  {
    "strainPct": 22.579,
    "stressGpa": 255.002,
    "rawStress": 1.591595
  },
  {
    "strainPct": 22.8494,
    "stressGpa": 237.107,
    "rawStress": 1.479906
  },
  {
    "strainPct": 23.1198,
    "stressGpa": 278.542,
    "rawStress": 1.738524
  },
  {
    "strainPct": 23.3902,
    "stressGpa": 264.489,
    "rawStress": 1.650809
  },
  {
    "strainPct": 23.6606,
    "stressGpa": 254.726,
    "rawStress": 1.589877
  },
  {
    "strainPct": 23.931,
    "stressGpa": 266.5,
    "rawStress": 1.66336
  },
  {
    "strainPct": 24.2014,
    "stressGpa": 260.353,
    "rawStress": 1.624996
  },
  {
    "strainPct": 24.4718,
    "stressGpa": 270.524,
    "rawStress": 1.688478
  },
  {
    "strainPct": 24.7422,
    "stressGpa": 277.657,
    "rawStress": 1.732999
  },
  {
    "strainPct": 25.0126,
    "stressGpa": 272.767,
    "rawStress": 1.70248
  },
  {
    "strainPct": 25.283,
    "stressGpa": 277.459,
    "rawStress": 1.731763
  },
  {
    "strainPct": 25.5534,
    "stressGpa": 287.358,
    "rawStress": 1.793548
  },
  {
    "strainPct": 25.8238,
    "stressGpa": 263.239,
    "rawStress": 1.643006
  },
  {
    "strainPct": 26.0942,
    "stressGpa": 274.471,
    "rawStress": 1.713116
  },
  {
    "strainPct": 26.3647,
    "stressGpa": 275.935,
    "rawStress": 1.722249
  },
  {
    "strainPct": 26.6351,
    "stressGpa": 268.559,
    "rawStress": 1.676211
  },
  {
    "strainPct": 26.9055,
    "stressGpa": 276.761,
    "rawStress": 1.727404
  },
  {
    "strainPct": 27.1759,
    "stressGpa": 304.359,
    "rawStress": 1.899658
  },
  {
    "strainPct": 27.4463,
    "stressGpa": 301.171,
    "rawStress": 1.879762
  },
  {
    "strainPct": 27.7167,
    "stressGpa": 291.825,
    "rawStress": 1.821428
  },
  {
    "strainPct": 27.9871,
    "stressGpa": 289.25,
    "rawStress": 1.805355
  },
  {
    "strainPct": 28.2575,
    "stressGpa": 270.208,
    "rawStress": 1.686507
  },
  {
    "strainPct": 28.5279,
    "stressGpa": 267.608,
    "rawStress": 1.67028
  },
  {
    "strainPct": 28.7983,
    "stressGpa": 277.676,
    "rawStress": 1.733116
  },
  {
    "strainPct": 29.0687,
    "stressGpa": 300.73,
    "rawStress": 1.877012
  },
  {
    "strainPct": 29.3391,
    "stressGpa": 308.838,
    "rawStress": 1.927615
  },
  {
    "strainPct": 29.6095,
    "stressGpa": 300.697,
    "rawStress": 1.876803
  },
  {
    "strainPct": 29.8799,
    "stressGpa": 304.654,
    "rawStress": 1.901501
  },
  {
    "strainPct": 30.1503,
    "stressGpa": 312.33,
    "rawStress": 1.94941
  },
  {
    "strainPct": 30.4208,
    "stressGpa": 311.926,
    "rawStress": 1.946886
  },
  {
    "strainPct": 30.6912,
    "stressGpa": 326.689,
    "rawStress": 2.039035
  },
  {
    "strainPct": 30.9616,
    "stressGpa": 298.043,
    "rawStress": 1.860238
  },
  {
    "strainPct": 31.232,
    "stressGpa": 330.039,
    "rawStress": 2.059943
  },
  {
    "strainPct": 31.5024,
    "stressGpa": 310.376,
    "rawStress": 1.937216
  },
  {
    "strainPct": 31.7728,
    "stressGpa": 294.291,
    "rawStress": 1.836818
  },
  {
    "strainPct": 32.0432,
    "stressGpa": 270.303,
    "rawStress": 1.6871
  },
  {
    "strainPct": 32.3136,
    "stressGpa": 275.508,
    "rawStress": 1.719586
  },
  {
    "strainPct": 32.584,
    "stressGpa": 247.097,
    "rawStress": 1.54226
  },
  {
    "strainPct": 32.8544,
    "stressGpa": 208.661,
    "rawStress": 1.302361
  },
  {
    "strainPct": 33.1248,
    "stressGpa": 195.645,
    "rawStress": 1.221123
  },
  {
    "strainPct": 33.3952,
    "stressGpa": 181.914,
    "rawStress": 1.135418
  },
  {
    "strainPct": 33.6656,
    "stressGpa": 87.094,
    "rawStress": 0.543598
  },
  {
    "strainPct": 33.8008,
    "stressGpa": 16.139,
    "rawStress": 0.100734
  },
  {
    "strainPct": 33.936,
    "stressGpa": -15.468,
    "rawStress": -0.096542
  },
  {
    "strainPct": 34.2064,
    "stressGpa": 0.995,
    "rawStress": 0.006212
  },
  {
    "strainPct": 34.4769,
    "stressGpa": 12.839,
    "rawStress": 0.080136
  },
  {
    "strainPct": 34.7473,
    "stressGpa": 39.462,
    "rawStress": 0.246303
  },
  {
    "strainPct": 35.0177,
    "stressGpa": 53.743,
    "rawStress": 0.335436
  },
  {
    "strainPct": 35.2881,
    "stressGpa": 28.129,
    "rawStress": 0.175569
  },
  {
    "strainPct": 35.5585,
    "stressGpa": 24.518,
    "rawStress": 0.153032
  },
  {
    "strainPct": 35.8289,
    "stressGpa": 33.323,
    "rawStress": 0.207983
  },
  {
    "strainPct": 36.0993,
    "stressGpa": 20.384,
    "rawStress": 0.127228
  },
  {
    "strainPct": 36.3697,
    "stressGpa": 14.756,
    "rawStress": 0.0921
  },
  {
    "strainPct": 36.6401,
    "stressGpa": 26.447,
    "rawStress": 0.165071
  },
  {
    "strainPct": 36.9105,
    "stressGpa": 37.333,
    "rawStress": 0.233016
  },
  {
    "strainPct": 37.1809,
    "stressGpa": 62.658,
    "rawStress": 0.391079
  },
  {
    "strainPct": 37.4513,
    "stressGpa": 40.783,
    "rawStress": 0.254549
  },
  {
    "strainPct": 37.7217,
    "stressGpa": 35.659,
    "rawStress": 0.222568
  },
  {
    "strainPct": 37.9921,
    "stressGpa": 14.941,
    "rawStress": 0.093254
  },
  {
    "strainPct": 38.2625,
    "stressGpa": 35.111,
    "rawStress": 0.219146
  },
  {
    "strainPct": 38.533,
    "stressGpa": 48.628,
    "rawStress": 0.30351
  },
  {
    "strainPct": 38.8034,
    "stressGpa": 49.535,
    "rawStress": 0.309171
  },
  {
    "strainPct": 39.0738,
    "stressGpa": 45.903,
    "rawStress": 0.286506
  },
  {
    "strainPct": 39.3442,
    "stressGpa": 45.258,
    "rawStress": 0.282479
  },
  {
    "strainPct": 39.6146,
    "stressGpa": 39.425,
    "rawStress": 0.246069
  },
  {
    "strainPct": 39.885,
    "stressGpa": 7.879,
    "rawStress": 0.049179
  },
  {
    "strainPct": 40.1554,
    "stressGpa": -22.874,
    "rawStress": -0.142765
  },
  {
    "strainPct": 40.561,
    "stressGpa": 10.509,
    "rawStress": 0.06559
  }
];

export const CNT_UNBREAKABLE_DATA: CntPoint[] = [
  {
    "strainPct": 0.0,
    "stressGpa": 6.531,
    "rawStress": -0.940021
  },
  {
    "strainPct": 0.1803,
    "stressGpa": 27.482,
    "rawStress": -3.955622
  },
  {
    "strainPct": 0.3605,
    "stressGpa": 27.075,
    "rawStress": -3.897019
  },
  {
    "strainPct": 0.5408,
    "stressGpa": 8.102,
    "rawStress": -1.166166
  },
  {
    "strainPct": 0.7211,
    "stressGpa": 29.72,
    "rawStress": -4.277641
  },
  {
    "strainPct": 0.9014,
    "stressGpa": 42.364,
    "rawStress": -6.097514
  },
  {
    "strainPct": 1.0816,
    "stressGpa": 26.005,
    "rawStress": -3.743031
  },
  {
    "strainPct": 1.2619,
    "stressGpa": 38.698,
    "rawStress": -5.569947
  },
  {
    "strainPct": 1.4422,
    "stressGpa": 45.236,
    "rawStress": -6.510907
  },
  {
    "strainPct": 1.6224,
    "stressGpa": 62.208,
    "rawStress": -8.953726
  },
  {
    "strainPct": 1.8027,
    "stressGpa": 39.832,
    "rawStress": -5.733106
  },
  {
    "strainPct": 1.983,
    "stressGpa": 58.814,
    "rawStress": -8.465258
  },
  {
    "strainPct": 2.1633,
    "stressGpa": 53.856,
    "rawStress": -7.751567
  },
  {
    "strainPct": 2.3435,
    "stressGpa": 52.528,
    "rawStress": -7.560561
  },
  {
    "strainPct": 2.5238,
    "stressGpa": 69.531,
    "rawStress": -10.007749
  },
  {
    "strainPct": 2.7041,
    "stressGpa": 66.12,
    "rawStress": -9.516827
  },
  {
    "strainPct": 2.8843,
    "stressGpa": 77.725,
    "rawStress": -11.18718
  },
  {
    "strainPct": 3.0646,
    "stressGpa": 81.024,
    "rawStress": -11.661959
  },
  {
    "strainPct": 3.2449,
    "stressGpa": 87.12,
    "rawStress": -12.539423
  },
  {
    "strainPct": 3.4252,
    "stressGpa": 90.442,
    "rawStress": -13.017586
  },
  {
    "strainPct": 3.6054,
    "stressGpa": 84.621,
    "rawStress": -12.179732
  },
  {
    "strainPct": 3.7857,
    "stressGpa": 91.779,
    "rawStress": -13.209926
  },
  {
    "strainPct": 3.966,
    "stressGpa": 102.63,
    "rawStress": -14.771838
  },
  {
    "strainPct": 4.1462,
    "stressGpa": 90.491,
    "rawStress": -13.02455
  },
  {
    "strainPct": 4.3265,
    "stressGpa": 102.905,
    "rawStress": -14.811333
  },
  {
    "strainPct": 4.5068,
    "stressGpa": 112.51,
    "rawStress": -16.193827
  },
  {
    "strainPct": 4.687,
    "stressGpa": 125.755,
    "rawStress": -18.100273
  },
  {
    "strainPct": 4.8673,
    "stressGpa": 111.574,
    "rawStress": -16.059082
  },
  {
    "strainPct": 5.0476,
    "stressGpa": 124.313,
    "rawStress": -17.892668
  },
  {
    "strainPct": 5.2279,
    "stressGpa": 138.552,
    "rawStress": -19.942158
  },
  {
    "strainPct": 5.4081,
    "stressGpa": 126.61,
    "rawStress": -18.223357
  },
  {
    "strainPct": 5.5884,
    "stressGpa": 128.059,
    "rawStress": -18.431871
  },
  {
    "strainPct": 5.7687,
    "stressGpa": 140.763,
    "rawStress": -20.260316
  },
  {
    "strainPct": 5.9489,
    "stressGpa": 133.694,
    "rawStress": -19.242912
  },
  {
    "strainPct": 6.1292,
    "stressGpa": 143.728,
    "rawStress": -20.687159
  },
  {
    "strainPct": 6.3095,
    "stressGpa": 144.877,
    "rawStress": -20.852464
  },
  {
    "strainPct": 6.4898,
    "stressGpa": 154.294,
    "rawStress": -22.207905
  },
  {
    "strainPct": 6.67,
    "stressGpa": 158.366,
    "rawStress": -22.793974
  },
  {
    "strainPct": 6.8503,
    "stressGpa": 167.497,
    "rawStress": -24.108333
  },
  {
    "strainPct": 7.0306,
    "stressGpa": 164.859,
    "rawStress": -23.728606
  },
  {
    "strainPct": 7.2108,
    "stressGpa": 169.873,
    "rawStress": -24.450322
  },
  {
    "strainPct": 7.3911,
    "stressGpa": 169.952,
    "rawStress": -24.461564
  },
  {
    "strainPct": 7.5714,
    "stressGpa": 174.756,
    "rawStress": -25.153071
  },
  {
    "strainPct": 7.7517,
    "stressGpa": 161.373,
    "rawStress": -23.226823
  },
  {
    "strainPct": 7.9319,
    "stressGpa": 177.579,
    "rawStress": -25.559363
  },
  {
    "strainPct": 8.1122,
    "stressGpa": 192.825,
    "rawStress": -27.753794
  },
  {
    "strainPct": 8.2925,
    "stressGpa": 175.929,
    "rawStress": -25.321991
  },
  {
    "strainPct": 8.4727,
    "stressGpa": 200.366,
    "rawStress": -28.839159
  },
  {
    "strainPct": 8.653,
    "stressGpa": 184.761,
    "rawStress": -26.59312
  },
  {
    "strainPct": 8.8333,
    "stressGpa": 190.223,
    "rawStress": -27.379346
  },
  {
    "strainPct": 9.0136,
    "stressGpa": 190.955,
    "rawStress": -27.484595
  },
  {
    "strainPct": 9.1938,
    "stressGpa": 203.989,
    "rawStress": -29.360641
  },
  {
    "strainPct": 9.3741,
    "stressGpa": 200.375,
    "rawStress": -28.840474
  },
  {
    "strainPct": 9.5544,
    "stressGpa": 210.782,
    "rawStress": -30.338469
  },
  {
    "strainPct": 9.7346,
    "stressGpa": 214.196,
    "rawStress": -30.8298
  },
  {
    "strainPct": 9.9149,
    "stressGpa": 213.961,
    "rawStress": -30.795905
  },
  {
    "strainPct": 10.0952,
    "stressGpa": 224.516,
    "rawStress": -32.315156
  },
  {
    "strainPct": 10.2755,
    "stressGpa": 222.035,
    "rawStress": -31.958054
  },
  {
    "strainPct": 10.4557,
    "stressGpa": 219.183,
    "rawStress": -31.547632
  },
  {
    "strainPct": 10.636,
    "stressGpa": 234.256,
    "rawStress": -33.717048
  },
  {
    "strainPct": 10.8163,
    "stressGpa": 238.288,
    "rawStress": -34.297428
  },
  {
    "strainPct": 10.9965,
    "stressGpa": 226.135,
    "rawStress": -32.548164
  },
  {
    "strainPct": 11.1768,
    "stressGpa": 231.562,
    "rawStress": -33.32933
  },
  {
    "strainPct": 11.3571,
    "stressGpa": 238.725,
    "rawStress": -34.360281
  },
  {
    "strainPct": 11.5374,
    "stressGpa": 252.699,
    "rawStress": -36.371673
  },
  {
    "strainPct": 11.7176,
    "stressGpa": 254.535,
    "rawStress": -36.635897
  },
  {
    "strainPct": 11.8979,
    "stressGpa": 250.507,
    "rawStress": -36.056076
  },
  {
    "strainPct": 12.0782,
    "stressGpa": 258.638,
    "rawStress": -37.226499
  },
  {
    "strainPct": 12.2584,
    "stressGpa": 282.248,
    "rawStress": -40.624727
  },
  {
    "strainPct": 12.4387,
    "stressGpa": 277.56,
    "rawStress": -39.949912
  },
  {
    "strainPct": 12.619,
    "stressGpa": 263.41,
    "rawStress": -37.913303
  },
  {
    "strainPct": 12.7993,
    "stressGpa": 290.036,
    "rawStress": -41.745704
  },
  {
    "strainPct": 12.9795,
    "stressGpa": 294.18,
    "rawStress": -42.342069
  },
  {
    "strainPct": 13.1598,
    "stressGpa": 285.714,
    "rawStress": -41.123592
  },
  {
    "strainPct": 13.3401,
    "stressGpa": 296.126,
    "rawStress": -42.62226
  },
  {
    "strainPct": 13.5203,
    "stressGpa": 301.86,
    "rawStress": -43.447467
  },
  {
    "strainPct": 13.7006,
    "stressGpa": 289.184,
    "rawStress": -41.623055
  },
  {
    "strainPct": 13.8809,
    "stressGpa": 296.392,
    "rawStress": -42.660469
  },
  {
    "strainPct": 14.0611,
    "stressGpa": 303.938,
    "rawStress": -43.746648
  },
  {
    "strainPct": 14.2414,
    "stressGpa": 291.711,
    "rawStress": -41.986722
  },
  {
    "strainPct": 14.4217,
    "stressGpa": 310.059,
    "rawStress": -44.627649
  },
  {
    "strainPct": 14.602,
    "stressGpa": 319.861,
    "rawStress": -46.038412
  },
  {
    "strainPct": 14.7822,
    "stressGpa": 305.951,
    "rawStress": -44.036346
  },
  {
    "strainPct": 14.9625,
    "stressGpa": 343.521,
    "rawStress": -49.443919
  },
  {
    "strainPct": 15.1428,
    "stressGpa": 337.376,
    "rawStress": -48.559471
  },
  {
    "strainPct": 15.323,
    "stressGpa": 315.338,
    "rawStress": -45.387365
  },
  {
    "strainPct": 15.5033,
    "stressGpa": 349.276,
    "rawStress": -50.272211
  },
  {
    "strainPct": 15.6836,
    "stressGpa": 333.475,
    "rawStress": -47.997962
  },
  {
    "strainPct": 15.8639,
    "stressGpa": 333.93,
    "rawStress": -48.063476
  },
  {
    "strainPct": 16.0441,
    "stressGpa": 343.324,
    "rawStress": -49.415583
  },
  {
    "strainPct": 16.2244,
    "stressGpa": 347.824,
    "rawStress": -50.063197
  },
  {
    "strainPct": 16.4047,
    "stressGpa": 349.896,
    "rawStress": -50.361496
  },
  {
    "strainPct": 16.5849,
    "stressGpa": 346.567,
    "rawStress": -49.882251
  },
  {
    "strainPct": 16.7652,
    "stressGpa": 352.603,
    "rawStress": -50.751037
  },
  {
    "strainPct": 16.9455,
    "stressGpa": 354.61,
    "rawStress": -51.039966
  },
  {
    "strainPct": 17.1258,
    "stressGpa": 365.539,
    "rawStress": -52.613006
  },
  {
    "strainPct": 17.306,
    "stressGpa": 373.808,
    "rawStress": -53.803118
  },
  {
    "strainPct": 17.4863,
    "stressGpa": 377.649,
    "rawStress": -54.35605
  },
  {
    "strainPct": 17.6666,
    "stressGpa": 373.825,
    "rawStress": -53.805643
  },
  {
    "strainPct": 17.8468,
    "stressGpa": 386.448,
    "rawStress": -55.622408
  },
  {
    "strainPct": 18.0271,
    "stressGpa": 380.779,
    "rawStress": -54.806486
  }
];
