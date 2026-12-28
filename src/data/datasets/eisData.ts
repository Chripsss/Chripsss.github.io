// Auto-generated from verified RHAC Supercapacitor IA-100 EIS CSV exports.
// Source: Personal Research/Technical Writing/Organized_Experimental_Data/
// Polarity convention: capacitive behavior has zImagOhm < 0 (phaseDeg < 0),
// so first-quadrant Nyquist plots Z'' inverted as negZImagOhm = -zImagOhm > 0.
// Downsampled to ~135 log-spaced points per sweep (duplicate frequencies collapsed by median).

export interface EisPoint {
  freqHz: number;
  zRealOhm: number;     // Rs (Ohm)
  zImagOhm: number;     // Xs (Ohm), capacitive < 0
  negZImagOhm: number;  // -Xs (Ohm), first-quadrant Nyquist > 0
  zMagOhm: number;      // |Z| (Ohm)
  phaseDeg: number;     // Phase (deg), capacitive < 0
}

export interface EisSeriesStats {
  rawRows: number;
  uniqueFrequencies: number;
  sampledPoints: number;
  freqMinHz: number;
  freqMaxHz: number;
  rsAt100kHzOhm: number;
  minRsAbove100HzOhm: number;
  minPhaseDeg: number;
  capacitanceAt1Hz_mF: number | null;
  sourceFile: string;
}

export interface EisSeries {
  id: string;
  label: string;
  collector: string;
  method: string;
  acAmplitudeMv: number;
  pressureMpa: number | null;
  color: string;
  stats: EisSeriesStats;
  points: EisPoint[];
}

export const EIS_PRESSING_SERIES: EisSeries[] = [
  {
    "id": "smnp",
    "label": "SMNP (Mesh, No Pressing)",
    "collector": "SS Mesh",
    "method": "Unpressed",
    "acAmplitudeMv": 10,
    "pressureMpa": null,
    "color": "#0ea5e9",
    "stats": {
      "rawRows": 200,
      "uniqueFrequencies": 200,
      "sampledPoints": 135,
      "freqMinHz": 1.0,
      "freqMaxHz": 100000.0,
      "rsAt100kHzOhm": 4.998,
      "minRsAbove100HzOhm": 3.921,
      "minPhaseDeg": -86.62,
      "capacitanceAt1Hz_mF": 0.535,
      "sourceFile": "Personal Research/Technical Writing/Organized_Experimental_Data/01_Figure5_Figure6_Pressing_Screening_Corrected/SMNP_10mV_1Hz-100kHz_200steps_Corrected.csv"
    },
    "points": [
      {
        "freqHz": 1.0,
        "zRealOhm": 79.958,
        "zImagOhm": -297.656,
        "negZImagOhm": 297.656,
        "zMagOhm": 308.2083,
        "phaseDeg": -74.964
      },
      {
        "freqHz": 1.0596,
        "zRealOhm": 73.967,
        "zImagOhm": -280.45,
        "negZImagOhm": 280.45,
        "zMagOhm": 290.0402,
        "phaseDeg": -75.225
      },
      {
        "freqHz": 1.1895,
        "zRealOhm": 66.445,
        "zImagOhm": -257.086,
        "negZImagOhm": 257.086,
        "zMagOhm": 265.5337,
        "phaseDeg": -75.509
      },
      {
        "freqHz": 1.2604,
        "zRealOhm": 62.547,
        "zImagOhm": -246.609,
        "negZImagOhm": 246.609,
        "zMagOhm": 254.4172,
        "phaseDeg": -75.768
      },
      {
        "freqHz": 1.415,
        "zRealOhm": 54.274,
        "zImagOhm": -230.454,
        "negZImagOhm": 230.454,
        "zMagOhm": 236.7588,
        "phaseDeg": -76.748
      },
      {
        "freqHz": 1.4993,
        "zRealOhm": 52.324,
        "zImagOhm": -220.945,
        "negZImagOhm": 220.945,
        "zMagOhm": 227.0561,
        "phaseDeg": -76.677
      },
      {
        "freqHz": 1.6832,
        "zRealOhm": 48.41,
        "zImagOhm": -209.189,
        "negZImagOhm": 209.189,
        "zMagOhm": 214.7174,
        "phaseDeg": -76.97
      },
      {
        "freqHz": 1.7834,
        "zRealOhm": 42.338,
        "zImagOhm": -201.547,
        "negZImagOhm": 201.547,
        "zMagOhm": 205.9459,
        "phaseDeg": -78.137
      },
      {
        "freqHz": 2.0022,
        "zRealOhm": 39.645,
        "zImagOhm": -187.037,
        "negZImagOhm": 187.037,
        "zMagOhm": 191.1925,
        "phaseDeg": -78.033
      },
      {
        "freqHz": 2.1215,
        "zRealOhm": 39.078,
        "zImagOhm": -183.901,
        "negZImagOhm": 183.901,
        "zMagOhm": 188.0071,
        "phaseDeg": -78.003
      },
      {
        "freqHz": 2.3817,
        "zRealOhm": 30.424,
        "zImagOhm": -176.713,
        "negZImagOhm": 176.713,
        "zMagOhm": 179.3129,
        "phaseDeg": -80.231
      },
      {
        "freqHz": 2.5235,
        "zRealOhm": 29.367,
        "zImagOhm": -166.732,
        "negZImagOhm": 166.732,
        "zMagOhm": 169.2985,
        "phaseDeg": -80.011
      },
      {
        "freqHz": 2.8331,
        "zRealOhm": 28.643,
        "zImagOhm": -158.473,
        "negZImagOhm": 158.473,
        "zMagOhm": 161.0407,
        "phaseDeg": -79.755
      },
      {
        "freqHz": 3.0018,
        "zRealOhm": 24.204,
        "zImagOhm": -154.496,
        "negZImagOhm": 154.496,
        "zMagOhm": 156.3805,
        "phaseDeg": -81.096
      },
      {
        "freqHz": 3.3701,
        "zRealOhm": 21.453,
        "zImagOhm": -143.816,
        "negZImagOhm": 143.816,
        "zMagOhm": 145.4073,
        "phaseDeg": -81.516
      },
      {
        "freqHz": 3.5708,
        "zRealOhm": 18.417,
        "zImagOhm": -142.451,
        "negZImagOhm": 142.451,
        "zMagOhm": 143.6366,
        "phaseDeg": -82.633
      },
      {
        "freqHz": 4.0088,
        "zRealOhm": 15.813,
        "zImagOhm": -133.71,
        "negZImagOhm": 133.71,
        "zMagOhm": 134.6418,
        "phaseDeg": -83.255
      },
      {
        "freqHz": 4.2476,
        "zRealOhm": 17.179,
        "zImagOhm": -131.502,
        "negZImagOhm": 131.502,
        "zMagOhm": 132.6194,
        "phaseDeg": -82.557
      },
      {
        "freqHz": 4.7686,
        "zRealOhm": 12.399,
        "zImagOhm": -122.786,
        "negZImagOhm": 122.786,
        "zMagOhm": 123.4104,
        "phaseDeg": -84.234
      },
      {
        "freqHz": 5.0526,
        "zRealOhm": 15.457,
        "zImagOhm": -121.547,
        "negZImagOhm": 121.547,
        "zMagOhm": 122.5259,
        "phaseDeg": -82.753
      },
      {
        "freqHz": 5.6724,
        "zRealOhm": 12.929,
        "zImagOhm": -113.205,
        "negZImagOhm": 113.205,
        "zMagOhm": 113.9409,
        "phaseDeg": -83.485
      },
      {
        "freqHz": 6.0103,
        "zRealOhm": 11.108,
        "zImagOhm": -112.354,
        "negZImagOhm": 112.354,
        "zMagOhm": 112.9018,
        "phaseDeg": -84.354
      },
      {
        "freqHz": 6.7475,
        "zRealOhm": 10.854,
        "zImagOhm": -106.993,
        "negZImagOhm": 106.993,
        "zMagOhm": 107.5421,
        "phaseDeg": -84.207
      },
      {
        "freqHz": 7.1494,
        "zRealOhm": 8.264,
        "zImagOhm": -105.323,
        "negZImagOhm": 105.323,
        "zMagOhm": 105.6467,
        "phaseDeg": -85.514
      },
      {
        "freqHz": 8.0264,
        "zRealOhm": 7.233,
        "zImagOhm": -97.127,
        "negZImagOhm": 97.127,
        "zMagOhm": 97.3959,
        "phaseDeg": -85.741
      },
      {
        "freqHz": 8.5045,
        "zRealOhm": 9.218,
        "zImagOhm": -94.811,
        "negZImagOhm": 94.811,
        "zMagOhm": 95.2581,
        "phaseDeg": -84.447
      },
      {
        "freqHz": 9.5477,
        "zRealOhm": 8.585,
        "zImagOhm": -90.533,
        "negZImagOhm": 90.533,
        "zMagOhm": 90.9391,
        "phaseDeg": -84.583
      },
      {
        "freqHz": 10.1164,
        "zRealOhm": 6.865,
        "zImagOhm": -89.009,
        "negZImagOhm": 89.009,
        "zMagOhm": 89.2733,
        "phaseDeg": -85.59
      },
      {
        "freqHz": 11.3573,
        "zRealOhm": 6.158,
        "zImagOhm": -83.875,
        "negZImagOhm": 83.875,
        "zMagOhm": 84.1008,
        "phaseDeg": -85.801
      },
      {
        "freqHz": 12.0338,
        "zRealOhm": 4.984,
        "zImagOhm": -81.648,
        "negZImagOhm": 81.648,
        "zMagOhm": 81.8,
        "phaseDeg": -86.507
      },
      {
        "freqHz": 13.5099,
        "zRealOhm": 4.701,
        "zImagOhm": -79.643,
        "negZImagOhm": 79.643,
        "zMagOhm": 79.7816,
        "phaseDeg": -86.622
      },
      {
        "freqHz": 14.3146,
        "zRealOhm": 6.376,
        "zImagOhm": -77.431,
        "negZImagOhm": 77.431,
        "zMagOhm": 77.6931,
        "phaseDeg": -85.292
      },
      {
        "freqHz": 16.0705,
        "zRealOhm": 4.416,
        "zImagOhm": -73.152,
        "negZImagOhm": 73.152,
        "zMagOhm": 73.2852,
        "phaseDeg": -86.546
      },
      {
        "freqHz": 17.0277,
        "zRealOhm": 4.957,
        "zImagOhm": -71.992,
        "negZImagOhm": 71.992,
        "zMagOhm": 72.1625,
        "phaseDeg": -86.061
      },
      {
        "freqHz": 18.0419,
        "zRealOhm": 4.846,
        "zImagOhm": -70.328,
        "negZImagOhm": 70.328,
        "zMagOhm": 70.4948,
        "phaseDeg": -86.058
      },
      {
        "freqHz": 20.255,
        "zRealOhm": 4.53,
        "zImagOhm": -66.586,
        "negZImagOhm": 66.586,
        "zMagOhm": 66.7399,
        "phaseDeg": -86.108
      },
      {
        "freqHz": 21.4614,
        "zRealOhm": 4.566,
        "zImagOhm": -64.936,
        "negZImagOhm": 64.936,
        "zMagOhm": 65.0963,
        "phaseDeg": -85.978
      },
      {
        "freqHz": 24.094,
        "zRealOhm": 5.329,
        "zImagOhm": -61.033,
        "negZImagOhm": 61.033,
        "zMagOhm": 61.2652,
        "phaseDeg": -85.01
      },
      {
        "freqHz": 25.5291,
        "zRealOhm": 4.672,
        "zImagOhm": -58.641,
        "negZImagOhm": 58.641,
        "zMagOhm": 58.8268,
        "phaseDeg": -85.445
      },
      {
        "freqHz": 28.6607,
        "zRealOhm": 3.449,
        "zImagOhm": -58.044,
        "negZImagOhm": 58.044,
        "zMagOhm": 58.1464,
        "phaseDeg": -86.6
      },
      {
        "freqHz": 30.3677,
        "zRealOhm": 4.147,
        "zImagOhm": -55.376,
        "negZImagOhm": 55.376,
        "zMagOhm": 55.5311,
        "phaseDeg": -85.717
      },
      {
        "freqHz": 34.0929,
        "zRealOhm": 4.087,
        "zImagOhm": -53.242,
        "negZImagOhm": 53.242,
        "zMagOhm": 53.3986,
        "phaseDeg": -85.61
      },
      {
        "freqHz": 36.1234,
        "zRealOhm": 4.032,
        "zImagOhm": -50.816,
        "negZImagOhm": 50.816,
        "zMagOhm": 50.9757,
        "phaseDeg": -85.463
      },
      {
        "freqHz": 40.5546,
        "zRealOhm": 4.038,
        "zImagOhm": -48.958,
        "negZImagOhm": 48.958,
        "zMagOhm": 49.1242,
        "phaseDeg": -85.285
      },
      {
        "freqHz": 42.97,
        "zRealOhm": 3.8,
        "zImagOhm": -47.805,
        "negZImagOhm": 47.805,
        "zMagOhm": 47.9558,
        "phaseDeg": -85.455
      },
      {
        "freqHz": 48.2411,
        "zRealOhm": 4.202,
        "zImagOhm": -46.046,
        "negZImagOhm": 46.046,
        "zMagOhm": 46.2373,
        "phaseDeg": -84.786
      },
      {
        "freqHz": 51.1143,
        "zRealOhm": 3.47,
        "zImagOhm": -44.558,
        "negZImagOhm": 44.558,
        "zMagOhm": 44.6929,
        "phaseDeg": -85.548
      },
      {
        "freqHz": 57.3844,
        "zRealOhm": 3.57,
        "zImagOhm": -42.566,
        "negZImagOhm": 42.566,
        "zMagOhm": 42.7154,
        "phaseDeg": -85.206
      },
      {
        "freqHz": 60.8022,
        "zRealOhm": 3.633,
        "zImagOhm": -41.294,
        "negZImagOhm": 41.294,
        "zMagOhm": 41.4535,
        "phaseDeg": -84.972
      },
      {
        "freqHz": 68.2607,
        "zRealOhm": 3.689,
        "zImagOhm": -39.761,
        "negZImagOhm": 39.761,
        "zMagOhm": 39.9318,
        "phaseDeg": -84.699
      },
      {
        "freqHz": 72.3263,
        "zRealOhm": 3.902,
        "zImagOhm": -38.431,
        "negZImagOhm": 38.431,
        "zMagOhm": 38.6286,
        "phaseDeg": -84.203
      },
      {
        "freqHz": 81.1984,
        "zRealOhm": 3.987,
        "zImagOhm": -36.091,
        "negZImagOhm": 36.091,
        "zMagOhm": 36.3106,
        "phaseDeg": -83.695
      },
      {
        "freqHz": 86.0346,
        "zRealOhm": 3.979,
        "zImagOhm": -35.965,
        "negZImagOhm": 35.965,
        "zMagOhm": 36.1844,
        "phaseDeg": -83.686
      },
      {
        "freqHz": 96.5883,
        "zRealOhm": 3.887,
        "zImagOhm": -34.356,
        "negZImagOhm": 34.356,
        "zMagOhm": 34.5752,
        "phaseDeg": -83.546
      },
      {
        "freqHz": 102.3,
        "zRealOhm": 4.031,
        "zImagOhm": -33.099,
        "negZImagOhm": 33.099,
        "zMagOhm": 33.3436,
        "phaseDeg": -83.056
      },
      {
        "freqHz": 114.9,
        "zRealOhm": 4.004,
        "zImagOhm": -32.073,
        "negZImagOhm": 32.073,
        "zMagOhm": 32.322,
        "phaseDeg": -82.884
      },
      {
        "freqHz": 121.7,
        "zRealOhm": 3.921,
        "zImagOhm": -30.87,
        "negZImagOhm": 30.87,
        "zMagOhm": 31.118,
        "phaseDeg": -82.761
      },
      {
        "freqHz": 136.7,
        "zRealOhm": 4.116,
        "zImagOhm": -29.565,
        "negZImagOhm": 29.565,
        "zMagOhm": 29.8501,
        "phaseDeg": -82.074
      },
      {
        "freqHz": 144.8,
        "zRealOhm": 4.333,
        "zImagOhm": -28.984,
        "negZImagOhm": 28.984,
        "zMagOhm": 29.3061,
        "phaseDeg": -81.497
      },
      {
        "freqHz": 162.6,
        "zRealOhm": 4.157,
        "zImagOhm": -27.487,
        "negZImagOhm": 27.487,
        "zMagOhm": 27.7996,
        "phaseDeg": -81.401
      },
      {
        "freqHz": 172.3,
        "zRealOhm": 4.015,
        "zImagOhm": -26.727,
        "negZImagOhm": 26.727,
        "zMagOhm": 27.0269,
        "phaseDeg": -81.457
      },
      {
        "freqHz": 193.4,
        "zRealOhm": 4.079,
        "zImagOhm": -25.797,
        "negZImagOhm": 25.797,
        "zMagOhm": 26.1175,
        "phaseDeg": -81.014
      },
      {
        "freqHz": 204.9,
        "zRealOhm": 4.229,
        "zImagOhm": -25.062,
        "negZImagOhm": 25.062,
        "zMagOhm": 25.4163,
        "phaseDeg": -80.422
      },
      {
        "freqHz": 230.0,
        "zRealOhm": 4.082,
        "zImagOhm": -23.943,
        "negZImagOhm": 23.943,
        "zMagOhm": 24.2885,
        "phaseDeg": -80.325
      },
      {
        "freqHz": 243.7,
        "zRealOhm": 4.147,
        "zImagOhm": -23.398,
        "negZImagOhm": 23.398,
        "zMagOhm": 23.7627,
        "phaseDeg": -79.95
      },
      {
        "freqHz": 273.6,
        "zRealOhm": 4.212,
        "zImagOhm": -22.222,
        "negZImagOhm": 22.222,
        "zMagOhm": 22.6177,
        "phaseDeg": -79.269
      },
      {
        "freqHz": 289.9,
        "zRealOhm": 4.221,
        "zImagOhm": -21.577,
        "negZImagOhm": 21.577,
        "zMagOhm": 21.986,
        "phaseDeg": -78.932
      },
      {
        "freqHz": 307.2,
        "zRealOhm": 4.223,
        "zImagOhm": -21.169,
        "negZImagOhm": 21.169,
        "zMagOhm": 21.5861,
        "phaseDeg": -78.719
      },
      {
        "freqHz": 344.9,
        "zRealOhm": 4.314,
        "zImagOhm": -20.154,
        "negZImagOhm": 20.154,
        "zMagOhm": 20.6105,
        "phaseDeg": -77.918
      },
      {
        "freqHz": 365.4,
        "zRealOhm": 4.031,
        "zImagOhm": -19.839,
        "negZImagOhm": 19.839,
        "zMagOhm": 20.2444,
        "phaseDeg": -78.515
      },
      {
        "freqHz": 410.3,
        "zRealOhm": 4.351,
        "zImagOhm": -18.938,
        "negZImagOhm": 18.938,
        "zMagOhm": 19.4314,
        "phaseDeg": -77.061
      },
      {
        "freqHz": 434.7,
        "zRealOhm": 4.269,
        "zImagOhm": -18.494,
        "negZImagOhm": 18.494,
        "zMagOhm": 18.9803,
        "phaseDeg": -77.002
      },
      {
        "freqHz": 488.0,
        "zRealOhm": 4.326,
        "zImagOhm": -17.635,
        "negZImagOhm": 17.635,
        "zMagOhm": 18.1578,
        "phaseDeg": -76.218
      },
      {
        "freqHz": 517.1,
        "zRealOhm": 4.264,
        "zImagOhm": -17.151,
        "negZImagOhm": 17.151,
        "zMagOhm": 17.6731,
        "phaseDeg": -76.039
      },
      {
        "freqHz": 580.5,
        "zRealOhm": 4.374,
        "zImagOhm": -16.34,
        "negZImagOhm": 16.34,
        "zMagOhm": 16.9153,
        "phaseDeg": -75.013
      },
      {
        "freqHz": 615.1,
        "zRealOhm": 4.248,
        "zImagOhm": -16.024,
        "negZImagOhm": 16.024,
        "zMagOhm": 16.5775,
        "phaseDeg": -75.152
      },
      {
        "freqHz": 690.6,
        "zRealOhm": 4.4,
        "zImagOhm": -15.169,
        "negZImagOhm": 15.169,
        "zMagOhm": 15.7943,
        "phaseDeg": -73.825
      },
      {
        "freqHz": 731.7,
        "zRealOhm": 4.3,
        "zImagOhm": -14.856,
        "negZImagOhm": 14.856,
        "zMagOhm": 15.4658,
        "phaseDeg": -73.858
      },
      {
        "freqHz": 821.4,
        "zRealOhm": 4.42,
        "zImagOhm": -14.114,
        "negZImagOhm": 14.114,
        "zMagOhm": 14.7899,
        "phaseDeg": -72.612
      },
      {
        "freqHz": 870.4,
        "zRealOhm": 4.374,
        "zImagOhm": -13.88,
        "negZImagOhm": 13.88,
        "zMagOhm": 14.5529,
        "phaseDeg": -72.508
      },
      {
        "freqHz": 977.1,
        "zRealOhm": 4.34,
        "zImagOhm": -13.319,
        "negZImagOhm": 13.319,
        "zMagOhm": 14.0083,
        "phaseDeg": -71.951
      },
      {
        "freqHz": 1035.3,
        "zRealOhm": 4.404,
        "zImagOhm": -13.007,
        "negZImagOhm": 13.007,
        "zMagOhm": 13.7323,
        "phaseDeg": -71.292
      },
      {
        "freqHz": 1162.3,
        "zRealOhm": 4.389,
        "zImagOhm": -12.365,
        "negZImagOhm": 12.365,
        "zMagOhm": 13.1208,
        "phaseDeg": -70.457
      },
      {
        "freqHz": 1231.6,
        "zRealOhm": 4.406,
        "zImagOhm": -12.001,
        "negZImagOhm": 12.001,
        "zMagOhm": 12.7842,
        "phaseDeg": -69.842
      },
      {
        "freqHz": 1382.6,
        "zRealOhm": 4.268,
        "zImagOhm": -11.644,
        "negZImagOhm": 11.644,
        "zMagOhm": 12.4016,
        "phaseDeg": -69.871
      },
      {
        "freqHz": 1465.0,
        "zRealOhm": 4.413,
        "zImagOhm": -11.175,
        "negZImagOhm": 11.175,
        "zMagOhm": 12.0148,
        "phaseDeg": -68.449
      },
      {
        "freqHz": 1644.7,
        "zRealOhm": 4.405,
        "zImagOhm": -10.788,
        "negZImagOhm": 10.788,
        "zMagOhm": 11.6527,
        "phaseDeg": -67.79
      },
      {
        "freqHz": 1742.6,
        "zRealOhm": 4.442,
        "zImagOhm": -10.512,
        "negZImagOhm": 10.512,
        "zMagOhm": 11.412,
        "phaseDeg": -67.093
      },
      {
        "freqHz": 1956.4,
        "zRealOhm": 4.442,
        "zImagOhm": -10.044,
        "negZImagOhm": 10.044,
        "zMagOhm": 10.9824,
        "phaseDeg": -66.141
      },
      {
        "freqHz": 2072.9,
        "zRealOhm": 4.519,
        "zImagOhm": -9.73,
        "negZImagOhm": 9.73,
        "zMagOhm": 10.7282,
        "phaseDeg": -65.087
      },
      {
        "freqHz": 2327.2,
        "zRealOhm": 4.429,
        "zImagOhm": -9.278,
        "negZImagOhm": 9.278,
        "zMagOhm": 10.2809,
        "phaseDeg": -64.481
      },
      {
        "freqHz": 2465.8,
        "zRealOhm": 4.461,
        "zImagOhm": -9.067,
        "negZImagOhm": 9.067,
        "zMagOhm": 10.105,
        "phaseDeg": -63.803
      },
      {
        "freqHz": 2768.3,
        "zRealOhm": 4.535,
        "zImagOhm": -8.638,
        "negZImagOhm": 8.638,
        "zMagOhm": 9.7561,
        "phaseDeg": -62.299
      },
      {
        "freqHz": 2933.2,
        "zRealOhm": 4.501,
        "zImagOhm": -8.438,
        "negZImagOhm": 8.438,
        "zMagOhm": 9.5634,
        "phaseDeg": -61.921
      },
      {
        "freqHz": 3293.0,
        "zRealOhm": 4.457,
        "zImagOhm": -8.016,
        "negZImagOhm": 8.016,
        "zMagOhm": 9.1718,
        "phaseDeg": -60.924
      },
      {
        "freqHz": 3489.1,
        "zRealOhm": 4.516,
        "zImagOhm": -7.932,
        "negZImagOhm": 7.932,
        "zMagOhm": 9.1275,
        "phaseDeg": -60.344
      },
      {
        "freqHz": 3917.1,
        "zRealOhm": 4.598,
        "zImagOhm": -7.496,
        "negZImagOhm": 7.496,
        "zMagOhm": 8.7938,
        "phaseDeg": -58.477
      },
      {
        "freqHz": 4150.4,
        "zRealOhm": 4.555,
        "zImagOhm": -7.303,
        "negZImagOhm": 7.303,
        "zMagOhm": 8.6071,
        "phaseDeg": -58.048
      },
      {
        "freqHz": 4659.5,
        "zRealOhm": 4.401,
        "zImagOhm": -7.059,
        "negZImagOhm": 7.059,
        "zMagOhm": 8.3186,
        "phaseDeg": -58.062
      },
      {
        "freqHz": 4937.0,
        "zRealOhm": 4.493,
        "zImagOhm": -6.86,
        "negZImagOhm": 6.86,
        "zMagOhm": 8.2004,
        "phaseDeg": -56.775
      },
      {
        "freqHz": 5542.7,
        "zRealOhm": 4.518,
        "zImagOhm": -6.466,
        "negZImagOhm": 6.466,
        "zMagOhm": 7.8881,
        "phaseDeg": -55.057
      },
      {
        "freqHz": 5872.8,
        "zRealOhm": 4.588,
        "zImagOhm": -6.299,
        "negZImagOhm": 6.299,
        "zMagOhm": 7.7928,
        "phaseDeg": -53.932
      },
      {
        "freqHz": 6222.6,
        "zRealOhm": 4.551,
        "zImagOhm": -6.186,
        "negZImagOhm": 6.186,
        "zMagOhm": 7.6797,
        "phaseDeg": -53.656
      },
      {
        "freqHz": 6985.9,
        "zRealOhm": 4.536,
        "zImagOhm": -5.894,
        "negZImagOhm": 5.894,
        "zMagOhm": 7.4374,
        "phaseDeg": -52.421
      },
      {
        "freqHz": 7402.0,
        "zRealOhm": 4.536,
        "zImagOhm": -5.747,
        "negZImagOhm": 5.747,
        "zMagOhm": 7.3214,
        "phaseDeg": -51.716
      },
      {
        "freqHz": 8309.9,
        "zRealOhm": 4.512,
        "zImagOhm": -5.502,
        "negZImagOhm": 5.502,
        "zMagOhm": 7.1155,
        "phaseDeg": -50.644
      },
      {
        "freqHz": 8804.9,
        "zRealOhm": 4.569,
        "zImagOhm": -5.359,
        "negZImagOhm": 5.359,
        "zMagOhm": 7.0423,
        "phaseDeg": -49.55
      },
      {
        "freqHz": 9885.0,
        "zRealOhm": 4.558,
        "zImagOhm": -5.139,
        "negZImagOhm": 5.139,
        "zMagOhm": 6.8691,
        "phaseDeg": -48.428
      },
      {
        "freqHz": 10473.7,
        "zRealOhm": 4.596,
        "zImagOhm": -4.93,
        "negZImagOhm": 4.93,
        "zMagOhm": 6.74,
        "phaseDeg": -47.012
      },
      {
        "freqHz": 11758.5,
        "zRealOhm": 4.585,
        "zImagOhm": -4.808,
        "negZImagOhm": 4.808,
        "zMagOhm": 6.6437,
        "phaseDeg": -46.365
      },
      {
        "freqHz": 12458.8,
        "zRealOhm": 4.626,
        "zImagOhm": -4.594,
        "negZImagOhm": 4.594,
        "zMagOhm": 6.5196,
        "phaseDeg": -44.802
      },
      {
        "freqHz": 13987.1,
        "zRealOhm": 4.729,
        "zImagOhm": -4.425,
        "negZImagOhm": 4.425,
        "zMagOhm": 6.4764,
        "phaseDeg": -43.098
      },
      {
        "freqHz": 14820.2,
        "zRealOhm": 4.714,
        "zImagOhm": -4.352,
        "negZImagOhm": 4.352,
        "zMagOhm": 6.4157,
        "phaseDeg": -42.714
      },
      {
        "freqHz": 16638.2,
        "zRealOhm": 4.651,
        "zImagOhm": -4.095,
        "negZImagOhm": 4.095,
        "zMagOhm": 6.1968,
        "phaseDeg": -41.364
      },
      {
        "freqHz": 17629.1,
        "zRealOhm": 4.659,
        "zImagOhm": -3.934,
        "negZImagOhm": 3.934,
        "zMagOhm": 6.0978,
        "phaseDeg": -40.178
      },
      {
        "freqHz": 19791.7,
        "zRealOhm": 4.687,
        "zImagOhm": -3.691,
        "negZImagOhm": 3.691,
        "zMagOhm": 5.9659,
        "phaseDeg": -38.223
      },
      {
        "freqHz": 20970.5,
        "zRealOhm": 4.636,
        "zImagOhm": -3.684,
        "negZImagOhm": 3.684,
        "zMagOhm": 5.9215,
        "phaseDeg": -38.468
      },
      {
        "freqHz": 23542.9,
        "zRealOhm": 4.577,
        "zImagOhm": -3.471,
        "negZImagOhm": 3.471,
        "zMagOhm": 5.7443,
        "phaseDeg": -37.179
      },
      {
        "freqHz": 24945.1,
        "zRealOhm": 4.52,
        "zImagOhm": -3.375,
        "negZImagOhm": 3.375,
        "zMagOhm": 5.641,
        "phaseDeg": -36.749
      },
      {
        "freqHz": 28005.0,
        "zRealOhm": 4.483,
        "zImagOhm": -3.147,
        "negZImagOhm": 3.147,
        "zMagOhm": 5.4773,
        "phaseDeg": -35.064
      },
      {
        "freqHz": 29673.0,
        "zRealOhm": 4.551,
        "zImagOhm": -3.064,
        "negZImagOhm": 3.064,
        "zMagOhm": 5.4863,
        "phaseDeg": -33.945
      },
      {
        "freqHz": 33312.9,
        "zRealOhm": 4.44,
        "zImagOhm": -2.949,
        "negZImagOhm": 2.949,
        "zMagOhm": 5.3301,
        "phaseDeg": -33.591
      },
      {
        "freqHz": 35297.1,
        "zRealOhm": 4.526,
        "zImagOhm": -2.837,
        "negZImagOhm": 2.837,
        "zMagOhm": 5.3417,
        "phaseDeg": -32.08
      },
      {
        "freqHz": 39626.9,
        "zRealOhm": 4.575,
        "zImagOhm": -2.677,
        "negZImagOhm": 2.677,
        "zMagOhm": 5.3007,
        "phaseDeg": -30.328
      },
      {
        "freqHz": 41987.1,
        "zRealOhm": 4.518,
        "zImagOhm": -2.668,
        "negZImagOhm": 2.668,
        "zMagOhm": 5.247,
        "phaseDeg": -30.562
      },
      {
        "freqHz": 47137.5,
        "zRealOhm": 4.576,
        "zImagOhm": -2.515,
        "negZImagOhm": 2.515,
        "zMagOhm": 5.2216,
        "phaseDeg": -28.8
      },
      {
        "freqHz": 49945.1,
        "zRealOhm": 4.603,
        "zImagOhm": -2.397,
        "negZImagOhm": 2.397,
        "zMagOhm": 5.1897,
        "phaseDeg": -27.507
      },
      {
        "freqHz": 56071.7,
        "zRealOhm": 4.534,
        "zImagOhm": -2.325,
        "negZImagOhm": 2.325,
        "zMagOhm": 5.0954,
        "phaseDeg": -27.152
      },
      {
        "freqHz": 59411.3,
        "zRealOhm": 4.581,
        "zImagOhm": -2.14,
        "negZImagOhm": 2.14,
        "zMagOhm": 5.0562,
        "phaseDeg": -25.038
      },
      {
        "freqHz": 66699.2,
        "zRealOhm": 4.625,
        "zImagOhm": -2.08,
        "negZImagOhm": 2.08,
        "zMagOhm": 5.0712,
        "phaseDeg": -24.212
      },
      {
        "freqHz": 70671.8,
        "zRealOhm": 4.729,
        "zImagOhm": -2.023,
        "negZImagOhm": 2.023,
        "zMagOhm": 5.1435,
        "phaseDeg": -23.156
      },
      {
        "freqHz": 79341.0,
        "zRealOhm": 4.814,
        "zImagOhm": -1.895,
        "negZImagOhm": 1.895,
        "zMagOhm": 5.1736,
        "phaseDeg": -21.491
      },
      {
        "freqHz": 84066.5,
        "zRealOhm": 4.918,
        "zImagOhm": -1.839,
        "negZImagOhm": 1.839,
        "zMagOhm": 5.2506,
        "phaseDeg": -20.507
      },
      {
        "freqHz": 94378.8,
        "zRealOhm": 4.864,
        "zImagOhm": -1.719,
        "negZImagOhm": 1.719,
        "zMagOhm": 5.1588,
        "phaseDeg": -19.462
      },
      {
        "freqHz": 100000.0,
        "zRealOhm": 4.998,
        "zImagOhm": -1.62,
        "negZImagOhm": 1.62,
        "zMagOhm": 5.254,
        "phaseDeg": -17.955
      }
    ]
  },
  {
    "id": "sscp",
    "label": "SSCP (Shim, Cold-Pressed)",
    "collector": "SS Shim",
    "method": "Cold-Pressed",
    "acAmplitudeMv": 10,
    "pressureMpa": null,
    "color": "#f97316",
    "stats": {
      "rawRows": 200,
      "uniqueFrequencies": 200,
      "sampledPoints": 135,
      "freqMinHz": 1.0,
      "freqMaxHz": 100000.0,
      "rsAt100kHzOhm": 10.704,
      "minRsAbove100HzOhm": 9.761,
      "minPhaseDeg": -80.39,
      "capacitanceAt1Hz_mF": 13.225,
      "sourceFile": "Personal Research/Technical Writing/Organized_Experimental_Data/01_Figure5_Figure6_Pressing_Screening_Corrected/SSCP_10mV_1Hz-100kHz_200steps_Corrected.csv"
    },
    "points": [
      {
        "freqHz": 1.0,
        "zRealOhm": 2.038,
        "zImagOhm": -12.034,
        "negZImagOhm": 12.034,
        "zMagOhm": 12.2054,
        "phaseDeg": -80.39
      },
      {
        "freqHz": 1.0596,
        "zRealOhm": 2.487,
        "zImagOhm": -11.322,
        "negZImagOhm": 11.322,
        "zMagOhm": 11.5919,
        "phaseDeg": -77.611
      },
      {
        "freqHz": 1.1895,
        "zRealOhm": 3.271,
        "zImagOhm": -10.083,
        "negZImagOhm": 10.083,
        "zMagOhm": 10.6003,
        "phaseDeg": -72.025
      },
      {
        "freqHz": 1.2604,
        "zRealOhm": 3.61,
        "zImagOhm": -9.562,
        "negZImagOhm": 9.562,
        "zMagOhm": 10.2208,
        "phaseDeg": -69.318
      },
      {
        "freqHz": 1.415,
        "zRealOhm": 4.243,
        "zImagOhm": -8.64,
        "negZImagOhm": 8.64,
        "zMagOhm": 9.6256,
        "phaseDeg": -63.846
      },
      {
        "freqHz": 1.4993,
        "zRealOhm": 4.53,
        "zImagOhm": -8.225,
        "negZImagOhm": 8.225,
        "zMagOhm": 9.39,
        "phaseDeg": -61.157
      },
      {
        "freqHz": 1.6832,
        "zRealOhm": 5.032,
        "zImagOhm": -7.509,
        "negZImagOhm": 7.509,
        "zMagOhm": 9.0391,
        "phaseDeg": -56.169
      },
      {
        "freqHz": 1.7834,
        "zRealOhm": 5.26,
        "zImagOhm": -7.172,
        "negZImagOhm": 7.172,
        "zMagOhm": 8.8941,
        "phaseDeg": -53.746
      },
      {
        "freqHz": 2.0022,
        "zRealOhm": 5.688,
        "zImagOhm": -6.551,
        "negZImagOhm": 6.551,
        "zMagOhm": 8.6758,
        "phaseDeg": -49.034
      },
      {
        "freqHz": 2.1215,
        "zRealOhm": 5.854,
        "zImagOhm": -6.293,
        "negZImagOhm": 6.293,
        "zMagOhm": 8.5948,
        "phaseDeg": -47.07
      },
      {
        "freqHz": 2.3817,
        "zRealOhm": 6.19,
        "zImagOhm": -5.805,
        "negZImagOhm": 5.805,
        "zMagOhm": 8.4861,
        "phaseDeg": -43.161
      },
      {
        "freqHz": 2.5235,
        "zRealOhm": 6.357,
        "zImagOhm": -5.578,
        "negZImagOhm": 5.578,
        "zMagOhm": 8.4573,
        "phaseDeg": -41.266
      },
      {
        "freqHz": 2.8331,
        "zRealOhm": 6.646,
        "zImagOhm": -5.129,
        "negZImagOhm": 5.129,
        "zMagOhm": 8.395,
        "phaseDeg": -37.659
      },
      {
        "freqHz": 3.0018,
        "zRealOhm": 6.802,
        "zImagOhm": -4.929,
        "negZImagOhm": 4.929,
        "zMagOhm": 8.4001,
        "phaseDeg": -35.931
      },
      {
        "freqHz": 3.3701,
        "zRealOhm": 7.073,
        "zImagOhm": -4.576,
        "negZImagOhm": 4.576,
        "zMagOhm": 8.4242,
        "phaseDeg": -32.903
      },
      {
        "freqHz": 3.5708,
        "zRealOhm": 7.181,
        "zImagOhm": -4.418,
        "negZImagOhm": 4.418,
        "zMagOhm": 8.4312,
        "phaseDeg": -31.605
      },
      {
        "freqHz": 4.0088,
        "zRealOhm": 7.402,
        "zImagOhm": -4.104,
        "negZImagOhm": 4.104,
        "zMagOhm": 8.4636,
        "phaseDeg": -29.008
      },
      {
        "freqHz": 4.2476,
        "zRealOhm": 7.48,
        "zImagOhm": -3.962,
        "negZImagOhm": 3.962,
        "zMagOhm": 8.4645,
        "phaseDeg": -27.909
      },
      {
        "freqHz": 4.7686,
        "zRealOhm": 7.707,
        "zImagOhm": -3.697,
        "negZImagOhm": 3.697,
        "zMagOhm": 8.5478,
        "phaseDeg": -25.624
      },
      {
        "freqHz": 5.0526,
        "zRealOhm": 7.811,
        "zImagOhm": -3.565,
        "negZImagOhm": 3.565,
        "zMagOhm": 8.5861,
        "phaseDeg": -24.531
      },
      {
        "freqHz": 5.6724,
        "zRealOhm": 7.932,
        "zImagOhm": -3.308,
        "negZImagOhm": 3.308,
        "zMagOhm": 8.5942,
        "phaseDeg": -22.637
      },
      {
        "freqHz": 6.0103,
        "zRealOhm": 8.021,
        "zImagOhm": -3.252,
        "negZImagOhm": 3.252,
        "zMagOhm": 8.6552,
        "phaseDeg": -22.066
      },
      {
        "freqHz": 6.7475,
        "zRealOhm": 8.179,
        "zImagOhm": -3.007,
        "negZImagOhm": 3.007,
        "zMagOhm": 8.7142,
        "phaseDeg": -20.187
      },
      {
        "freqHz": 7.1494,
        "zRealOhm": 8.242,
        "zImagOhm": -2.937,
        "negZImagOhm": 2.937,
        "zMagOhm": 8.7497,
        "phaseDeg": -19.611
      },
      {
        "freqHz": 8.0264,
        "zRealOhm": 8.407,
        "zImagOhm": -2.74,
        "negZImagOhm": 2.74,
        "zMagOhm": 8.8422,
        "phaseDeg": -18.05
      },
      {
        "freqHz": 8.5045,
        "zRealOhm": 8.466,
        "zImagOhm": -2.663,
        "negZImagOhm": 2.663,
        "zMagOhm": 8.8749,
        "phaseDeg": -17.459
      },
      {
        "freqHz": 9.5477,
        "zRealOhm": 8.564,
        "zImagOhm": -2.494,
        "negZImagOhm": 2.494,
        "zMagOhm": 8.9198,
        "phaseDeg": -16.239
      },
      {
        "freqHz": 10.1164,
        "zRealOhm": 8.628,
        "zImagOhm": -2.366,
        "negZImagOhm": 2.366,
        "zMagOhm": 8.9465,
        "phaseDeg": -15.336
      },
      {
        "freqHz": 11.3573,
        "zRealOhm": 8.712,
        "zImagOhm": -2.242,
        "negZImagOhm": 2.242,
        "zMagOhm": 8.9959,
        "phaseDeg": -14.433
      },
      {
        "freqHz": 12.0338,
        "zRealOhm": 8.734,
        "zImagOhm": -2.237,
        "negZImagOhm": 2.237,
        "zMagOhm": 9.0159,
        "phaseDeg": -14.363
      },
      {
        "freqHz": 13.5099,
        "zRealOhm": 8.863,
        "zImagOhm": -2.074,
        "negZImagOhm": 2.074,
        "zMagOhm": 9.1024,
        "phaseDeg": -13.169
      },
      {
        "freqHz": 14.3146,
        "zRealOhm": 8.866,
        "zImagOhm": -2.001,
        "negZImagOhm": 2.001,
        "zMagOhm": 9.089,
        "phaseDeg": -12.718
      },
      {
        "freqHz": 16.0705,
        "zRealOhm": 8.976,
        "zImagOhm": -1.88,
        "negZImagOhm": 1.88,
        "zMagOhm": 9.1708,
        "phaseDeg": -11.831
      },
      {
        "freqHz": 17.0277,
        "zRealOhm": 9.042,
        "zImagOhm": -1.783,
        "negZImagOhm": 1.783,
        "zMagOhm": 9.2161,
        "phaseDeg": -11.158
      },
      {
        "freqHz": 18.0419,
        "zRealOhm": 9.075,
        "zImagOhm": -1.714,
        "negZImagOhm": 1.714,
        "zMagOhm": 9.2354,
        "phaseDeg": -10.694
      },
      {
        "freqHz": 20.255,
        "zRealOhm": 9.174,
        "zImagOhm": -1.61,
        "negZImagOhm": 1.61,
        "zMagOhm": 9.3142,
        "phaseDeg": -9.952
      },
      {
        "freqHz": 21.4614,
        "zRealOhm": 9.098,
        "zImagOhm": -1.598,
        "negZImagOhm": 1.598,
        "zMagOhm": 9.2373,
        "phaseDeg": -9.962
      },
      {
        "freqHz": 24.094,
        "zRealOhm": 9.219,
        "zImagOhm": -1.465,
        "negZImagOhm": 1.465,
        "zMagOhm": 9.3347,
        "phaseDeg": -9.026
      },
      {
        "freqHz": 25.5291,
        "zRealOhm": 9.293,
        "zImagOhm": -1.446,
        "negZImagOhm": 1.446,
        "zMagOhm": 9.4048,
        "phaseDeg": -8.846
      },
      {
        "freqHz": 28.6607,
        "zRealOhm": 9.284,
        "zImagOhm": -1.343,
        "negZImagOhm": 1.343,
        "zMagOhm": 9.3806,
        "phaseDeg": -8.234
      },
      {
        "freqHz": 30.3677,
        "zRealOhm": 9.393,
        "zImagOhm": -1.324,
        "negZImagOhm": 1.324,
        "zMagOhm": 9.4859,
        "phaseDeg": -8.026
      },
      {
        "freqHz": 34.0929,
        "zRealOhm": 9.372,
        "zImagOhm": -1.192,
        "negZImagOhm": 1.192,
        "zMagOhm": 9.4475,
        "phaseDeg": -7.247
      },
      {
        "freqHz": 36.1234,
        "zRealOhm": 9.461,
        "zImagOhm": -1.19,
        "negZImagOhm": 1.19,
        "zMagOhm": 9.5355,
        "phaseDeg": -7.172
      },
      {
        "freqHz": 40.5546,
        "zRealOhm": 9.481,
        "zImagOhm": -1.097,
        "negZImagOhm": 1.097,
        "zMagOhm": 9.5443,
        "phaseDeg": -6.598
      },
      {
        "freqHz": 42.97,
        "zRealOhm": 9.517,
        "zImagOhm": -1.059,
        "negZImagOhm": 1.059,
        "zMagOhm": 9.5757,
        "phaseDeg": -6.348
      },
      {
        "freqHz": 48.2411,
        "zRealOhm": 9.517,
        "zImagOhm": -0.993,
        "negZImagOhm": 0.993,
        "zMagOhm": 9.5687,
        "phaseDeg": -5.957
      },
      {
        "freqHz": 51.1143,
        "zRealOhm": 9.569,
        "zImagOhm": -0.95,
        "negZImagOhm": 0.95,
        "zMagOhm": 9.616,
        "phaseDeg": -5.672
      },
      {
        "freqHz": 57.3844,
        "zRealOhm": 9.584,
        "zImagOhm": -0.855,
        "negZImagOhm": 0.855,
        "zMagOhm": 9.6221,
        "phaseDeg": -5.096
      },
      {
        "freqHz": 60.8022,
        "zRealOhm": 9.593,
        "zImagOhm": -0.877,
        "negZImagOhm": 0.877,
        "zMagOhm": 9.633,
        "phaseDeg": -5.225
      },
      {
        "freqHz": 68.2607,
        "zRealOhm": 9.638,
        "zImagOhm": -0.817,
        "negZImagOhm": 0.817,
        "zMagOhm": 9.6726,
        "phaseDeg": -4.848
      },
      {
        "freqHz": 72.3263,
        "zRealOhm": 9.656,
        "zImagOhm": -0.737,
        "negZImagOhm": 0.737,
        "zMagOhm": 9.6841,
        "phaseDeg": -4.362
      },
      {
        "freqHz": 81.1984,
        "zRealOhm": 9.712,
        "zImagOhm": -0.695,
        "negZImagOhm": 0.695,
        "zMagOhm": 9.7368,
        "phaseDeg": -4.091
      },
      {
        "freqHz": 86.0346,
        "zRealOhm": 9.784,
        "zImagOhm": -0.656,
        "negZImagOhm": 0.656,
        "zMagOhm": 9.806,
        "phaseDeg": -3.836
      },
      {
        "freqHz": 96.5883,
        "zRealOhm": 9.786,
        "zImagOhm": -0.595,
        "negZImagOhm": 0.595,
        "zMagOhm": 9.8041,
        "phaseDeg": -3.478
      },
      {
        "freqHz": 102.3,
        "zRealOhm": 9.761,
        "zImagOhm": -0.586,
        "negZImagOhm": 0.586,
        "zMagOhm": 9.7786,
        "phaseDeg": -3.436
      },
      {
        "freqHz": 114.9,
        "zRealOhm": 9.793,
        "zImagOhm": -0.558,
        "negZImagOhm": 0.558,
        "zMagOhm": 9.8089,
        "phaseDeg": -3.26
      },
      {
        "freqHz": 121.7,
        "zRealOhm": 9.851,
        "zImagOhm": -0.453,
        "negZImagOhm": 0.453,
        "zMagOhm": 9.8614,
        "phaseDeg": -2.633
      },
      {
        "freqHz": 136.7,
        "zRealOhm": 9.906,
        "zImagOhm": -0.525,
        "negZImagOhm": 0.525,
        "zMagOhm": 9.9199,
        "phaseDeg": -3.034
      },
      {
        "freqHz": 144.8,
        "zRealOhm": 9.84,
        "zImagOhm": -0.504,
        "negZImagOhm": 0.504,
        "zMagOhm": 9.8529,
        "phaseDeg": -2.934
      },
      {
        "freqHz": 162.6,
        "zRealOhm": 9.902,
        "zImagOhm": -0.477,
        "negZImagOhm": 0.477,
        "zMagOhm": 9.9135,
        "phaseDeg": -2.756
      },
      {
        "freqHz": 172.3,
        "zRealOhm": 9.874,
        "zImagOhm": -0.401,
        "negZImagOhm": 0.401,
        "zMagOhm": 9.8821,
        "phaseDeg": -2.328
      },
      {
        "freqHz": 193.4,
        "zRealOhm": 9.87,
        "zImagOhm": -0.317,
        "negZImagOhm": 0.317,
        "zMagOhm": 9.8751,
        "phaseDeg": -1.839
      },
      {
        "freqHz": 204.9,
        "zRealOhm": 9.941,
        "zImagOhm": -0.326,
        "negZImagOhm": 0.326,
        "zMagOhm": 9.9463,
        "phaseDeg": -1.878
      },
      {
        "freqHz": 230.0,
        "zRealOhm": 9.941,
        "zImagOhm": -0.28,
        "negZImagOhm": 0.28,
        "zMagOhm": 9.9449,
        "phaseDeg": -1.612
      },
      {
        "freqHz": 243.7,
        "zRealOhm": 9.94,
        "zImagOhm": -0.355,
        "negZImagOhm": 0.355,
        "zMagOhm": 9.9463,
        "phaseDeg": -2.046
      },
      {
        "freqHz": 273.6,
        "zRealOhm": 9.922,
        "zImagOhm": -0.194,
        "negZImagOhm": 0.194,
        "zMagOhm": 9.9239,
        "phaseDeg": -1.119
      },
      {
        "freqHz": 289.9,
        "zRealOhm": 9.957,
        "zImagOhm": -0.258,
        "negZImagOhm": 0.258,
        "zMagOhm": 9.9603,
        "phaseDeg": -1.486
      },
      {
        "freqHz": 307.2,
        "zRealOhm": 9.994,
        "zImagOhm": -0.217,
        "negZImagOhm": 0.217,
        "zMagOhm": 9.9964,
        "phaseDeg": -1.245
      },
      {
        "freqHz": 344.9,
        "zRealOhm": 9.99,
        "zImagOhm": -0.171,
        "negZImagOhm": 0.171,
        "zMagOhm": 9.9915,
        "phaseDeg": -0.981
      },
      {
        "freqHz": 365.4,
        "zRealOhm": 10.002,
        "zImagOhm": -0.202,
        "negZImagOhm": 0.202,
        "zMagOhm": 10.004,
        "phaseDeg": -1.155
      },
      {
        "freqHz": 410.3,
        "zRealOhm": 10.058,
        "zImagOhm": -0.195,
        "negZImagOhm": 0.195,
        "zMagOhm": 10.0599,
        "phaseDeg": -1.112
      },
      {
        "freqHz": 434.7,
        "zRealOhm": 10.064,
        "zImagOhm": -0.104,
        "negZImagOhm": 0.104,
        "zMagOhm": 10.0645,
        "phaseDeg": -0.593
      },
      {
        "freqHz": 488.0,
        "zRealOhm": 10.075,
        "zImagOhm": -0.105,
        "negZImagOhm": 0.105,
        "zMagOhm": 10.0755,
        "phaseDeg": -0.596
      },
      {
        "freqHz": 517.1,
        "zRealOhm": 10.097,
        "zImagOhm": -0.119,
        "negZImagOhm": 0.119,
        "zMagOhm": 10.0977,
        "phaseDeg": -0.677
      },
      {
        "freqHz": 580.5,
        "zRealOhm": 10.054,
        "zImagOhm": -0.124,
        "negZImagOhm": 0.124,
        "zMagOhm": 10.0548,
        "phaseDeg": -0.709
      },
      {
        "freqHz": 615.1,
        "zRealOhm": 10.08,
        "zImagOhm": -0.07,
        "negZImagOhm": 0.07,
        "zMagOhm": 10.0802,
        "phaseDeg": -0.397
      },
      {
        "freqHz": 690.6,
        "zRealOhm": 10.092,
        "zImagOhm": -0.025,
        "negZImagOhm": 0.025,
        "zMagOhm": 10.092,
        "phaseDeg": -0.141
      },
      {
        "freqHz": 731.7,
        "zRealOhm": 10.08,
        "zImagOhm": -0.045,
        "negZImagOhm": 0.045,
        "zMagOhm": 10.0801,
        "phaseDeg": -0.254
      },
      {
        "freqHz": 821.4,
        "zRealOhm": 10.089,
        "zImagOhm": -0.005,
        "negZImagOhm": 0.005,
        "zMagOhm": 10.089,
        "phaseDeg": -0.029
      },
      {
        "freqHz": 870.4,
        "zRealOhm": 10.162,
        "zImagOhm": 0.036,
        "negZImagOhm": -0.036,
        "zMagOhm": 10.1621,
        "phaseDeg": 0.201
      },
      {
        "freqHz": 977.1,
        "zRealOhm": 10.065,
        "zImagOhm": 0.031,
        "negZImagOhm": -0.031,
        "zMagOhm": 10.065,
        "phaseDeg": 0.175
      },
      {
        "freqHz": 1035.3,
        "zRealOhm": 10.148,
        "zImagOhm": 0.026,
        "negZImagOhm": -0.026,
        "zMagOhm": 10.148,
        "phaseDeg": 0.149
      },
      {
        "freqHz": 1162.3,
        "zRealOhm": 10.154,
        "zImagOhm": 0.019,
        "negZImagOhm": -0.019,
        "zMagOhm": 10.154,
        "phaseDeg": 0.109
      },
      {
        "freqHz": 1231.6,
        "zRealOhm": 10.11,
        "zImagOhm": -0.011,
        "negZImagOhm": 0.011,
        "zMagOhm": 10.11,
        "phaseDeg": -0.061
      },
      {
        "freqHz": 1382.6,
        "zRealOhm": 10.189,
        "zImagOhm": 0.056,
        "negZImagOhm": -0.056,
        "zMagOhm": 10.1892,
        "phaseDeg": 0.316
      },
      {
        "freqHz": 1465.0,
        "zRealOhm": 10.146,
        "zImagOhm": 0.196,
        "negZImagOhm": -0.196,
        "zMagOhm": 10.1479,
        "phaseDeg": 1.106
      },
      {
        "freqHz": 1644.7,
        "zRealOhm": 10.215,
        "zImagOhm": 0.108,
        "negZImagOhm": -0.108,
        "zMagOhm": 10.2156,
        "phaseDeg": 0.607
      },
      {
        "freqHz": 1742.6,
        "zRealOhm": 10.24,
        "zImagOhm": 0.126,
        "negZImagOhm": -0.126,
        "zMagOhm": 10.2408,
        "phaseDeg": 0.707
      },
      {
        "freqHz": 1956.4,
        "zRealOhm": 10.259,
        "zImagOhm": 0.132,
        "negZImagOhm": -0.132,
        "zMagOhm": 10.2598,
        "phaseDeg": 0.739
      },
      {
        "freqHz": 2072.9,
        "zRealOhm": 10.206,
        "zImagOhm": 0.117,
        "negZImagOhm": -0.117,
        "zMagOhm": 10.2067,
        "phaseDeg": 0.656
      },
      {
        "freqHz": 2327.2,
        "zRealOhm": 10.235,
        "zImagOhm": 0.253,
        "negZImagOhm": -0.253,
        "zMagOhm": 10.2381,
        "phaseDeg": 1.413
      },
      {
        "freqHz": 2465.8,
        "zRealOhm": 10.269,
        "zImagOhm": 0.224,
        "negZImagOhm": -0.224,
        "zMagOhm": 10.2714,
        "phaseDeg": 1.249
      },
      {
        "freqHz": 2768.3,
        "zRealOhm": 10.243,
        "zImagOhm": 0.225,
        "negZImagOhm": -0.225,
        "zMagOhm": 10.2455,
        "phaseDeg": 1.261
      },
      {
        "freqHz": 2933.2,
        "zRealOhm": 10.259,
        "zImagOhm": 0.289,
        "negZImagOhm": -0.289,
        "zMagOhm": 10.2631,
        "phaseDeg": 1.616
      },
      {
        "freqHz": 3293.0,
        "zRealOhm": 10.272,
        "zImagOhm": 0.268,
        "negZImagOhm": -0.268,
        "zMagOhm": 10.2755,
        "phaseDeg": 1.495
      },
      {
        "freqHz": 3489.1,
        "zRealOhm": 10.197,
        "zImagOhm": 0.259,
        "negZImagOhm": -0.259,
        "zMagOhm": 10.2003,
        "phaseDeg": 1.454
      },
      {
        "freqHz": 3917.1,
        "zRealOhm": 10.281,
        "zImagOhm": 0.322,
        "negZImagOhm": -0.322,
        "zMagOhm": 10.286,
        "phaseDeg": 1.796
      },
      {
        "freqHz": 4150.4,
        "zRealOhm": 10.29,
        "zImagOhm": 0.316,
        "negZImagOhm": -0.316,
        "zMagOhm": 10.2949,
        "phaseDeg": 1.759
      },
      {
        "freqHz": 4659.5,
        "zRealOhm": 10.324,
        "zImagOhm": 0.356,
        "negZImagOhm": -0.356,
        "zMagOhm": 10.3301,
        "phaseDeg": 1.972
      },
      {
        "freqHz": 4937.0,
        "zRealOhm": 10.335,
        "zImagOhm": 0.419,
        "negZImagOhm": -0.419,
        "zMagOhm": 10.3435,
        "phaseDeg": 2.321
      },
      {
        "freqHz": 5542.7,
        "zRealOhm": 10.308,
        "zImagOhm": 0.287,
        "negZImagOhm": -0.287,
        "zMagOhm": 10.312,
        "phaseDeg": 1.595
      },
      {
        "freqHz": 5872.8,
        "zRealOhm": 10.325,
        "zImagOhm": 0.29,
        "negZImagOhm": -0.29,
        "zMagOhm": 10.3291,
        "phaseDeg": 1.608
      },
      {
        "freqHz": 6222.6,
        "zRealOhm": 10.308,
        "zImagOhm": 0.418,
        "negZImagOhm": -0.418,
        "zMagOhm": 10.3165,
        "phaseDeg": 2.325
      },
      {
        "freqHz": 6985.9,
        "zRealOhm": 10.295,
        "zImagOhm": 0.317,
        "negZImagOhm": -0.317,
        "zMagOhm": 10.2999,
        "phaseDeg": 1.762
      },
      {
        "freqHz": 7402.0,
        "zRealOhm": 10.32,
        "zImagOhm": 0.312,
        "negZImagOhm": -0.312,
        "zMagOhm": 10.3247,
        "phaseDeg": 1.732
      },
      {
        "freqHz": 8309.9,
        "zRealOhm": 10.39,
        "zImagOhm": 0.317,
        "negZImagOhm": -0.317,
        "zMagOhm": 10.3948,
        "phaseDeg": 1.75
      },
      {
        "freqHz": 8804.9,
        "zRealOhm": 10.35,
        "zImagOhm": 0.354,
        "negZImagOhm": -0.354,
        "zMagOhm": 10.3561,
        "phaseDeg": 1.956
      },
      {
        "freqHz": 9885.0,
        "zRealOhm": 10.409,
        "zImagOhm": 0.414,
        "negZImagOhm": -0.414,
        "zMagOhm": 10.4172,
        "phaseDeg": 2.278
      },
      {
        "freqHz": 10473.7,
        "zRealOhm": 10.414,
        "zImagOhm": 0.444,
        "negZImagOhm": -0.444,
        "zMagOhm": 10.4235,
        "phaseDeg": 2.441
      },
      {
        "freqHz": 11758.5,
        "zRealOhm": 10.379,
        "zImagOhm": 0.285,
        "negZImagOhm": -0.285,
        "zMagOhm": 10.3829,
        "phaseDeg": 1.573
      },
      {
        "freqHz": 12458.8,
        "zRealOhm": 10.295,
        "zImagOhm": 0.407,
        "negZImagOhm": -0.407,
        "zMagOhm": 10.303,
        "phaseDeg": 2.263
      },
      {
        "freqHz": 13987.1,
        "zRealOhm": 10.395,
        "zImagOhm": 0.399,
        "negZImagOhm": -0.399,
        "zMagOhm": 10.4027,
        "phaseDeg": 2.197
      },
      {
        "freqHz": 14820.2,
        "zRealOhm": 10.393,
        "zImagOhm": 0.407,
        "negZImagOhm": -0.407,
        "zMagOhm": 10.401,
        "phaseDeg": 2.24
      },
      {
        "freqHz": 16638.2,
        "zRealOhm": 10.42,
        "zImagOhm": 0.401,
        "negZImagOhm": -0.401,
        "zMagOhm": 10.4277,
        "phaseDeg": 2.201
      },
      {
        "freqHz": 17629.1,
        "zRealOhm": 10.406,
        "zImagOhm": 0.418,
        "negZImagOhm": -0.418,
        "zMagOhm": 10.4144,
        "phaseDeg": 2.3
      },
      {
        "freqHz": 19791.7,
        "zRealOhm": 10.444,
        "zImagOhm": 0.39,
        "negZImagOhm": -0.39,
        "zMagOhm": 10.4513,
        "phaseDeg": 2.138
      },
      {
        "freqHz": 20970.5,
        "zRealOhm": 10.451,
        "zImagOhm": 0.408,
        "negZImagOhm": -0.408,
        "zMagOhm": 10.459,
        "phaseDeg": 2.235
      },
      {
        "freqHz": 23542.9,
        "zRealOhm": 10.421,
        "zImagOhm": 0.369,
        "negZImagOhm": -0.369,
        "zMagOhm": 10.4275,
        "phaseDeg": 2.025
      },
      {
        "freqHz": 24945.1,
        "zRealOhm": 10.423,
        "zImagOhm": 0.517,
        "negZImagOhm": -0.517,
        "zMagOhm": 10.4358,
        "phaseDeg": 2.838
      },
      {
        "freqHz": 28005.0,
        "zRealOhm": 10.487,
        "zImagOhm": 0.445,
        "negZImagOhm": -0.445,
        "zMagOhm": 10.4964,
        "phaseDeg": 2.428
      },
      {
        "freqHz": 29673.0,
        "zRealOhm": 10.531,
        "zImagOhm": 0.532,
        "negZImagOhm": -0.532,
        "zMagOhm": 10.5444,
        "phaseDeg": 2.89
      },
      {
        "freqHz": 33312.9,
        "zRealOhm": 10.493,
        "zImagOhm": 0.545,
        "negZImagOhm": -0.545,
        "zMagOhm": 10.5071,
        "phaseDeg": 2.972
      },
      {
        "freqHz": 35297.1,
        "zRealOhm": 10.561,
        "zImagOhm": 0.484,
        "negZImagOhm": -0.484,
        "zMagOhm": 10.5721,
        "phaseDeg": 2.627
      },
      {
        "freqHz": 39626.9,
        "zRealOhm": 10.473,
        "zImagOhm": 0.508,
        "negZImagOhm": -0.508,
        "zMagOhm": 10.4853,
        "phaseDeg": 2.776
      },
      {
        "freqHz": 41987.1,
        "zRealOhm": 10.551,
        "zImagOhm": 0.486,
        "negZImagOhm": -0.486,
        "zMagOhm": 10.5622,
        "phaseDeg": 2.64
      },
      {
        "freqHz": 47137.5,
        "zRealOhm": 10.584,
        "zImagOhm": 0.517,
        "negZImagOhm": -0.517,
        "zMagOhm": 10.5966,
        "phaseDeg": 2.795
      },
      {
        "freqHz": 49945.1,
        "zRealOhm": 10.604,
        "zImagOhm": 0.578,
        "negZImagOhm": -0.578,
        "zMagOhm": 10.6197,
        "phaseDeg": 3.12
      },
      {
        "freqHz": 56071.7,
        "zRealOhm": 10.633,
        "zImagOhm": 0.559,
        "negZImagOhm": -0.559,
        "zMagOhm": 10.6477,
        "phaseDeg": 3.009
      },
      {
        "freqHz": 59411.3,
        "zRealOhm": 10.602,
        "zImagOhm": 0.581,
        "negZImagOhm": -0.581,
        "zMagOhm": 10.6179,
        "phaseDeg": 3.137
      },
      {
        "freqHz": 66699.2,
        "zRealOhm": 10.623,
        "zImagOhm": 0.591,
        "negZImagOhm": -0.591,
        "zMagOhm": 10.6394,
        "phaseDeg": 3.184
      },
      {
        "freqHz": 70671.8,
        "zRealOhm": 10.64,
        "zImagOhm": 0.557,
        "negZImagOhm": -0.557,
        "zMagOhm": 10.6546,
        "phaseDeg": 2.995
      },
      {
        "freqHz": 79341.0,
        "zRealOhm": 10.583,
        "zImagOhm": 0.581,
        "negZImagOhm": -0.581,
        "zMagOhm": 10.5989,
        "phaseDeg": 3.145
      },
      {
        "freqHz": 84066.5,
        "zRealOhm": 10.65,
        "zImagOhm": 0.574,
        "negZImagOhm": -0.574,
        "zMagOhm": 10.6655,
        "phaseDeg": 3.087
      },
      {
        "freqHz": 94378.8,
        "zRealOhm": 10.659,
        "zImagOhm": 0.681,
        "negZImagOhm": -0.681,
        "zMagOhm": 10.6807,
        "phaseDeg": 3.654
      },
      {
        "freqHz": 100000.0,
        "zRealOhm": 10.704,
        "zImagOhm": 0.578,
        "negZImagOhm": -0.578,
        "zMagOhm": 10.7196,
        "phaseDeg": 3.091
      }
    ]
  },
  {
    "id": "sshp",
    "label": "SSHP (Shim, Hot-Pressed)",
    "collector": "SS Shim",
    "method": "Hot-Pressed",
    "acAmplitudeMv": 10,
    "pressureMpa": null,
    "color": "#10b981",
    "stats": {
      "rawRows": 200,
      "uniqueFrequencies": 200,
      "sampledPoints": 135,
      "freqMinHz": 1.0,
      "freqMaxHz": 100000.0,
      "rsAt100kHzOhm": 0.607,
      "minRsAbove100HzOhm": 0.575,
      "minPhaseDeg": -72.47,
      "capacitanceAt1Hz_mF": 5.651,
      "sourceFile": "Personal Research/Technical Writing/Organized_Experimental_Data/01_Figure5_Figure6_Pressing_Screening_Corrected/SSHP_10mV_1Hz-100kHz_200steps_Corrected.csv"
    },
    "points": [
      {
        "freqHz": 1.0,
        "zRealOhm": 10.452,
        "zImagOhm": -28.163,
        "negZImagOhm": 28.163,
        "zMagOhm": 30.04,
        "phaseDeg": -69.639
      },
      {
        "freqHz": 1.0596,
        "zRealOhm": 10.221,
        "zImagOhm": -27.087,
        "negZImagOhm": 27.087,
        "zMagOhm": 28.9512,
        "phaseDeg": -69.327
      },
      {
        "freqHz": 1.1895,
        "zRealOhm": 9.906,
        "zImagOhm": -25.243,
        "negZImagOhm": 25.243,
        "zMagOhm": 27.1171,
        "phaseDeg": -68.573
      },
      {
        "freqHz": 1.2604,
        "zRealOhm": 9.742,
        "zImagOhm": -24.326,
        "negZImagOhm": 24.326,
        "zMagOhm": 26.2042,
        "phaseDeg": -68.175
      },
      {
        "freqHz": 1.415,
        "zRealOhm": 9.494,
        "zImagOhm": -22.79,
        "negZImagOhm": 22.79,
        "zMagOhm": 24.6885,
        "phaseDeg": -67.383
      },
      {
        "freqHz": 1.4993,
        "zRealOhm": 9.419,
        "zImagOhm": -22.158,
        "negZImagOhm": 22.158,
        "zMagOhm": 24.0768,
        "phaseDeg": -66.971
      },
      {
        "freqHz": 1.6832,
        "zRealOhm": 9.108,
        "zImagOhm": -20.903,
        "negZImagOhm": 20.903,
        "zMagOhm": 22.8011,
        "phaseDeg": -66.457
      },
      {
        "freqHz": 1.7834,
        "zRealOhm": 9.007,
        "zImagOhm": -20.325,
        "negZImagOhm": 20.325,
        "zMagOhm": 22.2313,
        "phaseDeg": -66.098
      },
      {
        "freqHz": 2.0022,
        "zRealOhm": 8.877,
        "zImagOhm": -19.323,
        "negZImagOhm": 19.323,
        "zMagOhm": 21.2645,
        "phaseDeg": -65.327
      },
      {
        "freqHz": 2.1215,
        "zRealOhm": 8.712,
        "zImagOhm": -18.887,
        "negZImagOhm": 18.887,
        "zMagOhm": 20.7995,
        "phaseDeg": -65.238
      },
      {
        "freqHz": 2.3817,
        "zRealOhm": 8.596,
        "zImagOhm": -17.974,
        "negZImagOhm": 17.974,
        "zMagOhm": 19.9238,
        "phaseDeg": -64.442
      },
      {
        "freqHz": 2.5235,
        "zRealOhm": 8.458,
        "zImagOhm": -17.522,
        "negZImagOhm": 17.522,
        "zMagOhm": 19.4566,
        "phaseDeg": -64.234
      },
      {
        "freqHz": 2.8331,
        "zRealOhm": 8.165,
        "zImagOhm": -16.793,
        "negZImagOhm": 16.793,
        "zMagOhm": 18.6728,
        "phaseDeg": -64.071
      },
      {
        "freqHz": 3.0018,
        "zRealOhm": 8.122,
        "zImagOhm": -16.519,
        "negZImagOhm": 16.519,
        "zMagOhm": 18.4077,
        "phaseDeg": -63.818
      },
      {
        "freqHz": 3.3701,
        "zRealOhm": 7.991,
        "zImagOhm": -15.889,
        "negZImagOhm": 15.889,
        "zMagOhm": 17.7853,
        "phaseDeg": -63.302
      },
      {
        "freqHz": 3.5708,
        "zRealOhm": 7.841,
        "zImagOhm": -15.573,
        "negZImagOhm": 15.573,
        "zMagOhm": 17.4356,
        "phaseDeg": -63.273
      },
      {
        "freqHz": 4.0088,
        "zRealOhm": 7.717,
        "zImagOhm": -14.955,
        "negZImagOhm": 14.955,
        "zMagOhm": 16.8287,
        "phaseDeg": -62.705
      },
      {
        "freqHz": 4.2476,
        "zRealOhm": 7.61,
        "zImagOhm": -14.656,
        "negZImagOhm": 14.656,
        "zMagOhm": 16.5139,
        "phaseDeg": -62.558
      },
      {
        "freqHz": 4.7686,
        "zRealOhm": 7.484,
        "zImagOhm": -14.247,
        "negZImagOhm": 14.247,
        "zMagOhm": 16.0931,
        "phaseDeg": -62.287
      },
      {
        "freqHz": 5.0526,
        "zRealOhm": 7.279,
        "zImagOhm": -13.937,
        "negZImagOhm": 13.937,
        "zMagOhm": 15.7234,
        "phaseDeg": -62.423
      },
      {
        "freqHz": 5.6724,
        "zRealOhm": 7.087,
        "zImagOhm": -13.431,
        "negZImagOhm": 13.431,
        "zMagOhm": 15.1861,
        "phaseDeg": -62.182
      },
      {
        "freqHz": 6.0103,
        "zRealOhm": 6.977,
        "zImagOhm": -13.24,
        "negZImagOhm": 13.24,
        "zMagOhm": 14.9658,
        "phaseDeg": -62.214
      },
      {
        "freqHz": 6.7475,
        "zRealOhm": 6.939,
        "zImagOhm": -12.825,
        "negZImagOhm": 12.825,
        "zMagOhm": 14.5818,
        "phaseDeg": -61.586
      },
      {
        "freqHz": 7.1494,
        "zRealOhm": 6.722,
        "zImagOhm": -12.741,
        "negZImagOhm": 12.741,
        "zMagOhm": 14.4055,
        "phaseDeg": -62.183
      },
      {
        "freqHz": 8.0264,
        "zRealOhm": 6.546,
        "zImagOhm": -12.241,
        "negZImagOhm": 12.241,
        "zMagOhm": 13.8814,
        "phaseDeg": -61.865
      },
      {
        "freqHz": 8.5045,
        "zRealOhm": 6.457,
        "zImagOhm": -12.132,
        "negZImagOhm": 12.132,
        "zMagOhm": 13.7433,
        "phaseDeg": -61.978
      },
      {
        "freqHz": 9.5477,
        "zRealOhm": 6.208,
        "zImagOhm": -11.799,
        "negZImagOhm": 11.799,
        "zMagOhm": 13.3325,
        "phaseDeg": -62.25
      },
      {
        "freqHz": 10.1164,
        "zRealOhm": 6.058,
        "zImagOhm": -11.609,
        "negZImagOhm": 11.609,
        "zMagOhm": 13.0946,
        "phaseDeg": -62.445
      },
      {
        "freqHz": 11.3573,
        "zRealOhm": 5.926,
        "zImagOhm": -11.274,
        "negZImagOhm": 11.274,
        "zMagOhm": 12.7366,
        "phaseDeg": -62.273
      },
      {
        "freqHz": 12.0338,
        "zRealOhm": 5.825,
        "zImagOhm": -11.237,
        "negZImagOhm": 11.237,
        "zMagOhm": 12.657,
        "phaseDeg": -62.596
      },
      {
        "freqHz": 13.5099,
        "zRealOhm": 5.673,
        "zImagOhm": -10.804,
        "negZImagOhm": 10.804,
        "zMagOhm": 12.2028,
        "phaseDeg": -62.295
      },
      {
        "freqHz": 14.3146,
        "zRealOhm": 5.537,
        "zImagOhm": -10.727,
        "negZImagOhm": 10.727,
        "zMagOhm": 12.0717,
        "phaseDeg": -62.699
      },
      {
        "freqHz": 16.0705,
        "zRealOhm": 5.308,
        "zImagOhm": -10.423,
        "negZImagOhm": 10.423,
        "zMagOhm": 11.6967,
        "phaseDeg": -63.012
      },
      {
        "freqHz": 17.0277,
        "zRealOhm": 5.277,
        "zImagOhm": -10.306,
        "negZImagOhm": 10.306,
        "zMagOhm": 11.5784,
        "phaseDeg": -62.885
      },
      {
        "freqHz": 18.0419,
        "zRealOhm": 5.168,
        "zImagOhm": -10.086,
        "negZImagOhm": 10.086,
        "zMagOhm": 11.3329,
        "phaseDeg": -62.87
      },
      {
        "freqHz": 20.255,
        "zRealOhm": 4.921,
        "zImagOhm": -9.796,
        "negZImagOhm": 9.796,
        "zMagOhm": 10.9626,
        "phaseDeg": -63.327
      },
      {
        "freqHz": 21.4614,
        "zRealOhm": 4.815,
        "zImagOhm": -9.69,
        "negZImagOhm": 9.69,
        "zMagOhm": 10.8204,
        "phaseDeg": -63.577
      },
      {
        "freqHz": 24.094,
        "zRealOhm": 4.623,
        "zImagOhm": -9.411,
        "negZImagOhm": 9.411,
        "zMagOhm": 10.4852,
        "phaseDeg": -63.837
      },
      {
        "freqHz": 25.5291,
        "zRealOhm": 4.55,
        "zImagOhm": -9.303,
        "negZImagOhm": 9.303,
        "zMagOhm": 10.3561,
        "phaseDeg": -63.939
      },
      {
        "freqHz": 28.6607,
        "zRealOhm": 4.376,
        "zImagOhm": -9.039,
        "negZImagOhm": 9.039,
        "zMagOhm": 10.0426,
        "phaseDeg": -64.169
      },
      {
        "freqHz": 30.3677,
        "zRealOhm": 4.349,
        "zImagOhm": -8.894,
        "negZImagOhm": 8.894,
        "zMagOhm": 9.9004,
        "phaseDeg": -63.941
      },
      {
        "freqHz": 34.0929,
        "zRealOhm": 4.057,
        "zImagOhm": -8.628,
        "negZImagOhm": 8.628,
        "zMagOhm": 9.5342,
        "phaseDeg": -64.818
      },
      {
        "freqHz": 36.1234,
        "zRealOhm": 4.056,
        "zImagOhm": -8.521,
        "negZImagOhm": 8.521,
        "zMagOhm": 9.4371,
        "phaseDeg": -64.546
      },
      {
        "freqHz": 40.5546,
        "zRealOhm": 3.77,
        "zImagOhm": -8.33,
        "negZImagOhm": 8.33,
        "zMagOhm": 9.1434,
        "phaseDeg": -65.649
      },
      {
        "freqHz": 42.97,
        "zRealOhm": 3.704,
        "zImagOhm": -8.152,
        "negZImagOhm": 8.152,
        "zMagOhm": 8.954,
        "phaseDeg": -65.564
      },
      {
        "freqHz": 48.2411,
        "zRealOhm": 3.54,
        "zImagOhm": -7.881,
        "negZImagOhm": 7.881,
        "zMagOhm": 8.6395,
        "phaseDeg": -65.813
      },
      {
        "freqHz": 51.1143,
        "zRealOhm": 3.425,
        "zImagOhm": -7.843,
        "negZImagOhm": 7.843,
        "zMagOhm": 8.5582,
        "phaseDeg": -66.41
      },
      {
        "freqHz": 57.3844,
        "zRealOhm": 3.258,
        "zImagOhm": -7.567,
        "negZImagOhm": 7.567,
        "zMagOhm": 8.2386,
        "phaseDeg": -66.705
      },
      {
        "freqHz": 60.8022,
        "zRealOhm": 3.209,
        "zImagOhm": -7.463,
        "negZImagOhm": 7.463,
        "zMagOhm": 8.1237,
        "phaseDeg": -66.731
      },
      {
        "freqHz": 68.2607,
        "zRealOhm": 3.057,
        "zImagOhm": -7.181,
        "negZImagOhm": 7.181,
        "zMagOhm": 7.8046,
        "phaseDeg": -66.94
      },
      {
        "freqHz": 72.3263,
        "zRealOhm": 2.944,
        "zImagOhm": -7.116,
        "negZImagOhm": 7.116,
        "zMagOhm": 7.7009,
        "phaseDeg": -67.521
      },
      {
        "freqHz": 81.1984,
        "zRealOhm": 2.814,
        "zImagOhm": -6.819,
        "negZImagOhm": 6.819,
        "zMagOhm": 7.3768,
        "phaseDeg": -67.578
      },
      {
        "freqHz": 86.0346,
        "zRealOhm": 2.76,
        "zImagOhm": -6.727,
        "negZImagOhm": 6.727,
        "zMagOhm": 7.2712,
        "phaseDeg": -67.693
      },
      {
        "freqHz": 96.5883,
        "zRealOhm": 2.58,
        "zImagOhm": -6.535,
        "negZImagOhm": 6.535,
        "zMagOhm": 7.0259,
        "phaseDeg": -68.452
      },
      {
        "freqHz": 102.3,
        "zRealOhm": 2.452,
        "zImagOhm": -6.377,
        "negZImagOhm": 6.377,
        "zMagOhm": 6.8322,
        "phaseDeg": -68.972
      },
      {
        "freqHz": 114.9,
        "zRealOhm": 2.337,
        "zImagOhm": -6.212,
        "negZImagOhm": 6.212,
        "zMagOhm": 6.6371,
        "phaseDeg": -69.38
      },
      {
        "freqHz": 121.7,
        "zRealOhm": 2.287,
        "zImagOhm": -6.1,
        "negZImagOhm": 6.1,
        "zMagOhm": 6.5146,
        "phaseDeg": -69.448
      },
      {
        "freqHz": 136.7,
        "zRealOhm": 2.229,
        "zImagOhm": -5.867,
        "negZImagOhm": 5.867,
        "zMagOhm": 6.2762,
        "phaseDeg": -69.196
      },
      {
        "freqHz": 144.8,
        "zRealOhm": 2.154,
        "zImagOhm": -5.752,
        "negZImagOhm": 5.752,
        "zMagOhm": 6.1421,
        "phaseDeg": -69.466
      },
      {
        "freqHz": 162.6,
        "zRealOhm": 2.006,
        "zImagOhm": -5.55,
        "negZImagOhm": 5.55,
        "zMagOhm": 5.9014,
        "phaseDeg": -70.129
      },
      {
        "freqHz": 172.3,
        "zRealOhm": 1.946,
        "zImagOhm": -5.473,
        "negZImagOhm": 5.473,
        "zMagOhm": 5.8087,
        "phaseDeg": -70.428
      },
      {
        "freqHz": 193.4,
        "zRealOhm": 1.874,
        "zImagOhm": -5.248,
        "negZImagOhm": 5.248,
        "zMagOhm": 5.5726,
        "phaseDeg": -70.344
      },
      {
        "freqHz": 204.9,
        "zRealOhm": 1.783,
        "zImagOhm": -5.155,
        "negZImagOhm": 5.155,
        "zMagOhm": 5.4546,
        "phaseDeg": -70.919
      },
      {
        "freqHz": 230.0,
        "zRealOhm": 1.738,
        "zImagOhm": -4.962,
        "negZImagOhm": 4.962,
        "zMagOhm": 5.2576,
        "phaseDeg": -70.699
      },
      {
        "freqHz": 243.7,
        "zRealOhm": 1.678,
        "zImagOhm": -4.854,
        "negZImagOhm": 4.854,
        "zMagOhm": 5.1359,
        "phaseDeg": -70.929
      },
      {
        "freqHz": 273.6,
        "zRealOhm": 1.616,
        "zImagOhm": -4.688,
        "negZImagOhm": 4.688,
        "zMagOhm": 4.9587,
        "phaseDeg": -70.984
      },
      {
        "freqHz": 289.9,
        "zRealOhm": 1.562,
        "zImagOhm": -4.553,
        "negZImagOhm": 4.553,
        "zMagOhm": 4.8135,
        "phaseDeg": -71.068
      },
      {
        "freqHz": 307.2,
        "zRealOhm": 1.54,
        "zImagOhm": -4.513,
        "negZImagOhm": 4.513,
        "zMagOhm": 4.7685,
        "phaseDeg": -71.158
      },
      {
        "freqHz": 344.9,
        "zRealOhm": 1.446,
        "zImagOhm": -4.324,
        "negZImagOhm": 4.324,
        "zMagOhm": 4.5594,
        "phaseDeg": -71.509
      },
      {
        "freqHz": 365.4,
        "zRealOhm": 1.364,
        "zImagOhm": -4.231,
        "negZImagOhm": 4.231,
        "zMagOhm": 4.4454,
        "phaseDeg": -72.138
      },
      {
        "freqHz": 410.3,
        "zRealOhm": 1.339,
        "zImagOhm": -4.07,
        "negZImagOhm": 4.07,
        "zMagOhm": 4.2846,
        "phaseDeg": -71.793
      },
      {
        "freqHz": 434.7,
        "zRealOhm": 1.274,
        "zImagOhm": -3.962,
        "negZImagOhm": 3.962,
        "zMagOhm": 4.1618,
        "phaseDeg": -72.177
      },
      {
        "freqHz": 488.0,
        "zRealOhm": 1.26,
        "zImagOhm": -3.829,
        "negZImagOhm": 3.829,
        "zMagOhm": 4.031,
        "phaseDeg": -71.786
      },
      {
        "freqHz": 517.1,
        "zRealOhm": 1.187,
        "zImagOhm": -3.705,
        "negZImagOhm": 3.705,
        "zMagOhm": 3.8905,
        "phaseDeg": -72.241
      },
      {
        "freqHz": 580.5,
        "zRealOhm": 1.155,
        "zImagOhm": -3.56,
        "negZImagOhm": 3.56,
        "zMagOhm": 3.7427,
        "phaseDeg": -72.027
      },
      {
        "freqHz": 615.1,
        "zRealOhm": 1.149,
        "zImagOhm": -3.503,
        "negZImagOhm": 3.503,
        "zMagOhm": 3.6866,
        "phaseDeg": -71.847
      },
      {
        "freqHz": 690.6,
        "zRealOhm": 1.126,
        "zImagOhm": -3.369,
        "negZImagOhm": 3.369,
        "zMagOhm": 3.5522,
        "phaseDeg": -71.512
      },
      {
        "freqHz": 731.7,
        "zRealOhm": 1.06,
        "zImagOhm": -3.287,
        "negZImagOhm": 3.287,
        "zMagOhm": 3.4537,
        "phaseDeg": -72.12
      },
      {
        "freqHz": 821.4,
        "zRealOhm": 1.033,
        "zImagOhm": -3.155,
        "negZImagOhm": 3.155,
        "zMagOhm": 3.3198,
        "phaseDeg": -71.877
      },
      {
        "freqHz": 870.4,
        "zRealOhm": 0.99,
        "zImagOhm": -3.134,
        "negZImagOhm": 3.134,
        "zMagOhm": 3.2866,
        "phaseDeg": -72.467
      },
      {
        "freqHz": 977.1,
        "zRealOhm": 0.958,
        "zImagOhm": -2.933,
        "negZImagOhm": 2.933,
        "zMagOhm": 3.0855,
        "phaseDeg": -71.922
      },
      {
        "freqHz": 1035.3,
        "zRealOhm": 0.933,
        "zImagOhm": -2.875,
        "negZImagOhm": 2.875,
        "zMagOhm": 3.0226,
        "phaseDeg": -72.023
      },
      {
        "freqHz": 1162.3,
        "zRealOhm": 0.932,
        "zImagOhm": -2.757,
        "negZImagOhm": 2.757,
        "zMagOhm": 2.9103,
        "phaseDeg": -71.316
      },
      {
        "freqHz": 1231.6,
        "zRealOhm": 0.897,
        "zImagOhm": -2.66,
        "negZImagOhm": 2.66,
        "zMagOhm": 2.8072,
        "phaseDeg": -71.362
      },
      {
        "freqHz": 1382.6,
        "zRealOhm": 0.883,
        "zImagOhm": -2.598,
        "negZImagOhm": 2.598,
        "zMagOhm": 2.744,
        "phaseDeg": -71.229
      },
      {
        "freqHz": 1465.0,
        "zRealOhm": 0.849,
        "zImagOhm": -2.519,
        "negZImagOhm": 2.519,
        "zMagOhm": 2.6582,
        "phaseDeg": -71.376
      },
      {
        "freqHz": 1644.7,
        "zRealOhm": 0.843,
        "zImagOhm": -2.414,
        "negZImagOhm": 2.414,
        "zMagOhm": 2.557,
        "phaseDeg": -70.741
      },
      {
        "freqHz": 1742.6,
        "zRealOhm": 0.848,
        "zImagOhm": -2.368,
        "negZImagOhm": 2.368,
        "zMagOhm": 2.5153,
        "phaseDeg": -70.302
      },
      {
        "freqHz": 1956.4,
        "zRealOhm": 0.784,
        "zImagOhm": -2.224,
        "negZImagOhm": 2.224,
        "zMagOhm": 2.3581,
        "phaseDeg": -70.576
      },
      {
        "freqHz": 2072.9,
        "zRealOhm": 0.794,
        "zImagOhm": -2.203,
        "negZImagOhm": 2.203,
        "zMagOhm": 2.3417,
        "phaseDeg": -70.183
      },
      {
        "freqHz": 2327.2,
        "zRealOhm": 0.772,
        "zImagOhm": -2.101,
        "negZImagOhm": 2.101,
        "zMagOhm": 2.2383,
        "phaseDeg": -69.83
      },
      {
        "freqHz": 2465.8,
        "zRealOhm": 0.765,
        "zImagOhm": -2.035,
        "negZImagOhm": 2.035,
        "zMagOhm": 2.174,
        "phaseDeg": -69.401
      },
      {
        "freqHz": 2768.3,
        "zRealOhm": 0.73,
        "zImagOhm": -1.967,
        "negZImagOhm": 1.967,
        "zMagOhm": 2.0981,
        "phaseDeg": -69.649
      },
      {
        "freqHz": 2933.2,
        "zRealOhm": 0.744,
        "zImagOhm": -1.923,
        "negZImagOhm": 1.923,
        "zMagOhm": 2.0619,
        "phaseDeg": -68.845
      },
      {
        "freqHz": 3293.0,
        "zRealOhm": 0.721,
        "zImagOhm": -1.821,
        "negZImagOhm": 1.821,
        "zMagOhm": 1.9585,
        "phaseDeg": -68.399
      },
      {
        "freqHz": 3489.1,
        "zRealOhm": 0.682,
        "zImagOhm": -1.786,
        "negZImagOhm": 1.786,
        "zMagOhm": 1.9118,
        "phaseDeg": -69.096
      },
      {
        "freqHz": 3917.1,
        "zRealOhm": 0.725,
        "zImagOhm": -1.698,
        "negZImagOhm": 1.698,
        "zMagOhm": 1.8463,
        "phaseDeg": -66.898
      },
      {
        "freqHz": 4150.4,
        "zRealOhm": 0.706,
        "zImagOhm": -1.707,
        "negZImagOhm": 1.707,
        "zMagOhm": 1.8472,
        "phaseDeg": -67.528
      },
      {
        "freqHz": 4659.5,
        "zRealOhm": 0.66,
        "zImagOhm": -1.596,
        "negZImagOhm": 1.596,
        "zMagOhm": 1.7271,
        "phaseDeg": -67.532
      },
      {
        "freqHz": 4937.0,
        "zRealOhm": 0.688,
        "zImagOhm": -1.532,
        "negZImagOhm": 1.532,
        "zMagOhm": 1.6794,
        "phaseDeg": -65.819
      },
      {
        "freqHz": 5542.7,
        "zRealOhm": 0.674,
        "zImagOhm": -1.493,
        "negZImagOhm": 1.493,
        "zMagOhm": 1.6381,
        "phaseDeg": -65.705
      },
      {
        "freqHz": 5872.8,
        "zRealOhm": 0.667,
        "zImagOhm": -1.476,
        "negZImagOhm": 1.476,
        "zMagOhm": 1.6197,
        "phaseDeg": -65.68
      },
      {
        "freqHz": 6222.6,
        "zRealOhm": 0.673,
        "zImagOhm": -1.385,
        "negZImagOhm": 1.385,
        "zMagOhm": 1.5399,
        "phaseDeg": -64.088
      },
      {
        "freqHz": 6985.9,
        "zRealOhm": 0.657,
        "zImagOhm": -1.364,
        "negZImagOhm": 1.364,
        "zMagOhm": 1.514,
        "phaseDeg": -64.293
      },
      {
        "freqHz": 7402.0,
        "zRealOhm": 0.632,
        "zImagOhm": -1.35,
        "negZImagOhm": 1.35,
        "zMagOhm": 1.4906,
        "phaseDeg": -64.933
      },
      {
        "freqHz": 8309.9,
        "zRealOhm": 0.633,
        "zImagOhm": -1.285,
        "negZImagOhm": 1.285,
        "zMagOhm": 1.4325,
        "phaseDeg": -63.766
      },
      {
        "freqHz": 8804.9,
        "zRealOhm": 0.647,
        "zImagOhm": -1.227,
        "negZImagOhm": 1.227,
        "zMagOhm": 1.3871,
        "phaseDeg": -62.199
      },
      {
        "freqHz": 9885.0,
        "zRealOhm": 0.635,
        "zImagOhm": -1.19,
        "negZImagOhm": 1.19,
        "zMagOhm": 1.3488,
        "phaseDeg": -61.934
      },
      {
        "freqHz": 10473.7,
        "zRealOhm": 0.632,
        "zImagOhm": -1.141,
        "negZImagOhm": 1.141,
        "zMagOhm": 1.3043,
        "phaseDeg": -61.001
      },
      {
        "freqHz": 11758.5,
        "zRealOhm": 0.613,
        "zImagOhm": -1.103,
        "negZImagOhm": 1.103,
        "zMagOhm": 1.2619,
        "phaseDeg": -60.946
      },
      {
        "freqHz": 12458.8,
        "zRealOhm": 0.613,
        "zImagOhm": -1.029,
        "negZImagOhm": 1.029,
        "zMagOhm": 1.1978,
        "phaseDeg": -59.21
      },
      {
        "freqHz": 13987.1,
        "zRealOhm": 0.6,
        "zImagOhm": -0.999,
        "negZImagOhm": 0.999,
        "zMagOhm": 1.1653,
        "phaseDeg": -59.019
      },
      {
        "freqHz": 14820.2,
        "zRealOhm": 0.624,
        "zImagOhm": -0.992,
        "negZImagOhm": 0.992,
        "zMagOhm": 1.1719,
        "phaseDeg": -57.805
      },
      {
        "freqHz": 16638.2,
        "zRealOhm": 0.586,
        "zImagOhm": -0.939,
        "negZImagOhm": 0.939,
        "zMagOhm": 1.1069,
        "phaseDeg": -58.029
      },
      {
        "freqHz": 17629.1,
        "zRealOhm": 0.635,
        "zImagOhm": -0.929,
        "negZImagOhm": 0.929,
        "zMagOhm": 1.1253,
        "phaseDeg": -55.644
      },
      {
        "freqHz": 19791.7,
        "zRealOhm": 0.604,
        "zImagOhm": -0.863,
        "negZImagOhm": 0.863,
        "zMagOhm": 1.0534,
        "phaseDeg": -54.987
      },
      {
        "freqHz": 20970.5,
        "zRealOhm": 0.614,
        "zImagOhm": -0.85,
        "negZImagOhm": 0.85,
        "zMagOhm": 1.0486,
        "phaseDeg": -54.184
      },
      {
        "freqHz": 23542.9,
        "zRealOhm": 0.604,
        "zImagOhm": -0.771,
        "negZImagOhm": 0.771,
        "zMagOhm": 0.9794,
        "phaseDeg": -51.919
      },
      {
        "freqHz": 24945.1,
        "zRealOhm": 0.634,
        "zImagOhm": -0.796,
        "negZImagOhm": 0.796,
        "zMagOhm": 1.0176,
        "phaseDeg": -51.454
      },
      {
        "freqHz": 28005.0,
        "zRealOhm": 0.593,
        "zImagOhm": -0.736,
        "negZImagOhm": 0.736,
        "zMagOhm": 0.9452,
        "phaseDeg": -51.138
      },
      {
        "freqHz": 29673.0,
        "zRealOhm": 0.605,
        "zImagOhm": -0.686,
        "negZImagOhm": 0.686,
        "zMagOhm": 0.9147,
        "phaseDeg": -48.588
      },
      {
        "freqHz": 33312.9,
        "zRealOhm": 0.616,
        "zImagOhm": -0.682,
        "negZImagOhm": 0.682,
        "zMagOhm": 0.919,
        "phaseDeg": -47.888
      },
      {
        "freqHz": 35297.1,
        "zRealOhm": 0.607,
        "zImagOhm": -0.699,
        "negZImagOhm": 0.699,
        "zMagOhm": 0.9258,
        "phaseDeg": -49.015
      },
      {
        "freqHz": 39626.9,
        "zRealOhm": 0.612,
        "zImagOhm": -0.61,
        "negZImagOhm": 0.61,
        "zMagOhm": 0.8641,
        "phaseDeg": -44.895
      },
      {
        "freqHz": 41987.1,
        "zRealOhm": 0.594,
        "zImagOhm": -0.62,
        "negZImagOhm": 0.62,
        "zMagOhm": 0.8586,
        "phaseDeg": -46.254
      },
      {
        "freqHz": 47137.5,
        "zRealOhm": 0.614,
        "zImagOhm": -0.576,
        "negZImagOhm": 0.576,
        "zMagOhm": 0.8419,
        "phaseDeg": -43.142
      },
      {
        "freqHz": 49945.1,
        "zRealOhm": 0.594,
        "zImagOhm": -0.557,
        "negZImagOhm": 0.557,
        "zMagOhm": 0.8143,
        "phaseDeg": -43.141
      },
      {
        "freqHz": 56071.7,
        "zRealOhm": 0.599,
        "zImagOhm": -0.511,
        "negZImagOhm": 0.511,
        "zMagOhm": 0.7874,
        "phaseDeg": -40.469
      },
      {
        "freqHz": 59411.3,
        "zRealOhm": 0.584,
        "zImagOhm": -0.517,
        "negZImagOhm": 0.517,
        "zMagOhm": 0.78,
        "phaseDeg": -41.553
      },
      {
        "freqHz": 66699.2,
        "zRealOhm": 0.575,
        "zImagOhm": -0.537,
        "negZImagOhm": 0.537,
        "zMagOhm": 0.7868,
        "phaseDeg": -43.051
      },
      {
        "freqHz": 70671.8,
        "zRealOhm": 0.607,
        "zImagOhm": -0.495,
        "negZImagOhm": 0.495,
        "zMagOhm": 0.7832,
        "phaseDeg": -39.212
      },
      {
        "freqHz": 79341.0,
        "zRealOhm": 0.595,
        "zImagOhm": -0.429,
        "negZImagOhm": 0.429,
        "zMagOhm": 0.7335,
        "phaseDeg": -35.814
      },
      {
        "freqHz": 84066.5,
        "zRealOhm": 0.6,
        "zImagOhm": -0.459,
        "negZImagOhm": 0.459,
        "zMagOhm": 0.7554,
        "phaseDeg": -37.45
      },
      {
        "freqHz": 94378.8,
        "zRealOhm": 0.603,
        "zImagOhm": -0.384,
        "negZImagOhm": 0.384,
        "zMagOhm": 0.7149,
        "phaseDeg": -32.5
      },
      {
        "freqHz": 100000.0,
        "zRealOhm": 0.607,
        "zImagOhm": -0.384,
        "negZImagOhm": 0.384,
        "zMagOhm": 0.7183,
        "phaseDeg": -32.315
      }
    ]
  }
];

export const EIS_PRESSURE_SERIES: EisSeries[] = [
  {
    "id": "smhp-5mpa",
    "label": "SMHP 5 MPa",
    "collector": "SS Mesh",
    "method": "Hot-Pressed",
    "acAmplitudeMv": 10,
    "pressureMpa": 5,
    "color": "#94a3b8",
    "stats": {
      "rawRows": 500,
      "uniqueFrequencies": 378,
      "sampledPoints": 117,
      "freqMinHz": 1.0,
      "freqMaxHz": 100000.0,
      "rsAt100kHzOhm": 0.3235,
      "minRsAbove100HzOhm": 0.2321,
      "minPhaseDeg": -21.03,
      "capacitanceAt1Hz_mF": 147365.688,
      "sourceFile": "Personal Research/Technical Writing/Organized_Experimental_Data/02_Figure7_SMHP_Compaction_Pressures_10mV/SMHP_5MPa_10mV_1Hz-100kHz_500steps.csv"
    },
    "points": [
      {
        "freqHz": 1.0,
        "zRealOhm": 0.791,
        "zImagOhm": -0.0011,
        "negZImagOhm": 0.0011,
        "zMagOhm": 0.791,
        "phaseDeg": -0.078
      },
      {
        "freqHz": 2.0,
        "zRealOhm": 0.7937,
        "zImagOhm": -0.0039,
        "negZImagOhm": 0.0039,
        "zMagOhm": 0.7937,
        "phaseDeg": -0.278
      },
      {
        "freqHz": 3.0,
        "zRealOhm": 0.7889,
        "zImagOhm": 0.0017,
        "negZImagOhm": -0.0017,
        "zMagOhm": 0.7889,
        "phaseDeg": 0.126
      },
      {
        "freqHz": 4.0,
        "zRealOhm": 0.7891,
        "zImagOhm": -0.0073,
        "negZImagOhm": 0.0073,
        "zMagOhm": 0.7891,
        "phaseDeg": -0.538
      },
      {
        "freqHz": 5.0,
        "zRealOhm": 0.7943,
        "zImagOhm": 0.0006,
        "negZImagOhm": -0.0006,
        "zMagOhm": 0.7944,
        "phaseDeg": 0.044
      },
      {
        "freqHz": 6.0,
        "zRealOhm": 0.7966,
        "zImagOhm": -0.0104,
        "negZImagOhm": 0.0104,
        "zMagOhm": 0.7967,
        "phaseDeg": -0.768
      },
      {
        "freqHz": 7.0,
        "zRealOhm": 0.7893,
        "zImagOhm": -0.0058,
        "negZImagOhm": 0.0058,
        "zMagOhm": 0.7895,
        "phaseDeg": -0.419
      },
      {
        "freqHz": 8.0,
        "zRealOhm": 0.7808,
        "zImagOhm": -0.0094,
        "negZImagOhm": 0.0094,
        "zMagOhm": 0.7809,
        "phaseDeg": -0.687
      },
      {
        "freqHz": 9.0,
        "zRealOhm": 0.7918,
        "zImagOhm": -0.0073,
        "negZImagOhm": 0.0073,
        "zMagOhm": 0.7919,
        "phaseDeg": -0.528
      },
      {
        "freqHz": 10.0,
        "zRealOhm": 0.7906,
        "zImagOhm": -0.0023,
        "negZImagOhm": 0.0023,
        "zMagOhm": 0.7906,
        "phaseDeg": -0.166
      },
      {
        "freqHz": 11.0,
        "zRealOhm": 0.7897,
        "zImagOhm": 0.0015,
        "negZImagOhm": -0.0015,
        "zMagOhm": 0.7897,
        "phaseDeg": 0.107
      },
      {
        "freqHz": 12.0,
        "zRealOhm": 0.7927,
        "zImagOhm": -0.0159,
        "negZImagOhm": 0.0159,
        "zMagOhm": 0.7929,
        "phaseDeg": -1.148
      },
      {
        "freqHz": 13.0,
        "zRealOhm": 0.7943,
        "zImagOhm": -0.012,
        "negZImagOhm": 0.012,
        "zMagOhm": 0.7943,
        "phaseDeg": -0.852
      },
      {
        "freqHz": 14.0,
        "zRealOhm": 0.7914,
        "zImagOhm": -0.0101,
        "negZImagOhm": 0.0101,
        "zMagOhm": 0.7914,
        "phaseDeg": -0.728
      },
      {
        "freqHz": 16.0,
        "zRealOhm": 0.7957,
        "zImagOhm": -0.0202,
        "negZImagOhm": 0.0202,
        "zMagOhm": 0.796,
        "phaseDeg": -1.445
      },
      {
        "freqHz": 17.0,
        "zRealOhm": 0.7832,
        "zImagOhm": -0.0067,
        "negZImagOhm": 0.0067,
        "zMagOhm": 0.7832,
        "phaseDeg": -0.487
      },
      {
        "freqHz": 19.0,
        "zRealOhm": 0.7785,
        "zImagOhm": -0.0266,
        "negZImagOhm": 0.0266,
        "zMagOhm": 0.7792,
        "phaseDeg": -1.957
      },
      {
        "freqHz": 20.0,
        "zRealOhm": 0.782,
        "zImagOhm": -0.0073,
        "negZImagOhm": 0.0073,
        "zMagOhm": 0.7821,
        "phaseDeg": -0.535
      },
      {
        "freqHz": 22.0,
        "zRealOhm": 0.7804,
        "zImagOhm": -0.0102,
        "negZImagOhm": 0.0102,
        "zMagOhm": 0.7806,
        "phaseDeg": -0.747
      },
      {
        "freqHz": 24.0,
        "zRealOhm": 0.7923,
        "zImagOhm": -0.0224,
        "negZImagOhm": 0.0224,
        "zMagOhm": 0.7928,
        "phaseDeg": -1.638
      },
      {
        "freqHz": 26.0,
        "zRealOhm": 0.7901,
        "zImagOhm": -0.0261,
        "negZImagOhm": 0.0261,
        "zMagOhm": 0.7906,
        "phaseDeg": -1.894
      },
      {
        "freqHz": 29.0,
        "zRealOhm": 0.7804,
        "zImagOhm": -0.0093,
        "negZImagOhm": 0.0093,
        "zMagOhm": 0.7805,
        "phaseDeg": -0.69
      },
      {
        "freqHz": 31.0,
        "zRealOhm": 0.7702,
        "zImagOhm": -0.0335,
        "negZImagOhm": 0.0335,
        "zMagOhm": 0.7709,
        "phaseDeg": -2.486
      },
      {
        "freqHz": 34.0,
        "zRealOhm": 0.7952,
        "zImagOhm": -0.0337,
        "negZImagOhm": 0.0337,
        "zMagOhm": 0.7959,
        "phaseDeg": -2.423
      },
      {
        "freqHz": 37.0,
        "zRealOhm": 0.8017,
        "zImagOhm": -0.0222,
        "negZImagOhm": 0.0222,
        "zMagOhm": 0.802,
        "phaseDeg": -1.584
      },
      {
        "freqHz": 40.0,
        "zRealOhm": 0.78,
        "zImagOhm": -0.0189,
        "negZImagOhm": 0.0189,
        "zMagOhm": 0.7802,
        "phaseDeg": -1.388
      },
      {
        "freqHz": 43.0,
        "zRealOhm": 0.7847,
        "zImagOhm": -0.0309,
        "negZImagOhm": 0.0309,
        "zMagOhm": 0.7853,
        "phaseDeg": -2.252
      },
      {
        "freqHz": 48.0,
        "zRealOhm": 0.7895,
        "zImagOhm": -0.0462,
        "negZImagOhm": 0.0462,
        "zMagOhm": 0.7909,
        "phaseDeg": -3.348
      },
      {
        "freqHz": 52.0,
        "zRealOhm": 0.7847,
        "zImagOhm": -0.0461,
        "negZImagOhm": 0.0461,
        "zMagOhm": 0.7861,
        "phaseDeg": -3.359
      },
      {
        "freqHz": 56.0,
        "zRealOhm": 0.7754,
        "zImagOhm": -0.0378,
        "negZImagOhm": 0.0378,
        "zMagOhm": 0.7763,
        "phaseDeg": -2.788
      },
      {
        "freqHz": 62.0,
        "zRealOhm": 0.7725,
        "zImagOhm": -0.0475,
        "negZImagOhm": 0.0475,
        "zMagOhm": 0.774,
        "phaseDeg": -3.521
      },
      {
        "freqHz": 68.0,
        "zRealOhm": 0.7709,
        "zImagOhm": -0.0538,
        "negZImagOhm": 0.0538,
        "zMagOhm": 0.7728,
        "phaseDeg": -3.99
      },
      {
        "freqHz": 73.0,
        "zRealOhm": 0.7714,
        "zImagOhm": -0.0433,
        "negZImagOhm": 0.0433,
        "zMagOhm": 0.7726,
        "phaseDeg": -3.212
      },
      {
        "freqHz": 80.0,
        "zRealOhm": 0.7543,
        "zImagOhm": -0.0519,
        "negZImagOhm": 0.0519,
        "zMagOhm": 0.756,
        "phaseDeg": -3.934
      },
      {
        "freqHz": 87.0,
        "zRealOhm": 0.7678,
        "zImagOhm": -0.0624,
        "negZImagOhm": 0.0624,
        "zMagOhm": 0.7703,
        "phaseDeg": -4.649
      },
      {
        "freqHz": 94.0,
        "zRealOhm": 0.7736,
        "zImagOhm": -0.0568,
        "negZImagOhm": 0.0568,
        "zMagOhm": 0.7756,
        "phaseDeg": -4.2
      },
      {
        "freqHz": 103.0,
        "zRealOhm": 0.7695,
        "zImagOhm": -0.0627,
        "negZImagOhm": 0.0627,
        "zMagOhm": 0.7721,
        "phaseDeg": -4.657
      },
      {
        "freqHz": 113.0,
        "zRealOhm": 0.7585,
        "zImagOhm": -0.0634,
        "negZImagOhm": 0.0634,
        "zMagOhm": 0.7611,
        "phaseDeg": -4.778
      },
      {
        "freqHz": 124.0,
        "zRealOhm": 0.7602,
        "zImagOhm": -0.081,
        "negZImagOhm": 0.081,
        "zMagOhm": 0.7645,
        "phaseDeg": -6.083
      },
      {
        "freqHz": 133.0,
        "zRealOhm": 0.7435,
        "zImagOhm": -0.0812,
        "negZImagOhm": 0.0812,
        "zMagOhm": 0.7479,
        "phaseDeg": -6.236
      },
      {
        "freqHz": 145.0,
        "zRealOhm": 0.7646,
        "zImagOhm": -0.0773,
        "negZImagOhm": 0.0773,
        "zMagOhm": 0.7685,
        "phaseDeg": -5.772
      },
      {
        "freqHz": 160.0,
        "zRealOhm": 0.7468,
        "zImagOhm": -0.0862,
        "negZImagOhm": 0.0862,
        "zMagOhm": 0.7517,
        "phaseDeg": -6.582
      },
      {
        "freqHz": 175.0,
        "zRealOhm": 0.739,
        "zImagOhm": -0.0911,
        "negZImagOhm": 0.0911,
        "zMagOhm": 0.7446,
        "phaseDeg": -7.031
      },
      {
        "freqHz": 188.0,
        "zRealOhm": 0.7417,
        "zImagOhm": -0.1138,
        "negZImagOhm": 0.1138,
        "zMagOhm": 0.7503,
        "phaseDeg": -8.727
      },
      {
        "freqHz": 206.0,
        "zRealOhm": 0.7276,
        "zImagOhm": -0.0998,
        "negZImagOhm": 0.0998,
        "zMagOhm": 0.7344,
        "phaseDeg": -7.811
      },
      {
        "freqHz": 226.0,
        "zRealOhm": 0.7051,
        "zImagOhm": -0.0972,
        "negZImagOhm": 0.0972,
        "zMagOhm": 0.7117,
        "phaseDeg": -7.85
      },
      {
        "freqHz": 242.0,
        "zRealOhm": 0.7298,
        "zImagOhm": -0.1289,
        "negZImagOhm": 0.1289,
        "zMagOhm": 0.7411,
        "phaseDeg": -10.015
      },
      {
        "freqHz": 265.0,
        "zRealOhm": 0.7256,
        "zImagOhm": -0.1165,
        "negZImagOhm": 0.1165,
        "zMagOhm": 0.7349,
        "phaseDeg": -9.119
      },
      {
        "freqHz": 291.0,
        "zRealOhm": 0.706,
        "zImagOhm": -0.1397,
        "negZImagOhm": 0.1397,
        "zMagOhm": 0.7197,
        "phaseDeg": -11.193
      },
      {
        "freqHz": 319.0,
        "zRealOhm": 0.6928,
        "zImagOhm": -0.1403,
        "negZImagOhm": 0.1403,
        "zMagOhm": 0.7069,
        "phaseDeg": -11.448
      },
      {
        "freqHz": 342.0,
        "zRealOhm": 0.6902,
        "zImagOhm": -0.1335,
        "negZImagOhm": 0.1335,
        "zMagOhm": 0.703,
        "phaseDeg": -10.95
      },
      {
        "freqHz": 375.0,
        "zRealOhm": 0.704,
        "zImagOhm": -0.1609,
        "negZImagOhm": 0.1609,
        "zMagOhm": 0.7222,
        "phaseDeg": -12.876
      },
      {
        "freqHz": 412.0,
        "zRealOhm": 0.6626,
        "zImagOhm": -0.1494,
        "negZImagOhm": 0.1494,
        "zMagOhm": 0.6793,
        "phaseDeg": -12.707
      },
      {
        "freqHz": 441.0,
        "zRealOhm": 0.6632,
        "zImagOhm": -0.1761,
        "negZImagOhm": 0.1761,
        "zMagOhm": 0.6862,
        "phaseDeg": -14.875
      },
      {
        "freqHz": 484.0,
        "zRealOhm": 0.6484,
        "zImagOhm": -0.1622,
        "negZImagOhm": 0.1622,
        "zMagOhm": 0.6684,
        "phaseDeg": -14.046
      },
      {
        "freqHz": 531.0,
        "zRealOhm": 0.6441,
        "zImagOhm": -0.1743,
        "negZImagOhm": 0.1743,
        "zMagOhm": 0.6673,
        "phaseDeg": -15.14
      },
      {
        "freqHz": 582.0,
        "zRealOhm": 0.6271,
        "zImagOhm": -0.1742,
        "negZImagOhm": 0.1742,
        "zMagOhm": 0.6509,
        "phaseDeg": -15.523
      },
      {
        "freqHz": 624.0,
        "zRealOhm": 0.603,
        "zImagOhm": -0.1736,
        "negZImagOhm": 0.1736,
        "zMagOhm": 0.6275,
        "phaseDeg": -16.061
      },
      {
        "freqHz": 684.0,
        "zRealOhm": 0.5926,
        "zImagOhm": -0.1871,
        "negZImagOhm": 0.1871,
        "zMagOhm": 0.6215,
        "phaseDeg": -17.524
      },
      {
        "freqHz": 751.0,
        "zRealOhm": 0.5839,
        "zImagOhm": -0.1918,
        "negZImagOhm": 0.1918,
        "zMagOhm": 0.6146,
        "phaseDeg": -18.181
      },
      {
        "freqHz": 805.0,
        "zRealOhm": 0.5689,
        "zImagOhm": -0.1853,
        "negZImagOhm": 0.1853,
        "zMagOhm": 0.5983,
        "phaseDeg": -18.037
      },
      {
        "freqHz": 882.0,
        "zRealOhm": 0.5446,
        "zImagOhm": -0.1868,
        "negZImagOhm": 0.1868,
        "zMagOhm": 0.5757,
        "phaseDeg": -18.93
      },
      {
        "freqHz": 968.0,
        "zRealOhm": 0.5466,
        "zImagOhm": -0.1743,
        "negZImagOhm": 0.1743,
        "zMagOhm": 0.5737,
        "phaseDeg": -17.69
      },
      {
        "freqHz": 1061.0,
        "zRealOhm": 0.528,
        "zImagOhm": -0.1941,
        "negZImagOhm": 0.1941,
        "zMagOhm": 0.5625,
        "phaseDeg": -20.185
      },
      {
        "freqHz": 1137.0,
        "zRealOhm": 0.5116,
        "zImagOhm": -0.188,
        "negZImagOhm": 0.188,
        "zMagOhm": 0.545,
        "phaseDeg": -20.178
      },
      {
        "freqHz": 1247.0,
        "zRealOhm": 0.5111,
        "zImagOhm": -0.1681,
        "negZImagOhm": 0.1681,
        "zMagOhm": 0.538,
        "phaseDeg": -18.204
      },
      {
        "freqHz": 1368.0,
        "zRealOhm": 0.4936,
        "zImagOhm": -0.1712,
        "negZImagOhm": 0.1712,
        "zMagOhm": 0.5225,
        "phaseDeg": -19.131
      },
      {
        "freqHz": 1500.0,
        "zRealOhm": 0.4799,
        "zImagOhm": -0.1662,
        "negZImagOhm": 0.1662,
        "zMagOhm": 0.5079,
        "phaseDeg": -19.099
      },
      {
        "freqHz": 1608.0,
        "zRealOhm": 0.4651,
        "zImagOhm": -0.1789,
        "negZImagOhm": 0.1789,
        "zMagOhm": 0.4983,
        "phaseDeg": -21.034
      },
      {
        "freqHz": 1763.0,
        "zRealOhm": 0.4759,
        "zImagOhm": -0.1477,
        "negZImagOhm": 0.1477,
        "zMagOhm": 0.4983,
        "phaseDeg": -17.244
      },
      {
        "freqHz": 1934.0,
        "zRealOhm": 0.4516,
        "zImagOhm": -0.1455,
        "negZImagOhm": 0.1455,
        "zMagOhm": 0.4745,
        "phaseDeg": -17.861
      },
      {
        "freqHz": 2073.0,
        "zRealOhm": 0.4394,
        "zImagOhm": -0.1418,
        "negZImagOhm": 0.1418,
        "zMagOhm": 0.4617,
        "phaseDeg": -17.89
      },
      {
        "freqHz": 2273.0,
        "zRealOhm": 0.4385,
        "zImagOhm": -0.1524,
        "negZImagOhm": 0.1524,
        "zMagOhm": 0.4643,
        "phaseDeg": -19.161
      },
      {
        "freqHz": 2493.0,
        "zRealOhm": 0.4354,
        "zImagOhm": -0.1287,
        "negZImagOhm": 0.1287,
        "zMagOhm": 0.454,
        "phaseDeg": -16.474
      },
      {
        "freqHz": 2734.0,
        "zRealOhm": 0.429,
        "zImagOhm": -0.132,
        "negZImagOhm": 0.132,
        "zMagOhm": 0.4489,
        "phaseDeg": -17.098
      },
      {
        "freqHz": 2930.0,
        "zRealOhm": 0.4116,
        "zImagOhm": -0.138,
        "negZImagOhm": 0.138,
        "zMagOhm": 0.4341,
        "phaseDeg": -18.538
      },
      {
        "freqHz": 3213.0,
        "zRealOhm": 0.4047,
        "zImagOhm": -0.1336,
        "negZImagOhm": 0.1336,
        "zMagOhm": 0.4262,
        "phaseDeg": -18.263
      },
      {
        "freqHz": 3524.0,
        "zRealOhm": 0.3703,
        "zImagOhm": -0.136,
        "negZImagOhm": 0.136,
        "zMagOhm": 0.3945,
        "phaseDeg": -20.172
      },
      {
        "freqHz": 3777.0,
        "zRealOhm": 0.3897,
        "zImagOhm": -0.1291,
        "negZImagOhm": 0.1291,
        "zMagOhm": 0.4105,
        "phaseDeg": -18.326
      },
      {
        "freqHz": 4142.0,
        "zRealOhm": 0.3873,
        "zImagOhm": -0.1077,
        "negZImagOhm": 0.1077,
        "zMagOhm": 0.402,
        "phaseDeg": -15.534
      },
      {
        "freqHz": 4542.0,
        "zRealOhm": 0.3678,
        "zImagOhm": -0.0885,
        "negZImagOhm": 0.0885,
        "zMagOhm": 0.3783,
        "phaseDeg": -13.53
      },
      {
        "freqHz": 4981.0,
        "zRealOhm": 0.3843,
        "zImagOhm": -0.0892,
        "negZImagOhm": 0.0892,
        "zMagOhm": 0.3945,
        "phaseDeg": -13.064
      },
      {
        "freqHz": 5338.0,
        "zRealOhm": 0.3512,
        "zImagOhm": -0.0846,
        "negZImagOhm": 0.0846,
        "zMagOhm": 0.3613,
        "phaseDeg": -13.536
      },
      {
        "freqHz": 5855.0,
        "zRealOhm": 0.3578,
        "zImagOhm": -0.0866,
        "negZImagOhm": 0.0866,
        "zMagOhm": 0.3681,
        "phaseDeg": -13.603
      },
      {
        "freqHz": 6421.0,
        "zRealOhm": 0.3568,
        "zImagOhm": -0.0992,
        "negZImagOhm": 0.0992,
        "zMagOhm": 0.3704,
        "phaseDeg": -15.532
      },
      {
        "freqHz": 7041.0,
        "zRealOhm": 0.3454,
        "zImagOhm": -0.0877,
        "negZImagOhm": 0.0877,
        "zMagOhm": 0.3564,
        "phaseDeg": -14.251
      },
      {
        "freqHz": 7546.0,
        "zRealOhm": 0.3567,
        "zImagOhm": -0.0656,
        "negZImagOhm": 0.0656,
        "zMagOhm": 0.3627,
        "phaseDeg": -10.416
      },
      {
        "freqHz": 8276.0,
        "zRealOhm": 0.3404,
        "zImagOhm": -0.0532,
        "negZImagOhm": 0.0532,
        "zMagOhm": 0.3445,
        "phaseDeg": -8.878
      },
      {
        "freqHz": 9076.0,
        "zRealOhm": 0.3393,
        "zImagOhm": -0.0715,
        "negZImagOhm": 0.0715,
        "zMagOhm": 0.3467,
        "phaseDeg": -11.9
      },
      {
        "freqHz": 9726.0,
        "zRealOhm": 0.3393,
        "zImagOhm": -0.0499,
        "negZImagOhm": 0.0499,
        "zMagOhm": 0.343,
        "phaseDeg": -8.369
      },
      {
        "freqHz": 10667.0,
        "zRealOhm": 0.3247,
        "zImagOhm": -0.0537,
        "negZImagOhm": 0.0537,
        "zMagOhm": 0.3291,
        "phaseDeg": -9.397
      },
      {
        "freqHz": 11698.0,
        "zRealOhm": 0.3099,
        "zImagOhm": -0.0686,
        "negZImagOhm": 0.0686,
        "zMagOhm": 0.3174,
        "phaseDeg": -12.486
      },
      {
        "freqHz": 12829.0,
        "zRealOhm": 0.3169,
        "zImagOhm": -0.029,
        "negZImagOhm": 0.029,
        "zMagOhm": 0.3182,
        "phaseDeg": -5.23
      },
      {
        "freqHz": 13749.0,
        "zRealOhm": 0.3121,
        "zImagOhm": -0.0251,
        "negZImagOhm": 0.0251,
        "zMagOhm": 0.3132,
        "phaseDeg": -4.603
      },
      {
        "freqHz": 15078.0,
        "zRealOhm": 0.3244,
        "zImagOhm": -0.0276,
        "negZImagOhm": 0.0276,
        "zMagOhm": 0.3256,
        "phaseDeg": -4.855
      },
      {
        "freqHz": 16536.0,
        "zRealOhm": 0.3171,
        "zImagOhm": -0.0231,
        "negZImagOhm": 0.0231,
        "zMagOhm": 0.3179,
        "phaseDeg": -4.173
      },
      {
        "freqHz": 18134.0,
        "zRealOhm": 0.2856,
        "zImagOhm": -0.0349,
        "negZImagOhm": 0.0349,
        "zMagOhm": 0.2878,
        "phaseDeg": -6.974
      },
      {
        "freqHz": 19434.0,
        "zRealOhm": 0.3169,
        "zImagOhm": 0.0077,
        "negZImagOhm": -0.0077,
        "zMagOhm": 0.317,
        "phaseDeg": 1.397
      },
      {
        "freqHz": 21313.0,
        "zRealOhm": 0.2873,
        "zImagOhm": -0.0146,
        "negZImagOhm": 0.0146,
        "zMagOhm": 0.2877,
        "phaseDeg": -2.915
      },
      {
        "freqHz": 23374.0,
        "zRealOhm": 0.3163,
        "zImagOhm": 0.0227,
        "negZImagOhm": -0.0227,
        "zMagOhm": 0.3171,
        "phaseDeg": 4.111
      },
      {
        "freqHz": 25049.0,
        "zRealOhm": 0.3077,
        "zImagOhm": -0.0014,
        "negZImagOhm": 0.0014,
        "zMagOhm": 0.3077,
        "phaseDeg": -0.26
      },
      {
        "freqHz": 27471.0,
        "zRealOhm": 0.2641,
        "zImagOhm": 0.0231,
        "negZImagOhm": -0.0231,
        "zMagOhm": 0.2651,
        "phaseDeg": 4.988
      },
      {
        "freqHz": 30127.0,
        "zRealOhm": 0.2538,
        "zImagOhm": 0.0723,
        "negZImagOhm": -0.0723,
        "zMagOhm": 0.2639,
        "phaseDeg": 15.905
      },
      {
        "freqHz": 33039.0,
        "zRealOhm": 0.3238,
        "zImagOhm": -0.0183,
        "negZImagOhm": 0.0183,
        "zMagOhm": 0.3243,
        "phaseDeg": -3.241
      },
      {
        "freqHz": 35407.0,
        "zRealOhm": 0.3516,
        "zImagOhm": 0.0527,
        "negZImagOhm": -0.0527,
        "zMagOhm": 0.3556,
        "phaseDeg": 8.526
      },
      {
        "freqHz": 38830.0,
        "zRealOhm": 0.2696,
        "zImagOhm": 0.0979,
        "negZImagOhm": -0.0979,
        "zMagOhm": 0.2868,
        "phaseDeg": 19.954
      },
      {
        "freqHz": 42585.0,
        "zRealOhm": 0.2321,
        "zImagOhm": 0.0806,
        "negZImagOhm": -0.0806,
        "zMagOhm": 0.2457,
        "phaseDeg": 19.138
      },
      {
        "freqHz": 45637.0,
        "zRealOhm": 0.2514,
        "zImagOhm": 0.1171,
        "negZImagOhm": -0.1171,
        "zMagOhm": 0.2774,
        "phaseDeg": 24.972
      },
      {
        "freqHz": 50049.0,
        "zRealOhm": 0.2899,
        "zImagOhm": 0.1316,
        "negZImagOhm": -0.1316,
        "zMagOhm": 0.3184,
        "phaseDeg": 24.425
      },
      {
        "freqHz": 54888.0,
        "zRealOhm": 0.2633,
        "zImagOhm": 0.1776,
        "negZImagOhm": -0.1776,
        "zMagOhm": 0.3176,
        "phaseDeg": 33.994
      },
      {
        "freqHz": 60194.0,
        "zRealOhm": 0.2858,
        "zImagOhm": 0.1076,
        "negZImagOhm": -0.1076,
        "zMagOhm": 0.3054,
        "phaseDeg": 20.633
      },
      {
        "freqHz": 64508.0,
        "zRealOhm": 0.2745,
        "zImagOhm": 0.1366,
        "negZImagOhm": -0.1366,
        "zMagOhm": 0.3066,
        "phaseDeg": 26.466
      },
      {
        "freqHz": 70745.0,
        "zRealOhm": 0.2575,
        "zImagOhm": 0.1415,
        "negZImagOhm": -0.1415,
        "zMagOhm": 0.2938,
        "phaseDeg": 28.781
      },
      {
        "freqHz": 77585.0,
        "zRealOhm": 0.2953,
        "zImagOhm": 0.1028,
        "negZImagOhm": -0.1028,
        "zMagOhm": 0.3126,
        "phaseDeg": 19.188
      },
      {
        "freqHz": 85086.0,
        "zRealOhm": 0.2364,
        "zImagOhm": 0.1562,
        "negZImagOhm": -0.1562,
        "zMagOhm": 0.2834,
        "phaseDeg": 33.449
      },
      {
        "freqHz": 91184.0,
        "zRealOhm": 0.2479,
        "zImagOhm": 0.2518,
        "negZImagOhm": -0.2518,
        "zMagOhm": 0.3533,
        "phaseDeg": 45.447
      },
      {
        "freqHz": 100000.0,
        "zRealOhm": 0.3235,
        "zImagOhm": 0.2226,
        "negZImagOhm": -0.2226,
        "zMagOhm": 0.3927,
        "phaseDeg": 34.534
      }
    ]
  },
  {
    "id": "smhp-7mpa",
    "label": "SMHP 7 MPa",
    "collector": "SS Mesh",
    "method": "Hot-Pressed",
    "acAmplitudeMv": 10,
    "pressureMpa": 7,
    "color": "#38bdf8",
    "stats": {
      "rawRows": 500,
      "uniqueFrequencies": 378,
      "sampledPoints": 117,
      "freqMinHz": 1.0,
      "freqMaxHz": 100000.0,
      "rsAt100kHzOhm": 0.295,
      "minRsAbove100HzOhm": 0.201,
      "minPhaseDeg": -82.89,
      "capacitanceAt1Hz_mF": 0.501,
      "sourceFile": "Personal Research/Technical Writing/Organized_Experimental_Data/02_Figure7_SMHP_Compaction_Pressures_10mV/SMHP_7MPa_10mV_1Hz-100kHz_500steps.csv"
    },
    "points": [
      {
        "freqHz": 1.0,
        "zRealOhm": 39.495,
        "zImagOhm": -317.517,
        "negZImagOhm": 317.517,
        "zMagOhm": 320.372,
        "phaseDeg": -82.891
      },
      {
        "freqHz": 2.0,
        "zRealOhm": 24.489,
        "zImagOhm": -178.14,
        "negZImagOhm": 178.14,
        "zMagOhm": 179.939,
        "phaseDeg": -82.132
      },
      {
        "freqHz": 3.0,
        "zRealOhm": 17.976,
        "zImagOhm": -121.638,
        "negZImagOhm": 121.638,
        "zMagOhm": 122.852,
        "phaseDeg": -81.503
      },
      {
        "freqHz": 4.0,
        "zRealOhm": 14.396,
        "zImagOhm": -95.364,
        "negZImagOhm": 95.364,
        "zMagOhm": 96.511,
        "phaseDeg": -81.43
      },
      {
        "freqHz": 5.0,
        "zRealOhm": 11.657,
        "zImagOhm": -76.957,
        "negZImagOhm": 76.957,
        "zMagOhm": 77.827,
        "phaseDeg": -81.413
      },
      {
        "freqHz": 6.0,
        "zRealOhm": 9.654,
        "zImagOhm": -64.675,
        "negZImagOhm": 64.675,
        "zMagOhm": 65.388,
        "phaseDeg": -81.488
      },
      {
        "freqHz": 7.0,
        "zRealOhm": 8.7335,
        "zImagOhm": -56.7835,
        "negZImagOhm": 56.7835,
        "zMagOhm": 57.4495,
        "phaseDeg": -81.257
      },
      {
        "freqHz": 8.0,
        "zRealOhm": 7.597,
        "zImagOhm": -49.957,
        "negZImagOhm": 49.957,
        "zMagOhm": 50.535,
        "phaseDeg": -81.379
      },
      {
        "freqHz": 9.0,
        "zRealOhm": 6.9195,
        "zImagOhm": -45.272,
        "negZImagOhm": 45.272,
        "zMagOhm": 45.8,
        "phaseDeg": -81.326
      },
      {
        "freqHz": 10.0,
        "zRealOhm": 6.319,
        "zImagOhm": -40.951,
        "negZImagOhm": 40.951,
        "zMagOhm": 41.4355,
        "phaseDeg": -81.226
      },
      {
        "freqHz": 11.0,
        "zRealOhm": 5.8165,
        "zImagOhm": -37.719,
        "negZImagOhm": 37.719,
        "zMagOhm": 38.164,
        "phaseDeg": -81.228
      },
      {
        "freqHz": 12.0,
        "zRealOhm": 5.5215,
        "zImagOhm": -34.7045,
        "negZImagOhm": 34.7045,
        "zMagOhm": 35.1415,
        "phaseDeg": -80.958
      },
      {
        "freqHz": 13.0,
        "zRealOhm": 5.135,
        "zImagOhm": -32.181,
        "negZImagOhm": 32.181,
        "zMagOhm": 32.583,
        "phaseDeg": -80.951
      },
      {
        "freqHz": 14.0,
        "zRealOhm": 4.772,
        "zImagOhm": -30.215,
        "negZImagOhm": 30.215,
        "zMagOhm": 30.602,
        "phaseDeg": -81.036
      },
      {
        "freqHz": 16.0,
        "zRealOhm": 4.333,
        "zImagOhm": -26.7655,
        "negZImagOhm": 26.7655,
        "zMagOhm": 27.114,
        "phaseDeg": -80.804
      },
      {
        "freqHz": 17.0,
        "zRealOhm": 4.171,
        "zImagOhm": -25.281,
        "negZImagOhm": 25.281,
        "zMagOhm": 25.615,
        "phaseDeg": -80.669
      },
      {
        "freqHz": 19.0,
        "zRealOhm": 3.7385,
        "zImagOhm": -22.872,
        "negZImagOhm": 22.872,
        "zMagOhm": 23.1755,
        "phaseDeg": -80.717
      },
      {
        "freqHz": 20.0,
        "zRealOhm": 3.6685,
        "zImagOhm": -21.7675,
        "negZImagOhm": 21.7675,
        "zMagOhm": 22.075,
        "phaseDeg": -80.434
      },
      {
        "freqHz": 22.0,
        "zRealOhm": 3.3575,
        "zImagOhm": -20.009,
        "negZImagOhm": 20.009,
        "zMagOhm": 20.2885,
        "phaseDeg": -80.476
      },
      {
        "freqHz": 24.0,
        "zRealOhm": 3.1695,
        "zImagOhm": -18.4905,
        "negZImagOhm": 18.4905,
        "zMagOhm": 18.76,
        "phaseDeg": -80.273
      },
      {
        "freqHz": 26.0,
        "zRealOhm": 2.957,
        "zImagOhm": -17.248,
        "negZImagOhm": 17.248,
        "zMagOhm": 17.5,
        "phaseDeg": -80.272
      },
      {
        "freqHz": 29.0,
        "zRealOhm": 2.735,
        "zImagOhm": -15.541,
        "negZImagOhm": 15.541,
        "zMagOhm": 15.78,
        "phaseDeg": -80.019
      },
      {
        "freqHz": 31.0,
        "zRealOhm": 2.5825,
        "zImagOhm": -14.666,
        "negZImagOhm": 14.666,
        "zMagOhm": 14.892,
        "phaseDeg": -80.014
      },
      {
        "freqHz": 34.0,
        "zRealOhm": 2.4325,
        "zImagOhm": -13.474,
        "negZImagOhm": 13.474,
        "zMagOhm": 13.6915,
        "phaseDeg": -79.768
      },
      {
        "freqHz": 37.0,
        "zRealOhm": 2.28,
        "zImagOhm": -12.458,
        "negZImagOhm": 12.458,
        "zMagOhm": 12.665,
        "phaseDeg": -79.627
      },
      {
        "freqHz": 40.0,
        "zRealOhm": 2.171,
        "zImagOhm": -11.645,
        "negZImagOhm": 11.645,
        "zMagOhm": 11.845,
        "phaseDeg": -79.44
      },
      {
        "freqHz": 43.0,
        "zRealOhm": 2.09,
        "zImagOhm": -10.91,
        "negZImagOhm": 10.91,
        "zMagOhm": 11.109,
        "phaseDeg": -79.156
      },
      {
        "freqHz": 48.0,
        "zRealOhm": 1.932,
        "zImagOhm": -9.873,
        "negZImagOhm": 9.873,
        "zMagOhm": 10.061,
        "phaseDeg": -78.926
      },
      {
        "freqHz": 52.0,
        "zRealOhm": 1.84,
        "zImagOhm": -9.177,
        "negZImagOhm": 9.177,
        "zMagOhm": 9.359,
        "phaseDeg": -78.662
      },
      {
        "freqHz": 56.0,
        "zRealOhm": 1.743,
        "zImagOhm": -8.594,
        "negZImagOhm": 8.594,
        "zMagOhm": 8.769,
        "phaseDeg": -78.538
      },
      {
        "freqHz": 62.0,
        "zRealOhm": 1.645,
        "zImagOhm": -7.827,
        "negZImagOhm": 7.827,
        "zMagOhm": 7.998,
        "phaseDeg": -78.133
      },
      {
        "freqHz": 68.0,
        "zRealOhm": 1.525,
        "zImagOhm": -7.223,
        "negZImagOhm": 7.223,
        "zMagOhm": 7.382,
        "phaseDeg": -78.075
      },
      {
        "freqHz": 73.0,
        "zRealOhm": 1.467,
        "zImagOhm": -6.775,
        "negZImagOhm": 6.775,
        "zMagOhm": 6.932,
        "phaseDeg": -77.779
      },
      {
        "freqHz": 80.0,
        "zRealOhm": 1.395,
        "zImagOhm": -6.231,
        "negZImagOhm": 6.231,
        "zMagOhm": 6.385,
        "phaseDeg": -77.384
      },
      {
        "freqHz": 87.0,
        "zRealOhm": 1.332,
        "zImagOhm": -5.804,
        "negZImagOhm": 5.804,
        "zMagOhm": 5.955,
        "phaseDeg": -77.074
      },
      {
        "freqHz": 94.0,
        "zRealOhm": 1.281,
        "zImagOhm": -5.425,
        "negZImagOhm": 5.425,
        "zMagOhm": 5.574,
        "phaseDeg": -76.718
      },
      {
        "freqHz": 103.0,
        "zRealOhm": 1.197,
        "zImagOhm": -4.979,
        "negZImagOhm": 4.979,
        "zMagOhm": 5.121,
        "phaseDeg": -76.48
      },
      {
        "freqHz": 113.0,
        "zRealOhm": 1.149,
        "zImagOhm": -4.607,
        "negZImagOhm": 4.607,
        "zMagOhm": 4.748,
        "phaseDeg": -75.999
      },
      {
        "freqHz": 124.0,
        "zRealOhm": 1.092,
        "zImagOhm": -4.248,
        "negZImagOhm": 4.248,
        "zMagOhm": 4.386,
        "phaseDeg": -75.581
      },
      {
        "freqHz": 133.0,
        "zRealOhm": 1.057,
        "zImagOhm": -3.98,
        "negZImagOhm": 3.98,
        "zMagOhm": 4.118,
        "phaseDeg": -75.125
      },
      {
        "freqHz": 145.0,
        "zRealOhm": 1.019,
        "zImagOhm": -3.691,
        "negZImagOhm": 3.691,
        "zMagOhm": 3.829,
        "phaseDeg": -74.572
      },
      {
        "freqHz": 160.0,
        "zRealOhm": 0.968,
        "zImagOhm": -3.383,
        "negZImagOhm": 3.383,
        "zMagOhm": 3.519,
        "phaseDeg": -74.039
      },
      {
        "freqHz": 175.0,
        "zRealOhm": 0.913,
        "zImagOhm": -3.129,
        "negZImagOhm": 3.129,
        "zMagOhm": 3.259,
        "phaseDeg": -73.737
      },
      {
        "freqHz": 188.0,
        "zRealOhm": 0.882,
        "zImagOhm": -2.937,
        "negZImagOhm": 2.937,
        "zMagOhm": 3.067,
        "phaseDeg": -73.291
      },
      {
        "freqHz": 206.0,
        "zRealOhm": 0.836,
        "zImagOhm": -2.732,
        "negZImagOhm": 2.732,
        "zMagOhm": 2.857,
        "phaseDeg": -72.977
      },
      {
        "freqHz": 226.0,
        "zRealOhm": 0.813,
        "zImagOhm": -2.506,
        "negZImagOhm": 2.506,
        "zMagOhm": 2.635,
        "phaseDeg": -72.033
      },
      {
        "freqHz": 242.0,
        "zRealOhm": 0.781,
        "zImagOhm": -2.367,
        "negZImagOhm": 2.367,
        "zMagOhm": 2.493,
        "phaseDeg": -71.728
      },
      {
        "freqHz": 265.0,
        "zRealOhm": 0.754,
        "zImagOhm": -2.178,
        "negZImagOhm": 2.178,
        "zMagOhm": 2.305,
        "phaseDeg": -70.902
      },
      {
        "freqHz": 291.0,
        "zRealOhm": 0.739,
        "zImagOhm": -2.013,
        "negZImagOhm": 2.013,
        "zMagOhm": 2.144,
        "phaseDeg": -69.84
      },
      {
        "freqHz": 319.0,
        "zRealOhm": 0.692,
        "zImagOhm": -1.851,
        "negZImagOhm": 1.851,
        "zMagOhm": 1.977,
        "phaseDeg": -69.496
      },
      {
        "freqHz": 342.0,
        "zRealOhm": 0.675,
        "zImagOhm": -1.755,
        "negZImagOhm": 1.755,
        "zMagOhm": 1.881,
        "phaseDeg": -68.968
      },
      {
        "freqHz": 375.0,
        "zRealOhm": 0.633,
        "zImagOhm": -1.611,
        "negZImagOhm": 1.611,
        "zMagOhm": 1.731,
        "phaseDeg": -68.545
      },
      {
        "freqHz": 412.0,
        "zRealOhm": 0.627,
        "zImagOhm": -1.477,
        "negZImagOhm": 1.477,
        "zMagOhm": 1.605,
        "phaseDeg": -67.01
      },
      {
        "freqHz": 441.0,
        "zRealOhm": 0.609,
        "zImagOhm": -1.402,
        "negZImagOhm": 1.402,
        "zMagOhm": 1.529,
        "phaseDeg": -66.51
      },
      {
        "freqHz": 484.0,
        "zRealOhm": 0.595,
        "zImagOhm": -1.286,
        "negZImagOhm": 1.286,
        "zMagOhm": 1.417,
        "phaseDeg": -65.154
      },
      {
        "freqHz": 531.0,
        "zRealOhm": 0.571,
        "zImagOhm": -1.201,
        "negZImagOhm": 1.201,
        "zMagOhm": 1.33,
        "phaseDeg": -64.579
      },
      {
        "freqHz": 582.0,
        "zRealOhm": 0.542,
        "zImagOhm": -1.107,
        "negZImagOhm": 1.107,
        "zMagOhm": 1.232,
        "phaseDeg": -63.921
      },
      {
        "freqHz": 624.0,
        "zRealOhm": 0.533,
        "zImagOhm": -1.053,
        "negZImagOhm": 1.053,
        "zMagOhm": 1.18,
        "phaseDeg": -63.165
      },
      {
        "freqHz": 684.0,
        "zRealOhm": 0.506,
        "zImagOhm": -0.964,
        "negZImagOhm": 0.964,
        "zMagOhm": 1.088,
        "phaseDeg": -62.28
      },
      {
        "freqHz": 751.0,
        "zRealOhm": 0.504,
        "zImagOhm": -0.891,
        "negZImagOhm": 0.891,
        "zMagOhm": 1.024,
        "phaseDeg": -60.494
      },
      {
        "freqHz": 805.0,
        "zRealOhm": 0.491,
        "zImagOhm": -0.837,
        "negZImagOhm": 0.837,
        "zMagOhm": 0.97,
        "phaseDeg": -59.568
      },
      {
        "freqHz": 882.0,
        "zRealOhm": 0.49,
        "zImagOhm": -0.78,
        "negZImagOhm": 0.78,
        "zMagOhm": 0.922,
        "phaseDeg": -57.876
      },
      {
        "freqHz": 968.0,
        "zRealOhm": 0.456,
        "zImagOhm": -0.711,
        "negZImagOhm": 0.711,
        "zMagOhm": 0.845,
        "phaseDeg": -57.326
      },
      {
        "freqHz": 1061.0,
        "zRealOhm": 0.456,
        "zImagOhm": -0.654,
        "negZImagOhm": 0.654,
        "zMagOhm": 0.797,
        "phaseDeg": -55.111
      },
      {
        "freqHz": 1137.0,
        "zRealOhm": 0.465,
        "zImagOhm": -0.633,
        "negZImagOhm": 0.633,
        "zMagOhm": 0.786,
        "phaseDeg": -53.708
      },
      {
        "freqHz": 1247.0,
        "zRealOhm": 0.442,
        "zImagOhm": -0.574,
        "negZImagOhm": 0.574,
        "zMagOhm": 0.725,
        "phaseDeg": -52.403
      },
      {
        "freqHz": 1368.0,
        "zRealOhm": 0.418,
        "zImagOhm": -0.53,
        "negZImagOhm": 0.53,
        "zMagOhm": 0.675,
        "phaseDeg": -51.711
      },
      {
        "freqHz": 1500.0,
        "zRealOhm": 0.415,
        "zImagOhm": -0.498,
        "negZImagOhm": 0.498,
        "zMagOhm": 0.648,
        "phaseDeg": -50.241
      },
      {
        "freqHz": 1608.0,
        "zRealOhm": 0.409,
        "zImagOhm": -0.467,
        "negZImagOhm": 0.467,
        "zMagOhm": 0.621,
        "phaseDeg": -48.798
      },
      {
        "freqHz": 1763.0,
        "zRealOhm": 0.39,
        "zImagOhm": -0.438,
        "negZImagOhm": 0.438,
        "zMagOhm": 0.587,
        "phaseDeg": -48.334
      },
      {
        "freqHz": 1934.0,
        "zRealOhm": 0.382,
        "zImagOhm": -0.409,
        "negZImagOhm": 0.409,
        "zMagOhm": 0.56,
        "phaseDeg": -46.996
      },
      {
        "freqHz": 2073.0,
        "zRealOhm": 0.382,
        "zImagOhm": -0.39,
        "negZImagOhm": 0.39,
        "zMagOhm": 0.546,
        "phaseDeg": -45.616
      },
      {
        "freqHz": 2273.0,
        "zRealOhm": 0.378,
        "zImagOhm": -0.356,
        "negZImagOhm": 0.356,
        "zMagOhm": 0.519,
        "phaseDeg": -43.258
      },
      {
        "freqHz": 2493.0,
        "zRealOhm": 0.372,
        "zImagOhm": -0.328,
        "negZImagOhm": 0.328,
        "zMagOhm": 0.496,
        "phaseDeg": -41.466
      },
      {
        "freqHz": 2734.0,
        "zRealOhm": 0.372,
        "zImagOhm": -0.289,
        "negZImagOhm": 0.289,
        "zMagOhm": 0.471,
        "phaseDeg": -37.885
      },
      {
        "freqHz": 2930.0,
        "zRealOhm": 0.372,
        "zImagOhm": -0.283,
        "negZImagOhm": 0.283,
        "zMagOhm": 0.467,
        "phaseDeg": -37.208
      },
      {
        "freqHz": 3213.0,
        "zRealOhm": 0.344,
        "zImagOhm": -0.274,
        "negZImagOhm": 0.274,
        "zMagOhm": 0.439,
        "phaseDeg": -38.517
      },
      {
        "freqHz": 3524.0,
        "zRealOhm": 0.362,
        "zImagOhm": -0.246,
        "negZImagOhm": 0.246,
        "zMagOhm": 0.438,
        "phaseDeg": -34.223
      },
      {
        "freqHz": 3777.0,
        "zRealOhm": 0.334,
        "zImagOhm": -0.227,
        "negZImagOhm": 0.227,
        "zMagOhm": 0.404,
        "phaseDeg": -34.209
      },
      {
        "freqHz": 4142.0,
        "zRealOhm": 0.35,
        "zImagOhm": -0.211,
        "negZImagOhm": 0.211,
        "zMagOhm": 0.408,
        "phaseDeg": -31.138
      },
      {
        "freqHz": 4542.0,
        "zRealOhm": 0.317,
        "zImagOhm": -0.195,
        "negZImagOhm": 0.195,
        "zMagOhm": 0.372,
        "phaseDeg": -31.569
      },
      {
        "freqHz": 4981.0,
        "zRealOhm": 0.321,
        "zImagOhm": -0.189,
        "negZImagOhm": 0.189,
        "zMagOhm": 0.373,
        "phaseDeg": -30.45
      },
      {
        "freqHz": 5338.0,
        "zRealOhm": 0.318,
        "zImagOhm": -0.184,
        "negZImagOhm": 0.184,
        "zMagOhm": 0.367,
        "phaseDeg": -30.026
      },
      {
        "freqHz": 5855.0,
        "zRealOhm": 0.316,
        "zImagOhm": -0.156,
        "negZImagOhm": 0.156,
        "zMagOhm": 0.353,
        "phaseDeg": -26.296
      },
      {
        "freqHz": 6421.0,
        "zRealOhm": 0.323,
        "zImagOhm": -0.154,
        "negZImagOhm": 0.154,
        "zMagOhm": 0.358,
        "phaseDeg": -25.439
      },
      {
        "freqHz": 7041.0,
        "zRealOhm": 0.325,
        "zImagOhm": -0.14,
        "negZImagOhm": 0.14,
        "zMagOhm": 0.354,
        "phaseDeg": -23.323
      },
      {
        "freqHz": 7546.0,
        "zRealOhm": 0.317,
        "zImagOhm": -0.135,
        "negZImagOhm": 0.135,
        "zMagOhm": 0.344,
        "phaseDeg": -23.149
      },
      {
        "freqHz": 8276.0,
        "zRealOhm": 0.312,
        "zImagOhm": -0.109,
        "negZImagOhm": 0.109,
        "zMagOhm": 0.33,
        "phaseDeg": -19.314
      },
      {
        "freqHz": 9076.0,
        "zRealOhm": 0.306,
        "zImagOhm": -0.107,
        "negZImagOhm": 0.107,
        "zMagOhm": 0.324,
        "phaseDeg": -19.303
      },
      {
        "freqHz": 9726.0,
        "zRealOhm": 0.301,
        "zImagOhm": -0.121,
        "negZImagOhm": 0.121,
        "zMagOhm": 0.324,
        "phaseDeg": -21.939
      },
      {
        "freqHz": 10667.0,
        "zRealOhm": 0.292,
        "zImagOhm": -0.079,
        "negZImagOhm": 0.079,
        "zMagOhm": 0.303,
        "phaseDeg": -15.139
      },
      {
        "freqHz": 11698.0,
        "zRealOhm": 0.297,
        "zImagOhm": -0.086,
        "negZImagOhm": 0.086,
        "zMagOhm": 0.309,
        "phaseDeg": -16.156
      },
      {
        "freqHz": 12829.0,
        "zRealOhm": 0.286,
        "zImagOhm": -0.068,
        "negZImagOhm": 0.068,
        "zMagOhm": 0.294,
        "phaseDeg": -13.416
      },
      {
        "freqHz": 13749.0,
        "zRealOhm": 0.284,
        "zImagOhm": -0.067,
        "negZImagOhm": 0.067,
        "zMagOhm": 0.292,
        "phaseDeg": -13.299
      },
      {
        "freqHz": 15078.0,
        "zRealOhm": 0.282,
        "zImagOhm": -0.056,
        "negZImagOhm": 0.056,
        "zMagOhm": 0.288,
        "phaseDeg": -11.249
      },
      {
        "freqHz": 16536.0,
        "zRealOhm": 0.281,
        "zImagOhm": -0.038,
        "negZImagOhm": 0.038,
        "zMagOhm": 0.283,
        "phaseDeg": -7.724
      },
      {
        "freqHz": 18134.0,
        "zRealOhm": 0.279,
        "zImagOhm": -0.034,
        "negZImagOhm": 0.034,
        "zMagOhm": 0.281,
        "phaseDeg": -7.008
      },
      {
        "freqHz": 19434.0,
        "zRealOhm": 0.283,
        "zImagOhm": -0.046,
        "negZImagOhm": 0.046,
        "zMagOhm": 0.286,
        "phaseDeg": -9.286
      },
      {
        "freqHz": 21313.0,
        "zRealOhm": 0.247,
        "zImagOhm": -0.033,
        "negZImagOhm": 0.033,
        "zMagOhm": 0.249,
        "phaseDeg": -7.553
      },
      {
        "freqHz": 23374.0,
        "zRealOhm": 0.28,
        "zImagOhm": -0.037,
        "negZImagOhm": 0.037,
        "zMagOhm": 0.283,
        "phaseDeg": -7.466
      },
      {
        "freqHz": 25049.0,
        "zRealOhm": 0.291,
        "zImagOhm": -0.029,
        "negZImagOhm": 0.029,
        "zMagOhm": 0.293,
        "phaseDeg": -5.631
      },
      {
        "freqHz": 27471.0,
        "zRealOhm": 0.261,
        "zImagOhm": -0.002,
        "negZImagOhm": 0.002,
        "zMagOhm": 0.261,
        "phaseDeg": -0.36
      },
      {
        "freqHz": 30127.0,
        "zRealOhm": 0.267,
        "zImagOhm": 0.027,
        "negZImagOhm": -0.027,
        "zMagOhm": 0.268,
        "phaseDeg": 5.813
      },
      {
        "freqHz": 33039.0,
        "zRealOhm": 0.331,
        "zImagOhm": 0.051,
        "negZImagOhm": -0.051,
        "zMagOhm": 0.335,
        "phaseDeg": 8.747
      },
      {
        "freqHz": 35407.0,
        "zRealOhm": 0.213,
        "zImagOhm": 0.082,
        "negZImagOhm": -0.082,
        "zMagOhm": 0.228,
        "phaseDeg": 21.043
      },
      {
        "freqHz": 38830.0,
        "zRealOhm": 0.201,
        "zImagOhm": 0.071,
        "negZImagOhm": -0.071,
        "zMagOhm": 0.213,
        "phaseDeg": 19.525
      },
      {
        "freqHz": 42585.0,
        "zRealOhm": 0.317,
        "zImagOhm": 0.012,
        "negZImagOhm": -0.012,
        "zMagOhm": 0.317,
        "phaseDeg": 2.256
      },
      {
        "freqHz": 45637.0,
        "zRealOhm": 0.292,
        "zImagOhm": 0.098,
        "negZImagOhm": -0.098,
        "zMagOhm": 0.308,
        "phaseDeg": 18.638
      },
      {
        "freqHz": 50049.0,
        "zRealOhm": 0.307,
        "zImagOhm": 0.097,
        "negZImagOhm": -0.097,
        "zMagOhm": 0.322,
        "phaseDeg": 17.583
      },
      {
        "freqHz": 54888.0,
        "zRealOhm": 0.244,
        "zImagOhm": 0.055,
        "negZImagOhm": -0.055,
        "zMagOhm": 0.25,
        "phaseDeg": 12.599
      },
      {
        "freqHz": 60194.0,
        "zRealOhm": 0.232,
        "zImagOhm": 0.085,
        "negZImagOhm": -0.085,
        "zMagOhm": 0.247,
        "phaseDeg": 20.038
      },
      {
        "freqHz": 64508.0,
        "zRealOhm": 0.274,
        "zImagOhm": 0.081,
        "negZImagOhm": -0.081,
        "zMagOhm": 0.285,
        "phaseDeg": 16.448
      },
      {
        "freqHz": 70745.0,
        "zRealOhm": 0.282,
        "zImagOhm": 0.072,
        "negZImagOhm": -0.072,
        "zMagOhm": 0.291,
        "phaseDeg": 14.29
      },
      {
        "freqHz": 77585.0,
        "zRealOhm": 0.321,
        "zImagOhm": 0.158,
        "negZImagOhm": -0.158,
        "zMagOhm": 0.358,
        "phaseDeg": 26.266
      },
      {
        "freqHz": 85086.0,
        "zRealOhm": 0.244,
        "zImagOhm": 0.188,
        "negZImagOhm": -0.188,
        "zMagOhm": 0.308,
        "phaseDeg": 37.548
      },
      {
        "freqHz": 91184.0,
        "zRealOhm": 0.278,
        "zImagOhm": 0.241,
        "negZImagOhm": -0.241,
        "zMagOhm": 0.368,
        "phaseDeg": 40.973
      },
      {
        "freqHz": 100000.0,
        "zRealOhm": 0.295,
        "zImagOhm": 0.187,
        "negZImagOhm": -0.187,
        "zMagOhm": 0.35,
        "phaseDeg": 32.37
      }
    ]
  },
  {
    "id": "smhp-8mpa",
    "label": "SMHP 8 MPa",
    "collector": "SS Mesh",
    "method": "Hot-Pressed",
    "acAmplitudeMv": 10,
    "pressureMpa": 8,
    "color": "#6366f1",
    "stats": {
      "rawRows": 500,
      "uniqueFrequencies": 378,
      "sampledPoints": 117,
      "freqMinHz": 1.0,
      "freqMaxHz": 100000.0,
      "rsAt100kHzOhm": 0.214,
      "minRsAbove100HzOhm": 0.205,
      "minPhaseDeg": -77.11,
      "capacitanceAt1Hz_mF": 0.576,
      "sourceFile": "Personal Research/Technical Writing/Organized_Experimental_Data/02_Figure7_SMHP_Compaction_Pressures_10mV/SMHP_8MPa_10mV_1Hz-100kHz_500steps.csv"
    },
    "points": [
      {
        "freqHz": 1.0,
        "zRealOhm": 76.412,
        "zImagOhm": -276.424,
        "negZImagOhm": 276.424,
        "zMagOhm": 286.555,
        "phaseDeg": -74.541
      },
      {
        "freqHz": 2.0,
        "zRealOhm": 42.095,
        "zImagOhm": -163.64,
        "negZImagOhm": 163.64,
        "zMagOhm": 168.862,
        "phaseDeg": -75.597
      },
      {
        "freqHz": 3.0,
        "zRealOhm": 28.353,
        "zImagOhm": -113.953,
        "negZImagOhm": 113.953,
        "zMagOhm": 117.547,
        "phaseDeg": -76.06
      },
      {
        "freqHz": 4.0,
        "zRealOhm": 22.135,
        "zImagOhm": -91.139,
        "negZImagOhm": 91.139,
        "zMagOhm": 93.789,
        "phaseDeg": -76.404
      },
      {
        "freqHz": 5.0,
        "zRealOhm": 17.835,
        "zImagOhm": -74.6125,
        "negZImagOhm": 74.6125,
        "zMagOhm": 76.7405,
        "phaseDeg": -76.501
      },
      {
        "freqHz": 6.0,
        "zRealOhm": 14.867,
        "zImagOhm": -63.462,
        "negZImagOhm": 63.462,
        "zMagOhm": 65.157,
        "phaseDeg": -76.817
      },
      {
        "freqHz": 7.0,
        "zRealOhm": 13.1135,
        "zImagOhm": -56.127,
        "negZImagOhm": 56.127,
        "zMagOhm": 57.639,
        "phaseDeg": -76.844
      },
      {
        "freqHz": 8.0,
        "zRealOhm": 11.527,
        "zImagOhm": -49.821,
        "negZImagOhm": 49.821,
        "zMagOhm": 51.135,
        "phaseDeg": -76.976
      },
      {
        "freqHz": 9.0,
        "zRealOhm": 10.47,
        "zImagOhm": -45.401,
        "negZImagOhm": 45.401,
        "zMagOhm": 46.577,
        "phaseDeg": -77.02
      },
      {
        "freqHz": 10.0,
        "zRealOhm": 9.488,
        "zImagOhm": -41.0495,
        "negZImagOhm": 41.0495,
        "zMagOhm": 42.127,
        "phaseDeg": -77.012
      },
      {
        "freqHz": 11.0,
        "zRealOhm": 8.737,
        "zImagOhm": -38.081,
        "negZImagOhm": 38.081,
        "zMagOhm": 39.065,
        "phaseDeg": -77.058
      },
      {
        "freqHz": 12.0,
        "zRealOhm": 8.057,
        "zImagOhm": -35.1385,
        "negZImagOhm": 35.1385,
        "zMagOhm": 36.0465,
        "phaseDeg": -77.094
      },
      {
        "freqHz": 13.0,
        "zRealOhm": 7.527,
        "zImagOhm": -32.684,
        "negZImagOhm": 32.684,
        "zMagOhm": 33.54,
        "phaseDeg": -77.031
      },
      {
        "freqHz": 14.0,
        "zRealOhm": 7.087,
        "zImagOhm": -30.795,
        "negZImagOhm": 30.795,
        "zMagOhm": 31.597,
        "phaseDeg": -77.029
      },
      {
        "freqHz": 16.0,
        "zRealOhm": 6.303,
        "zImagOhm": -27.4055,
        "negZImagOhm": 27.4055,
        "zMagOhm": 28.121,
        "phaseDeg": -77.047
      },
      {
        "freqHz": 17.0,
        "zRealOhm": 5.95,
        "zImagOhm": -25.996,
        "negZImagOhm": 25.996,
        "zMagOhm": 26.668,
        "phaseDeg": -77.109
      },
      {
        "freqHz": 19.0,
        "zRealOhm": 5.411,
        "zImagOhm": -23.6145,
        "negZImagOhm": 23.6145,
        "zMagOhm": 24.227,
        "phaseDeg": -77.094
      },
      {
        "freqHz": 20.0,
        "zRealOhm": 5.18,
        "zImagOhm": -22.565,
        "negZImagOhm": 22.565,
        "zMagOhm": 23.152,
        "phaseDeg": -77.071
      },
      {
        "freqHz": 22.0,
        "zRealOhm": 4.8525,
        "zImagOhm": -20.7925,
        "negZImagOhm": 20.7925,
        "zMagOhm": 21.351,
        "phaseDeg": -76.863
      },
      {
        "freqHz": 24.0,
        "zRealOhm": 4.526,
        "zImagOhm": -19.2725,
        "negZImagOhm": 19.2725,
        "zMagOhm": 19.7965,
        "phaseDeg": -76.784
      },
      {
        "freqHz": 26.0,
        "zRealOhm": 4.18,
        "zImagOhm": -17.972,
        "negZImagOhm": 17.972,
        "zMagOhm": 18.452,
        "phaseDeg": -76.906
      },
      {
        "freqHz": 29.0,
        "zRealOhm": 3.8455,
        "zImagOhm": -16.333,
        "negZImagOhm": 16.333,
        "zMagOhm": 16.78,
        "phaseDeg": -76.752
      },
      {
        "freqHz": 31.0,
        "zRealOhm": 3.67,
        "zImagOhm": -15.428,
        "negZImagOhm": 15.428,
        "zMagOhm": 15.8585,
        "phaseDeg": -76.619
      },
      {
        "freqHz": 34.0,
        "zRealOhm": 3.438,
        "zImagOhm": -14.252,
        "negZImagOhm": 14.252,
        "zMagOhm": 14.661,
        "phaseDeg": -76.438
      },
      {
        "freqHz": 37.0,
        "zRealOhm": 3.207,
        "zImagOhm": -13.243,
        "negZImagOhm": 13.243,
        "zMagOhm": 13.625,
        "phaseDeg": -76.387
      },
      {
        "freqHz": 40.0,
        "zRealOhm": 3.017,
        "zImagOhm": -12.372,
        "negZImagOhm": 12.372,
        "zMagOhm": 12.735,
        "phaseDeg": -76.296
      },
      {
        "freqHz": 43.0,
        "zRealOhm": 2.875,
        "zImagOhm": -11.653,
        "negZImagOhm": 11.653,
        "zMagOhm": 12.002,
        "phaseDeg": -76.142
      },
      {
        "freqHz": 48.0,
        "zRealOhm": 2.613,
        "zImagOhm": -10.592,
        "negZImagOhm": 10.592,
        "zMagOhm": 10.91,
        "phaseDeg": -76.141
      },
      {
        "freqHz": 52.0,
        "zRealOhm": 2.47,
        "zImagOhm": -9.837,
        "negZImagOhm": 9.837,
        "zMagOhm": 10.142,
        "phaseDeg": -75.903
      },
      {
        "freqHz": 56.0,
        "zRealOhm": 2.353,
        "zImagOhm": -9.268,
        "negZImagOhm": 9.268,
        "zMagOhm": 9.562,
        "phaseDeg": -75.756
      },
      {
        "freqHz": 62.0,
        "zRealOhm": 2.18,
        "zImagOhm": -8.48,
        "negZImagOhm": 8.48,
        "zMagOhm": 8.755,
        "phaseDeg": -75.585
      },
      {
        "freqHz": 68.0,
        "zRealOhm": 2.036,
        "zImagOhm": -7.832,
        "negZImagOhm": 7.832,
        "zMagOhm": 8.092,
        "phaseDeg": -75.43
      },
      {
        "freqHz": 73.0,
        "zRealOhm": 1.942,
        "zImagOhm": -7.391,
        "negZImagOhm": 7.391,
        "zMagOhm": 7.642,
        "phaseDeg": -75.276
      },
      {
        "freqHz": 80.0,
        "zRealOhm": 1.812,
        "zImagOhm": -6.825,
        "negZImagOhm": 6.825,
        "zMagOhm": 7.061,
        "phaseDeg": -75.133
      },
      {
        "freqHz": 87.0,
        "zRealOhm": 1.725,
        "zImagOhm": -6.331,
        "negZImagOhm": 6.331,
        "zMagOhm": 6.562,
        "phaseDeg": -74.756
      },
      {
        "freqHz": 94.0,
        "zRealOhm": 1.631,
        "zImagOhm": -5.937,
        "negZImagOhm": 5.937,
        "zMagOhm": 6.157,
        "phaseDeg": -74.642
      },
      {
        "freqHz": 103.0,
        "zRealOhm": 1.526,
        "zImagOhm": -5.477,
        "negZImagOhm": 5.477,
        "zMagOhm": 5.686,
        "phaseDeg": -74.433
      },
      {
        "freqHz": 113.0,
        "zRealOhm": 1.448,
        "zImagOhm": -5.036,
        "negZImagOhm": 5.036,
        "zMagOhm": 5.24,
        "phaseDeg": -73.959
      },
      {
        "freqHz": 124.0,
        "zRealOhm": 1.354,
        "zImagOhm": -4.693,
        "negZImagOhm": 4.693,
        "zMagOhm": 4.884,
        "phaseDeg": -73.902
      },
      {
        "freqHz": 133.0,
        "zRealOhm": 1.3,
        "zImagOhm": -4.41,
        "negZImagOhm": 4.41,
        "zMagOhm": 4.598,
        "phaseDeg": -73.57
      },
      {
        "freqHz": 145.0,
        "zRealOhm": 1.218,
        "zImagOhm": -4.081,
        "negZImagOhm": 4.081,
        "zMagOhm": 4.259,
        "phaseDeg": -73.384
      },
      {
        "freqHz": 160.0,
        "zRealOhm": 1.175,
        "zImagOhm": -3.75,
        "negZImagOhm": 3.75,
        "zMagOhm": 3.93,
        "phaseDeg": -72.597
      },
      {
        "freqHz": 175.0,
        "zRealOhm": 1.086,
        "zImagOhm": -3.48,
        "negZImagOhm": 3.48,
        "zMagOhm": 3.646,
        "phaseDeg": -72.669
      },
      {
        "freqHz": 188.0,
        "zRealOhm": 1.052,
        "zImagOhm": -3.267,
        "negZImagOhm": 3.267,
        "zMagOhm": 3.433,
        "phaseDeg": -72.155
      },
      {
        "freqHz": 206.0,
        "zRealOhm": 1.007,
        "zImagOhm": -3.007,
        "negZImagOhm": 3.007,
        "zMagOhm": 3.171,
        "phaseDeg": -71.481
      },
      {
        "freqHz": 226.0,
        "zRealOhm": 0.959,
        "zImagOhm": -2.8,
        "negZImagOhm": 2.8,
        "zMagOhm": 2.96,
        "phaseDeg": -71.094
      },
      {
        "freqHz": 242.0,
        "zRealOhm": 0.935,
        "zImagOhm": -2.627,
        "negZImagOhm": 2.627,
        "zMagOhm": 2.789,
        "phaseDeg": -70.411
      },
      {
        "freqHz": 265.0,
        "zRealOhm": 0.885,
        "zImagOhm": -2.419,
        "negZImagOhm": 2.419,
        "zMagOhm": 2.576,
        "phaseDeg": -69.906
      },
      {
        "freqHz": 291.0,
        "zRealOhm": 0.841,
        "zImagOhm": -2.244,
        "negZImagOhm": 2.244,
        "zMagOhm": 2.397,
        "phaseDeg": -69.461
      },
      {
        "freqHz": 319.0,
        "zRealOhm": 0.794,
        "zImagOhm": -2.073,
        "negZImagOhm": 2.073,
        "zMagOhm": 2.22,
        "phaseDeg": -69.05
      },
      {
        "freqHz": 342.0,
        "zRealOhm": 0.77,
        "zImagOhm": -1.942,
        "negZImagOhm": 1.942,
        "zMagOhm": 2.089,
        "phaseDeg": -68.373
      },
      {
        "freqHz": 375.0,
        "zRealOhm": 0.739,
        "zImagOhm": -1.804,
        "negZImagOhm": 1.804,
        "zMagOhm": 1.95,
        "phaseDeg": -67.735
      },
      {
        "freqHz": 412.0,
        "zRealOhm": 0.716,
        "zImagOhm": -1.659,
        "negZImagOhm": 1.659,
        "zMagOhm": 1.807,
        "phaseDeg": -66.66
      },
      {
        "freqHz": 441.0,
        "zRealOhm": 0.702,
        "zImagOhm": -1.574,
        "negZImagOhm": 1.574,
        "zMagOhm": 1.723,
        "phaseDeg": -65.966
      },
      {
        "freqHz": 484.0,
        "zRealOhm": 0.658,
        "zImagOhm": -1.445,
        "negZImagOhm": 1.445,
        "zMagOhm": 1.587,
        "phaseDeg": -65.515
      },
      {
        "freqHz": 531.0,
        "zRealOhm": 0.646,
        "zImagOhm": -1.335,
        "negZImagOhm": 1.335,
        "zMagOhm": 1.483,
        "phaseDeg": -64.161
      },
      {
        "freqHz": 582.0,
        "zRealOhm": 0.629,
        "zImagOhm": -1.239,
        "negZImagOhm": 1.239,
        "zMagOhm": 1.389,
        "phaseDeg": -63.068
      },
      {
        "freqHz": 624.0,
        "zRealOhm": 0.62,
        "zImagOhm": -1.171,
        "negZImagOhm": 1.171,
        "zMagOhm": 1.325,
        "phaseDeg": -62.096
      },
      {
        "freqHz": 684.0,
        "zRealOhm": 0.594,
        "zImagOhm": -1.084,
        "negZImagOhm": 1.084,
        "zMagOhm": 1.236,
        "phaseDeg": -61.266
      },
      {
        "freqHz": 751.0,
        "zRealOhm": 0.576,
        "zImagOhm": -1.004,
        "negZImagOhm": 1.004,
        "zMagOhm": 1.157,
        "phaseDeg": -60.171
      },
      {
        "freqHz": 805.0,
        "zRealOhm": 0.554,
        "zImagOhm": -0.939,
        "negZImagOhm": 0.939,
        "zMagOhm": 1.09,
        "phaseDeg": -59.444
      },
      {
        "freqHz": 882.0,
        "zRealOhm": 0.539,
        "zImagOhm": -0.877,
        "negZImagOhm": 0.877,
        "zMagOhm": 1.03,
        "phaseDeg": -58.42
      },
      {
        "freqHz": 968.0,
        "zRealOhm": 0.518,
        "zImagOhm": -0.812,
        "negZImagOhm": 0.812,
        "zMagOhm": 0.963,
        "phaseDeg": -57.478
      },
      {
        "freqHz": 1061.0,
        "zRealOhm": 0.519,
        "zImagOhm": -0.757,
        "negZImagOhm": 0.757,
        "zMagOhm": 0.918,
        "phaseDeg": -55.588
      },
      {
        "freqHz": 1137.0,
        "zRealOhm": 0.511,
        "zImagOhm": -0.701,
        "negZImagOhm": 0.701,
        "zMagOhm": 0.868,
        "phaseDeg": -53.924
      },
      {
        "freqHz": 1247.0,
        "zRealOhm": 0.497,
        "zImagOhm": -0.649,
        "negZImagOhm": 0.649,
        "zMagOhm": 0.817,
        "phaseDeg": -52.537
      },
      {
        "freqHz": 1368.0,
        "zRealOhm": 0.47,
        "zImagOhm": -0.602,
        "negZImagOhm": 0.602,
        "zMagOhm": 0.764,
        "phaseDeg": -52.05
      },
      {
        "freqHz": 1500.0,
        "zRealOhm": 0.475,
        "zImagOhm": -0.561,
        "negZImagOhm": 0.561,
        "zMagOhm": 0.736,
        "phaseDeg": -49.733
      },
      {
        "freqHz": 1608.0,
        "zRealOhm": 0.453,
        "zImagOhm": -0.531,
        "negZImagOhm": 0.531,
        "zMagOhm": 0.698,
        "phaseDeg": -49.542
      },
      {
        "freqHz": 1763.0,
        "zRealOhm": 0.451,
        "zImagOhm": -0.511,
        "negZImagOhm": 0.511,
        "zMagOhm": 0.682,
        "phaseDeg": -48.529
      },
      {
        "freqHz": 1934.0,
        "zRealOhm": 0.432,
        "zImagOhm": -0.447,
        "negZImagOhm": 0.447,
        "zMagOhm": 0.622,
        "phaseDeg": -45.988
      },
      {
        "freqHz": 2073.0,
        "zRealOhm": 0.423,
        "zImagOhm": -0.425,
        "negZImagOhm": 0.425,
        "zMagOhm": 0.6,
        "phaseDeg": -45.124
      },
      {
        "freqHz": 2273.0,
        "zRealOhm": 0.438,
        "zImagOhm": -0.399,
        "negZImagOhm": 0.399,
        "zMagOhm": 0.593,
        "phaseDeg": -42.33
      },
      {
        "freqHz": 2493.0,
        "zRealOhm": 0.423,
        "zImagOhm": -0.366,
        "negZImagOhm": 0.366,
        "zMagOhm": 0.56,
        "phaseDeg": -40.899
      },
      {
        "freqHz": 2734.0,
        "zRealOhm": 0.409,
        "zImagOhm": -0.341,
        "negZImagOhm": 0.341,
        "zMagOhm": 0.532,
        "phaseDeg": -39.795
      },
      {
        "freqHz": 2930.0,
        "zRealOhm": 0.406,
        "zImagOhm": -0.324,
        "negZImagOhm": 0.324,
        "zMagOhm": 0.52,
        "phaseDeg": -38.583
      },
      {
        "freqHz": 3213.0,
        "zRealOhm": 0.403,
        "zImagOhm": -0.31,
        "negZImagOhm": 0.31,
        "zMagOhm": 0.508,
        "phaseDeg": -37.57
      },
      {
        "freqHz": 3524.0,
        "zRealOhm": 0.397,
        "zImagOhm": -0.281,
        "negZImagOhm": 0.281,
        "zMagOhm": 0.486,
        "phaseDeg": -35.228
      },
      {
        "freqHz": 3777.0,
        "zRealOhm": 0.383,
        "zImagOhm": -0.267,
        "negZImagOhm": 0.267,
        "zMagOhm": 0.467,
        "phaseDeg": -34.868
      },
      {
        "freqHz": 4142.0,
        "zRealOhm": 0.374,
        "zImagOhm": -0.242,
        "negZImagOhm": 0.242,
        "zMagOhm": 0.446,
        "phaseDeg": -32.924
      },
      {
        "freqHz": 4542.0,
        "zRealOhm": 0.36,
        "zImagOhm": -0.265,
        "negZImagOhm": 0.265,
        "zMagOhm": 0.447,
        "phaseDeg": -36.307
      },
      {
        "freqHz": 4981.0,
        "zRealOhm": 0.367,
        "zImagOhm": -0.223,
        "negZImagOhm": 0.223,
        "zMagOhm": 0.429,
        "phaseDeg": -31.301
      },
      {
        "freqHz": 5338.0,
        "zRealOhm": 0.37,
        "zImagOhm": -0.195,
        "negZImagOhm": 0.195,
        "zMagOhm": 0.418,
        "phaseDeg": -27.844
      },
      {
        "freqHz": 5855.0,
        "zRealOhm": 0.354,
        "zImagOhm": -0.186,
        "negZImagOhm": 0.186,
        "zMagOhm": 0.4,
        "phaseDeg": -27.757
      },
      {
        "freqHz": 6421.0,
        "zRealOhm": 0.345,
        "zImagOhm": -0.195,
        "negZImagOhm": 0.195,
        "zMagOhm": 0.396,
        "phaseDeg": -29.4
      },
      {
        "freqHz": 7041.0,
        "zRealOhm": 0.366,
        "zImagOhm": -0.168,
        "negZImagOhm": 0.168,
        "zMagOhm": 0.403,
        "phaseDeg": -24.65
      },
      {
        "freqHz": 7546.0,
        "zRealOhm": 0.362,
        "zImagOhm": -0.155,
        "negZImagOhm": 0.155,
        "zMagOhm": 0.394,
        "phaseDeg": -23.14
      },
      {
        "freqHz": 8276.0,
        "zRealOhm": 0.33,
        "zImagOhm": -0.146,
        "negZImagOhm": 0.146,
        "zMagOhm": 0.361,
        "phaseDeg": -23.828
      },
      {
        "freqHz": 9076.0,
        "zRealOhm": 0.327,
        "zImagOhm": -0.129,
        "negZImagOhm": 0.129,
        "zMagOhm": 0.352,
        "phaseDeg": -21.553
      },
      {
        "freqHz": 9726.0,
        "zRealOhm": 0.328,
        "zImagOhm": -0.141,
        "negZImagOhm": 0.141,
        "zMagOhm": 0.357,
        "phaseDeg": -23.202
      },
      {
        "freqHz": 10667.0,
        "zRealOhm": 0.356,
        "zImagOhm": -0.137,
        "negZImagOhm": 0.137,
        "zMagOhm": 0.381,
        "phaseDeg": -21.017
      },
      {
        "freqHz": 11698.0,
        "zRealOhm": 0.338,
        "zImagOhm": -0.105,
        "negZImagOhm": 0.105,
        "zMagOhm": 0.354,
        "phaseDeg": -17.186
      },
      {
        "freqHz": 12829.0,
        "zRealOhm": 0.295,
        "zImagOhm": -0.088,
        "negZImagOhm": 0.088,
        "zMagOhm": 0.308,
        "phaseDeg": -16.567
      },
      {
        "freqHz": 13749.0,
        "zRealOhm": 0.308,
        "zImagOhm": -0.086,
        "negZImagOhm": 0.086,
        "zMagOhm": 0.32,
        "phaseDeg": -15.572
      },
      {
        "freqHz": 15078.0,
        "zRealOhm": 0.29,
        "zImagOhm": -0.08,
        "negZImagOhm": 0.08,
        "zMagOhm": 0.301,
        "phaseDeg": -15.483
      },
      {
        "freqHz": 16536.0,
        "zRealOhm": 0.314,
        "zImagOhm": -0.049,
        "negZImagOhm": 0.049,
        "zMagOhm": 0.318,
        "phaseDeg": -8.918
      },
      {
        "freqHz": 18134.0,
        "zRealOhm": 0.293,
        "zImagOhm": -0.052,
        "negZImagOhm": 0.052,
        "zMagOhm": 0.297,
        "phaseDeg": -10.005
      },
      {
        "freqHz": 19434.0,
        "zRealOhm": 0.282,
        "zImagOhm": -0.038,
        "negZImagOhm": 0.038,
        "zMagOhm": 0.285,
        "phaseDeg": -7.686
      },
      {
        "freqHz": 21313.0,
        "zRealOhm": 0.287,
        "zImagOhm": -0.036,
        "negZImagOhm": 0.036,
        "zMagOhm": 0.289,
        "phaseDeg": -7.129
      },
      {
        "freqHz": 23374.0,
        "zRealOhm": 0.267,
        "zImagOhm": -0.038,
        "negZImagOhm": 0.038,
        "zMagOhm": 0.269,
        "phaseDeg": -8.165
      },
      {
        "freqHz": 25049.0,
        "zRealOhm": 0.273,
        "zImagOhm": -0.031,
        "negZImagOhm": 0.031,
        "zMagOhm": 0.274,
        "phaseDeg": -6.509
      },
      {
        "freqHz": 27471.0,
        "zRealOhm": 0.299,
        "zImagOhm": -0.021,
        "negZImagOhm": 0.021,
        "zMagOhm": 0.3,
        "phaseDeg": -3.997
      },
      {
        "freqHz": 30127.0,
        "zRealOhm": 0.259,
        "zImagOhm": -0.011,
        "negZImagOhm": 0.011,
        "zMagOhm": 0.259,
        "phaseDeg": -2.516
      },
      {
        "freqHz": 33039.0,
        "zRealOhm": 0.286,
        "zImagOhm": 0.093,
        "negZImagOhm": -0.093,
        "zMagOhm": 0.301,
        "phaseDeg": 17.969
      },
      {
        "freqHz": 35407.0,
        "zRealOhm": 0.381,
        "zImagOhm": 0.048,
        "negZImagOhm": -0.048,
        "zMagOhm": 0.384,
        "phaseDeg": 7.114
      },
      {
        "freqHz": 38830.0,
        "zRealOhm": 0.251,
        "zImagOhm": 0.056,
        "negZImagOhm": -0.056,
        "zMagOhm": 0.257,
        "phaseDeg": 12.609
      },
      {
        "freqHz": 42585.0,
        "zRealOhm": 0.283,
        "zImagOhm": 0.092,
        "negZImagOhm": -0.092,
        "zMagOhm": 0.297,
        "phaseDeg": 18.045
      },
      {
        "freqHz": 45637.0,
        "zRealOhm": 0.291,
        "zImagOhm": 0.017,
        "negZImagOhm": -0.017,
        "zMagOhm": 0.291,
        "phaseDeg": 3.419
      },
      {
        "freqHz": 50049.0,
        "zRealOhm": 0.213,
        "zImagOhm": 0.069,
        "negZImagOhm": -0.069,
        "zMagOhm": 0.224,
        "phaseDeg": 18.01
      },
      {
        "freqHz": 54888.0,
        "zRealOhm": 0.303,
        "zImagOhm": 0.088,
        "negZImagOhm": -0.088,
        "zMagOhm": 0.316,
        "phaseDeg": 16.151
      },
      {
        "freqHz": 60194.0,
        "zRealOhm": 0.271,
        "zImagOhm": 0.146,
        "negZImagOhm": -0.146,
        "zMagOhm": 0.307,
        "phaseDeg": 28.3
      },
      {
        "freqHz": 64508.0,
        "zRealOhm": 0.229,
        "zImagOhm": 0.12,
        "negZImagOhm": -0.12,
        "zMagOhm": 0.259,
        "phaseDeg": 27.648
      },
      {
        "freqHz": 70745.0,
        "zRealOhm": 0.235,
        "zImagOhm": 0.108,
        "negZImagOhm": -0.108,
        "zMagOhm": 0.258,
        "phaseDeg": 24.622
      },
      {
        "freqHz": 77585.0,
        "zRealOhm": 0.205,
        "zImagOhm": 0.153,
        "negZImagOhm": -0.153,
        "zMagOhm": 0.256,
        "phaseDeg": 36.757
      },
      {
        "freqHz": 85086.0,
        "zRealOhm": 0.307,
        "zImagOhm": 0.204,
        "negZImagOhm": -0.204,
        "zMagOhm": 0.368,
        "phaseDeg": 33.629
      },
      {
        "freqHz": 91184.0,
        "zRealOhm": 0.334,
        "zImagOhm": 0.193,
        "negZImagOhm": -0.193,
        "zMagOhm": 0.386,
        "phaseDeg": 30.001
      },
      {
        "freqHz": 100000.0,
        "zRealOhm": 0.214,
        "zImagOhm": 0.202,
        "negZImagOhm": -0.202,
        "zMagOhm": 0.294,
        "phaseDeg": 43.286
      }
    ]
  },
  {
    "id": "smhp-10mpa",
    "label": "SMHP 10 MPa",
    "collector": "SS Mesh",
    "method": "Hot-Pressed",
    "acAmplitudeMv": 10,
    "pressureMpa": 10,
    "color": "#10b981",
    "stats": {
      "rawRows": 500,
      "uniqueFrequencies": 378,
      "sampledPoints": 117,
      "freqMinHz": 1.0,
      "freqMaxHz": 100000.0,
      "rsAt100kHzOhm": 0.32,
      "minRsAbove100HzOhm": 0.162,
      "minPhaseDeg": -79.27,
      "capacitanceAt1Hz_mF": 0.478,
      "sourceFile": "Personal Research/Technical Writing/Organized_Experimental_Data/02_Figure7_SMHP_Compaction_Pressures_10mV/SMHP_10MPa_10mV_1Hz-100kHz_500steps.csv"
    },
    "points": [
      {
        "freqHz": 1.0,
        "zRealOhm": 77.128,
        "zImagOhm": -332.837,
        "negZImagOhm": 332.837,
        "zMagOhm": 341.74,
        "phaseDeg": -77.108
      },
      {
        "freqHz": 2.0,
        "zRealOhm": 42.807,
        "zImagOhm": -192.993,
        "negZImagOhm": 192.993,
        "zMagOhm": 197.814,
        "phaseDeg": -77.539
      },
      {
        "freqHz": 3.0,
        "zRealOhm": 28.431,
        "zImagOhm": -132.632,
        "negZImagOhm": 132.632,
        "zMagOhm": 135.591,
        "phaseDeg": -77.957
      },
      {
        "freqHz": 4.0,
        "zRealOhm": 23.827,
        "zImagOhm": -105.441,
        "negZImagOhm": 105.441,
        "zMagOhm": 108.1,
        "phaseDeg": -77.267
      },
      {
        "freqHz": 5.0,
        "zRealOhm": 18.601,
        "zImagOhm": -85.9485,
        "negZImagOhm": 85.9485,
        "zMagOhm": 88.0285,
        "phaseDeg": -77.738
      },
      {
        "freqHz": 6.0,
        "zRealOhm": 14.834,
        "zImagOhm": -73.302,
        "negZImagOhm": 73.302,
        "zMagOhm": 74.772,
        "phaseDeg": -78.49
      },
      {
        "freqHz": 7.0,
        "zRealOhm": 13.018,
        "zImagOhm": -64.525,
        "negZImagOhm": 64.525,
        "zMagOhm": 65.802,
        "phaseDeg": -78.629
      },
      {
        "freqHz": 8.0,
        "zRealOhm": 11.335,
        "zImagOhm": -57.064,
        "negZImagOhm": 57.064,
        "zMagOhm": 58.12,
        "phaseDeg": -78.74
      },
      {
        "freqHz": 9.0,
        "zRealOhm": 10.123,
        "zImagOhm": -51.8735,
        "negZImagOhm": 51.8735,
        "zMagOhm": 52.852,
        "phaseDeg": -78.957
      },
      {
        "freqHz": 10.0,
        "zRealOhm": 9.7805,
        "zImagOhm": -46.78,
        "negZImagOhm": 46.78,
        "zMagOhm": 47.8135,
        "phaseDeg": -78.216
      },
      {
        "freqHz": 11.0,
        "zRealOhm": 8.9135,
        "zImagOhm": -43.3325,
        "negZImagOhm": 43.3325,
        "zMagOhm": 44.22,
        "phaseDeg": -78.384
      },
      {
        "freqHz": 12.0,
        "zRealOhm": 7.883,
        "zImagOhm": -40.0065,
        "negZImagOhm": 40.0065,
        "zMagOhm": 40.774,
        "phaseDeg": -78.85
      },
      {
        "freqHz": 13.0,
        "zRealOhm": 7.184,
        "zImagOhm": -37.215,
        "negZImagOhm": 37.215,
        "zMagOhm": 37.902,
        "phaseDeg": -79.074
      },
      {
        "freqHz": 14.0,
        "zRealOhm": 6.657,
        "zImagOhm": -34.982,
        "negZImagOhm": 34.982,
        "zMagOhm": 35.619,
        "phaseDeg": -79.236
      },
      {
        "freqHz": 16.0,
        "zRealOhm": 5.919,
        "zImagOhm": -31.1915,
        "negZImagOhm": 31.1915,
        "zMagOhm": 31.7485,
        "phaseDeg": -79.255
      },
      {
        "freqHz": 17.0,
        "zRealOhm": 5.644,
        "zImagOhm": -29.454,
        "negZImagOhm": 29.454,
        "zMagOhm": 29.99,
        "phaseDeg": -79.153
      },
      {
        "freqHz": 19.0,
        "zRealOhm": 5.1015,
        "zImagOhm": -26.6115,
        "negZImagOhm": 26.6115,
        "zMagOhm": 27.0965,
        "phaseDeg": -79.147
      },
      {
        "freqHz": 20.0,
        "zRealOhm": 4.8855,
        "zImagOhm": -25.47,
        "negZImagOhm": 25.47,
        "zMagOhm": 25.9345,
        "phaseDeg": -79.142
      },
      {
        "freqHz": 22.0,
        "zRealOhm": 4.542,
        "zImagOhm": -23.3615,
        "negZImagOhm": 23.3615,
        "zMagOhm": 23.799,
        "phaseDeg": -78.998
      },
      {
        "freqHz": 24.0,
        "zRealOhm": 4.238,
        "zImagOhm": -21.6775,
        "negZImagOhm": 21.6775,
        "zMagOhm": 22.088,
        "phaseDeg": -78.939
      },
      {
        "freqHz": 26.0,
        "zRealOhm": 3.829,
        "zImagOhm": -20.204,
        "negZImagOhm": 20.204,
        "zMagOhm": 20.563,
        "phaseDeg": -79.268
      },
      {
        "freqHz": 29.0,
        "zRealOhm": 3.557,
        "zImagOhm": -18.287,
        "negZImagOhm": 18.287,
        "zMagOhm": 18.63,
        "phaseDeg": -78.993
      },
      {
        "freqHz": 31.0,
        "zRealOhm": 3.3795,
        "zImagOhm": -17.2455,
        "negZImagOhm": 17.2455,
        "zMagOhm": 17.5735,
        "phaseDeg": -78.912
      },
      {
        "freqHz": 34.0,
        "zRealOhm": 3.1185,
        "zImagOhm": -15.866,
        "negZImagOhm": 15.866,
        "zMagOhm": 16.1695,
        "phaseDeg": -78.88
      },
      {
        "freqHz": 37.0,
        "zRealOhm": 2.905,
        "zImagOhm": -14.694,
        "negZImagOhm": 14.694,
        "zMagOhm": 14.979,
        "phaseDeg": -78.816
      },
      {
        "freqHz": 40.0,
        "zRealOhm": 2.727,
        "zImagOhm": -13.69,
        "negZImagOhm": 13.69,
        "zMagOhm": 13.958,
        "phaseDeg": -78.735
      },
      {
        "freqHz": 43.0,
        "zRealOhm": 2.553,
        "zImagOhm": -12.878,
        "negZImagOhm": 12.878,
        "zMagOhm": 13.128,
        "phaseDeg": -78.789
      },
      {
        "freqHz": 48.0,
        "zRealOhm": 2.375,
        "zImagOhm": -11.671,
        "negZImagOhm": 11.671,
        "zMagOhm": 11.91,
        "phaseDeg": -78.498
      },
      {
        "freqHz": 52.0,
        "zRealOhm": 2.245,
        "zImagOhm": -10.843,
        "negZImagOhm": 10.843,
        "zMagOhm": 11.073,
        "phaseDeg": -78.304
      },
      {
        "freqHz": 56.0,
        "zRealOhm": 2.114,
        "zImagOhm": -10.135,
        "negZImagOhm": 10.135,
        "zMagOhm": 10.353,
        "phaseDeg": -78.219
      },
      {
        "freqHz": 62.0,
        "zRealOhm": 1.953,
        "zImagOhm": -9.263,
        "negZImagOhm": 9.263,
        "zMagOhm": 9.466,
        "phaseDeg": -78.094
      },
      {
        "freqHz": 68.0,
        "zRealOhm": 1.848,
        "zImagOhm": -8.513,
        "negZImagOhm": 8.513,
        "zMagOhm": 8.711,
        "phaseDeg": -77.752
      },
      {
        "freqHz": 73.0,
        "zRealOhm": 1.745,
        "zImagOhm": -7.982,
        "negZImagOhm": 7.982,
        "zMagOhm": 8.17,
        "phaseDeg": -77.665
      },
      {
        "freqHz": 80.0,
        "zRealOhm": 1.63,
        "zImagOhm": -7.381,
        "negZImagOhm": 7.381,
        "zMagOhm": 7.559,
        "phaseDeg": -77.543
      },
      {
        "freqHz": 87.0,
        "zRealOhm": 1.551,
        "zImagOhm": -6.85,
        "negZImagOhm": 6.85,
        "zMagOhm": 7.024,
        "phaseDeg": -77.246
      },
      {
        "freqHz": 94.0,
        "zRealOhm": 1.479,
        "zImagOhm": -6.392,
        "negZImagOhm": 6.392,
        "zMagOhm": 6.561,
        "phaseDeg": -76.97
      },
      {
        "freqHz": 103.0,
        "zRealOhm": 1.414,
        "zImagOhm": -5.888,
        "negZImagOhm": 5.888,
        "zMagOhm": 6.055,
        "phaseDeg": -76.499
      },
      {
        "freqHz": 113.0,
        "zRealOhm": 1.318,
        "zImagOhm": -5.427,
        "negZImagOhm": 5.427,
        "zMagOhm": 5.585,
        "phaseDeg": -76.346
      },
      {
        "freqHz": 124.0,
        "zRealOhm": 1.263,
        "zImagOhm": -5.002,
        "negZImagOhm": 5.002,
        "zMagOhm": 5.159,
        "phaseDeg": -75.831
      },
      {
        "freqHz": 133.0,
        "zRealOhm": 1.221,
        "zImagOhm": -4.699,
        "negZImagOhm": 4.699,
        "zMagOhm": 4.855,
        "phaseDeg": -75.437
      },
      {
        "freqHz": 145.0,
        "zRealOhm": 1.143,
        "zImagOhm": -4.339,
        "negZImagOhm": 4.339,
        "zMagOhm": 4.487,
        "phaseDeg": -75.236
      },
      {
        "freqHz": 160.0,
        "zRealOhm": 1.082,
        "zImagOhm": -3.979,
        "negZImagOhm": 3.979,
        "zMagOhm": 4.124,
        "phaseDeg": -74.782
      },
      {
        "freqHz": 175.0,
        "zRealOhm": 1.037,
        "zImagOhm": -3.666,
        "negZImagOhm": 3.666,
        "zMagOhm": 3.81,
        "phaseDeg": -74.21
      },
      {
        "freqHz": 188.0,
        "zRealOhm": 1.004,
        "zImagOhm": -3.453,
        "negZImagOhm": 3.453,
        "zMagOhm": 3.596,
        "phaseDeg": -73.788
      },
      {
        "freqHz": 206.0,
        "zRealOhm": 0.958,
        "zImagOhm": -3.175,
        "negZImagOhm": 3.175,
        "zMagOhm": 3.317,
        "phaseDeg": -73.203
      },
      {
        "freqHz": 226.0,
        "zRealOhm": 0.908,
        "zImagOhm": -2.933,
        "negZImagOhm": 2.933,
        "zMagOhm": 3.07,
        "phaseDeg": -72.793
      },
      {
        "freqHz": 242.0,
        "zRealOhm": 0.887,
        "zImagOhm": -2.763,
        "negZImagOhm": 2.763,
        "zMagOhm": 2.902,
        "phaseDeg": -72.196
      },
      {
        "freqHz": 265.0,
        "zRealOhm": 0.849,
        "zImagOhm": -2.539,
        "negZImagOhm": 2.539,
        "zMagOhm": 2.677,
        "phaseDeg": -71.513
      },
      {
        "freqHz": 291.0,
        "zRealOhm": 0.827,
        "zImagOhm": -2.336,
        "negZImagOhm": 2.336,
        "zMagOhm": 2.478,
        "phaseDeg": -70.514
      },
      {
        "freqHz": 319.0,
        "zRealOhm": 0.777,
        "zImagOhm": -2.169,
        "negZImagOhm": 2.169,
        "zMagOhm": 2.305,
        "phaseDeg": -70.288
      },
      {
        "freqHz": 342.0,
        "zRealOhm": 0.763,
        "zImagOhm": -2.017,
        "negZImagOhm": 2.017,
        "zMagOhm": 2.156,
        "phaseDeg": -69.28
      },
      {
        "freqHz": 375.0,
        "zRealOhm": 0.724,
        "zImagOhm": -1.885,
        "negZImagOhm": 1.885,
        "zMagOhm": 2.019,
        "phaseDeg": -68.991
      },
      {
        "freqHz": 412.0,
        "zRealOhm": 0.719,
        "zImagOhm": -1.722,
        "negZImagOhm": 1.722,
        "zMagOhm": 1.866,
        "phaseDeg": -67.353
      },
      {
        "freqHz": 441.0,
        "zRealOhm": 0.699,
        "zImagOhm": -1.62,
        "negZImagOhm": 1.62,
        "zMagOhm": 1.764,
        "phaseDeg": -66.654
      },
      {
        "freqHz": 484.0,
        "zRealOhm": 0.662,
        "zImagOhm": -1.493,
        "negZImagOhm": 1.493,
        "zMagOhm": 1.633,
        "phaseDeg": -66.092
      },
      {
        "freqHz": 531.0,
        "zRealOhm": 0.665,
        "zImagOhm": -1.39,
        "negZImagOhm": 1.39,
        "zMagOhm": 1.541,
        "phaseDeg": -64.421
      },
      {
        "freqHz": 582.0,
        "zRealOhm": 0.618,
        "zImagOhm": -1.271,
        "negZImagOhm": 1.271,
        "zMagOhm": 1.414,
        "phaseDeg": -64.086
      },
      {
        "freqHz": 624.0,
        "zRealOhm": 0.612,
        "zImagOhm": -1.2,
        "negZImagOhm": 1.2,
        "zMagOhm": 1.347,
        "phaseDeg": -62.99
      },
      {
        "freqHz": 684.0,
        "zRealOhm": 0.615,
        "zImagOhm": -1.09,
        "negZImagOhm": 1.09,
        "zMagOhm": 1.252,
        "phaseDeg": -60.557
      },
      {
        "freqHz": 751.0,
        "zRealOhm": 0.587,
        "zImagOhm": -1.024,
        "negZImagOhm": 1.024,
        "zMagOhm": 1.18,
        "phaseDeg": -60.165
      },
      {
        "freqHz": 805.0,
        "zRealOhm": 0.588,
        "zImagOhm": -0.962,
        "negZImagOhm": 0.962,
        "zMagOhm": 1.128,
        "phaseDeg": -58.576
      },
      {
        "freqHz": 882.0,
        "zRealOhm": 0.553,
        "zImagOhm": -0.896,
        "negZImagOhm": 0.896,
        "zMagOhm": 1.053,
        "phaseDeg": -58.317
      },
      {
        "freqHz": 968.0,
        "zRealOhm": 0.535,
        "zImagOhm": -0.821,
        "negZImagOhm": 0.821,
        "zMagOhm": 0.98,
        "phaseDeg": -56.94
      },
      {
        "freqHz": 1061.0,
        "zRealOhm": 0.536,
        "zImagOhm": -0.748,
        "negZImagOhm": 0.748,
        "zMagOhm": 0.92,
        "phaseDeg": -54.353
      },
      {
        "freqHz": 1137.0,
        "zRealOhm": 0.532,
        "zImagOhm": -0.715,
        "negZImagOhm": 0.715,
        "zMagOhm": 0.891,
        "phaseDeg": -53.332
      },
      {
        "freqHz": 1247.0,
        "zRealOhm": 0.515,
        "zImagOhm": -0.663,
        "negZImagOhm": 0.663,
        "zMagOhm": 0.84,
        "phaseDeg": -52.153
      },
      {
        "freqHz": 1368.0,
        "zRealOhm": 0.498,
        "zImagOhm": -0.631,
        "negZImagOhm": 0.631,
        "zMagOhm": 0.804,
        "phaseDeg": -51.697
      },
      {
        "freqHz": 1500.0,
        "zRealOhm": 0.511,
        "zImagOhm": -0.56,
        "negZImagOhm": 0.56,
        "zMagOhm": 0.758,
        "phaseDeg": -47.636
      },
      {
        "freqHz": 1608.0,
        "zRealOhm": 0.489,
        "zImagOhm": -0.528,
        "negZImagOhm": 0.528,
        "zMagOhm": 0.72,
        "phaseDeg": -47.217
      },
      {
        "freqHz": 1763.0,
        "zRealOhm": 0.484,
        "zImagOhm": -0.504,
        "negZImagOhm": 0.504,
        "zMagOhm": 0.699,
        "phaseDeg": -46.169
      },
      {
        "freqHz": 1934.0,
        "zRealOhm": 0.482,
        "zImagOhm": -0.47,
        "negZImagOhm": 0.47,
        "zMagOhm": 0.673,
        "phaseDeg": -44.314
      },
      {
        "freqHz": 2073.0,
        "zRealOhm": 0.476,
        "zImagOhm": -0.431,
        "negZImagOhm": 0.431,
        "zMagOhm": 0.642,
        "phaseDeg": -42.192
      },
      {
        "freqHz": 2273.0,
        "zRealOhm": 0.454,
        "zImagOhm": -0.412,
        "negZImagOhm": 0.412,
        "zMagOhm": 0.613,
        "phaseDeg": -42.219
      },
      {
        "freqHz": 2493.0,
        "zRealOhm": 0.473,
        "zImagOhm": -0.389,
        "negZImagOhm": 0.389,
        "zMagOhm": 0.612,
        "phaseDeg": -39.417
      },
      {
        "freqHz": 2734.0,
        "zRealOhm": 0.453,
        "zImagOhm": -0.355,
        "negZImagOhm": 0.355,
        "zMagOhm": 0.575,
        "phaseDeg": -38.103
      },
      {
        "freqHz": 2930.0,
        "zRealOhm": 0.462,
        "zImagOhm": -0.33,
        "negZImagOhm": 0.33,
        "zMagOhm": 0.568,
        "phaseDeg": -35.526
      },
      {
        "freqHz": 3213.0,
        "zRealOhm": 0.423,
        "zImagOhm": -0.303,
        "negZImagOhm": 0.303,
        "zMagOhm": 0.52,
        "phaseDeg": -35.588
      },
      {
        "freqHz": 3524.0,
        "zRealOhm": 0.438,
        "zImagOhm": -0.29,
        "negZImagOhm": 0.29,
        "zMagOhm": 0.525,
        "phaseDeg": -33.501
      },
      {
        "freqHz": 3777.0,
        "zRealOhm": 0.416,
        "zImagOhm": -0.273,
        "negZImagOhm": 0.273,
        "zMagOhm": 0.498,
        "phaseDeg": -33.264
      },
      {
        "freqHz": 4142.0,
        "zRealOhm": 0.425,
        "zImagOhm": -0.248,
        "negZImagOhm": 0.248,
        "zMagOhm": 0.493,
        "phaseDeg": -30.268
      },
      {
        "freqHz": 4542.0,
        "zRealOhm": 0.416,
        "zImagOhm": -0.22,
        "negZImagOhm": 0.22,
        "zMagOhm": 0.471,
        "phaseDeg": -27.9
      },
      {
        "freqHz": 4981.0,
        "zRealOhm": 0.42,
        "zImagOhm": -0.207,
        "negZImagOhm": 0.207,
        "zMagOhm": 0.468,
        "phaseDeg": -26.21
      },
      {
        "freqHz": 5338.0,
        "zRealOhm": 0.401,
        "zImagOhm": -0.212,
        "negZImagOhm": 0.212,
        "zMagOhm": 0.454,
        "phaseDeg": -27.901
      },
      {
        "freqHz": 5855.0,
        "zRealOhm": 0.408,
        "zImagOhm": -0.189,
        "negZImagOhm": 0.189,
        "zMagOhm": 0.449,
        "phaseDeg": -24.812
      },
      {
        "freqHz": 6421.0,
        "zRealOhm": 0.394,
        "zImagOhm": -0.176,
        "negZImagOhm": 0.176,
        "zMagOhm": 0.431,
        "phaseDeg": -24.153
      },
      {
        "freqHz": 7041.0,
        "zRealOhm": 0.384,
        "zImagOhm": -0.16,
        "negZImagOhm": 0.16,
        "zMagOhm": 0.416,
        "phaseDeg": -22.672
      },
      {
        "freqHz": 7546.0,
        "zRealOhm": 0.377,
        "zImagOhm": -0.154,
        "negZImagOhm": 0.154,
        "zMagOhm": 0.407,
        "phaseDeg": -22.179
      },
      {
        "freqHz": 8276.0,
        "zRealOhm": 0.383,
        "zImagOhm": -0.142,
        "negZImagOhm": 0.142,
        "zMagOhm": 0.409,
        "phaseDeg": -20.34
      },
      {
        "freqHz": 9076.0,
        "zRealOhm": 0.382,
        "zImagOhm": -0.14,
        "negZImagOhm": 0.14,
        "zMagOhm": 0.407,
        "phaseDeg": -20.172
      },
      {
        "freqHz": 9726.0,
        "zRealOhm": 0.367,
        "zImagOhm": -0.121,
        "negZImagOhm": 0.121,
        "zMagOhm": 0.387,
        "phaseDeg": -18.219
      },
      {
        "freqHz": 10667.0,
        "zRealOhm": 0.378,
        "zImagOhm": -0.109,
        "negZImagOhm": 0.109,
        "zMagOhm": 0.393,
        "phaseDeg": -16.059
      },
      {
        "freqHz": 11698.0,
        "zRealOhm": 0.359,
        "zImagOhm": -0.104,
        "negZImagOhm": 0.104,
        "zMagOhm": 0.374,
        "phaseDeg": -16.199
      },
      {
        "freqHz": 12829.0,
        "zRealOhm": 0.375,
        "zImagOhm": -0.105,
        "negZImagOhm": 0.105,
        "zMagOhm": 0.39,
        "phaseDeg": -15.685
      },
      {
        "freqHz": 13749.0,
        "zRealOhm": 0.366,
        "zImagOhm": -0.096,
        "negZImagOhm": 0.096,
        "zMagOhm": 0.378,
        "phaseDeg": -14.675
      },
      {
        "freqHz": 15078.0,
        "zRealOhm": 0.347,
        "zImagOhm": -0.075,
        "negZImagOhm": 0.075,
        "zMagOhm": 0.355,
        "phaseDeg": -12.208
      },
      {
        "freqHz": 16536.0,
        "zRealOhm": 0.358,
        "zImagOhm": -0.084,
        "negZImagOhm": 0.084,
        "zMagOhm": 0.367,
        "phaseDeg": -13.149
      },
      {
        "freqHz": 18134.0,
        "zRealOhm": 0.374,
        "zImagOhm": -0.06,
        "negZImagOhm": 0.06,
        "zMagOhm": 0.378,
        "phaseDeg": -9.172
      },
      {
        "freqHz": 19434.0,
        "zRealOhm": 0.352,
        "zImagOhm": -0.049,
        "negZImagOhm": 0.049,
        "zMagOhm": 0.355,
        "phaseDeg": -7.91
      },
      {
        "freqHz": 21313.0,
        "zRealOhm": 0.315,
        "zImagOhm": -0.034,
        "negZImagOhm": 0.034,
        "zMagOhm": 0.317,
        "phaseDeg": -6.137
      },
      {
        "freqHz": 23374.0,
        "zRealOhm": 0.318,
        "zImagOhm": -0.017,
        "negZImagOhm": 0.017,
        "zMagOhm": 0.318,
        "phaseDeg": -3.026
      },
      {
        "freqHz": 25049.0,
        "zRealOhm": 0.361,
        "zImagOhm": -0.008,
        "negZImagOhm": 0.008,
        "zMagOhm": 0.361,
        "phaseDeg": -1.242
      },
      {
        "freqHz": 27471.0,
        "zRealOhm": 0.3,
        "zImagOhm": -0.009,
        "negZImagOhm": 0.009,
        "zMagOhm": 0.301,
        "phaseDeg": -1.713
      },
      {
        "freqHz": 30127.0,
        "zRealOhm": 0.316,
        "zImagOhm": -0.018,
        "negZImagOhm": 0.018,
        "zMagOhm": 0.317,
        "phaseDeg": -3.206
      },
      {
        "freqHz": 33039.0,
        "zRealOhm": 0.31,
        "zImagOhm": 0.105,
        "negZImagOhm": -0.105,
        "zMagOhm": 0.328,
        "phaseDeg": 18.733
      },
      {
        "freqHz": 35407.0,
        "zRealOhm": 0.191,
        "zImagOhm": -0.029,
        "negZImagOhm": 0.029,
        "zMagOhm": 0.193,
        "phaseDeg": -8.561
      },
      {
        "freqHz": 38830.0,
        "zRealOhm": 0.393,
        "zImagOhm": -0.09,
        "negZImagOhm": 0.09,
        "zMagOhm": 0.403,
        "phaseDeg": -12.955
      },
      {
        "freqHz": 42585.0,
        "zRealOhm": 0.22,
        "zImagOhm": -0.073,
        "negZImagOhm": 0.073,
        "zMagOhm": 0.232,
        "phaseDeg": -18.343
      },
      {
        "freqHz": 45637.0,
        "zRealOhm": 0.395,
        "zImagOhm": -0.039,
        "negZImagOhm": 0.039,
        "zMagOhm": 0.397,
        "phaseDeg": -5.618
      },
      {
        "freqHz": 50049.0,
        "zRealOhm": 0.273,
        "zImagOhm": -0.028,
        "negZImagOhm": 0.028,
        "zMagOhm": 0.274,
        "phaseDeg": -5.81
      },
      {
        "freqHz": 54888.0,
        "zRealOhm": 0.239,
        "zImagOhm": 0.045,
        "negZImagOhm": -0.045,
        "zMagOhm": 0.244,
        "phaseDeg": 10.558
      },
      {
        "freqHz": 60194.0,
        "zRealOhm": 0.366,
        "zImagOhm": 0.131,
        "negZImagOhm": -0.131,
        "zMagOhm": 0.388,
        "phaseDeg": 19.755
      },
      {
        "freqHz": 64508.0,
        "zRealOhm": 0.293,
        "zImagOhm": 0.154,
        "negZImagOhm": -0.154,
        "zMagOhm": 0.331,
        "phaseDeg": 27.751
      },
      {
        "freqHz": 70745.0,
        "zRealOhm": 0.207,
        "zImagOhm": 0.119,
        "negZImagOhm": -0.119,
        "zMagOhm": 0.239,
        "phaseDeg": 29.854
      },
      {
        "freqHz": 77585.0,
        "zRealOhm": 0.162,
        "zImagOhm": 0.09,
        "negZImagOhm": -0.09,
        "zMagOhm": 0.186,
        "phaseDeg": 28.92
      },
      {
        "freqHz": 85086.0,
        "zRealOhm": 0.212,
        "zImagOhm": 0.234,
        "negZImagOhm": -0.234,
        "zMagOhm": 0.316,
        "phaseDeg": 47.794
      },
      {
        "freqHz": 91184.0,
        "zRealOhm": 0.325,
        "zImagOhm": 0.087,
        "negZImagOhm": -0.087,
        "zMagOhm": 0.336,
        "phaseDeg": 15.057
      },
      {
        "freqHz": 100000.0,
        "zRealOhm": 0.32,
        "zImagOhm": 0.222,
        "negZImagOhm": -0.222,
        "zMagOhm": 0.39,
        "phaseDeg": 34.67
      }
    ]
  }
];
