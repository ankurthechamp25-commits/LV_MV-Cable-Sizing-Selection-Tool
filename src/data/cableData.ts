
export interface CableSpec {
  size: number; // sqmm
  currentGround: number; // Amps
  currentDuct: number; // Amps
  currentAir: number; // Amps
  voltageDrop: number; // mV/A/m
  r20?: number; // DC resistance at 20C
  x?: number; // Reactance
  diameter?: number; // Nominal conductor diameter (mm)
  insulationThickness?: number; // Nominal insulation thickness (mm)
  overallDiameter?: number; // Nominal overall diameter (mm)
  mass?: number; // Approx mass (Kg/m)
}

export interface RatingFactors {
  ambientAir: Record<number, number>;
  ambientGround: Record<number, number>;
  soilResistivity: Record<number, number>;
}

export const LV_COPPER_XLPE_1C: CableSpec[] = [
  { size: 1.5, currentGround: 32, currentDuct: 28, currentAir: 28, voltageDrop: 26.8156, r20: 12.1, x: 0.115, mass: 0.052 },
  { size: 2.5, currentGround: 42, currentDuct: 36, currentAir: 37, voltageDrop: 16.4013, r20: 7.41, x: 0.107, mass: 0.075 },
  { size: 4, currentGround: 54, currentDuct: 46, currentAir: 49, voltageDrop: 10.2083, r20: 4.61, x: 0.101, mass: 0.105 },
  { size: 6, currentGround: 68, currentDuct: 58, currentAir: 63, voltageDrop: 6.8180, r20: 3.08, x: 0.096, mass: 0.135 },
  { size: 10, currentGround: 90, currentDuct: 77, currentAir: 86, voltageDrop: 4.0509, r20: 1.83, x: 0.091, mass: 0.195 },
  { size: 16, currentGround: 115, currentDuct: 98, currentAir: 115, voltageDrop: 2.5470, r20: 1.15, x: 0.088, mass: 0.275 },
  { size: 25, currentGround: 150, currentDuct: 128, currentAir: 155, voltageDrop: 1.6151, r20: 0.727, x: 0.085, mass: 0.395 },
  { size: 35, currentGround: 180, currentDuct: 155, currentAir: 190, voltageDrop: 1.1689, r20: 0.524, x: 0.083, mass: 0.510 },
  { size: 50, currentGround: 215, currentDuct: 185, currentAir: 230, voltageDrop: 0.8673, r20: 0.387, x: 0.082, mass: 0.680 },
  { size: 70, currentGround: 265, currentDuct: 225, currentAir: 290, voltageDrop: 0.6075, r20: 0.268, x: 0.081, mass: 0.920 },
  { size: 95, currentGround: 315, currentDuct: 270, currentAir: 360, voltageDrop: 0.4458, r20: 0.193, x: 0.081, mass: 1.250 },
  { size: 120, currentGround: 360, currentDuct: 310, currentAir: 415, voltageDrop: 0.3616, r20: 0.153, x: 0.080, mass: 1.550 },
  { size: 150, currentGround: 405, currentDuct: 350, currentAir: 475, voltageDrop: 0.3028, r20: 0.124, x: 0.080, mass: 1.880 },
  { size: 185, currentGround: 460, currentDuct: 395, currentAir: 545, voltageDrop: 0.2532, r20: 0.0991, x: 0.080, mass: 2.320 },
  { size: 240, currentGround: 535, currentDuct: 460, currentAir: 645, voltageDrop: 0.2082, r20: 0.0754, x: 0.079, mass: 3.050 },
  { size: 300, currentGround: 605, currentDuct: 520, currentAir: 740, voltageDrop: 0.1812, r20: 0.0601, x: 0.079, mass: 3.780 },
  { size: 400, currentGround: 685, currentDuct: 585, currentAir: 855, voltageDrop: 0.1604, r20: 0.0470, x: 0.078, mass: 4.850 },
];

export const LV_AL_XLPE_1C: CableSpec[] = [
  { size: 1.5, currentGround: 25, currentDuct: 22, currentAir: 22, voltageDrop: 40.0845, r20: 18.1, x: 0.115, mass: 0.035 },
  { size: 2.5, currentGround: 33, currentDuct: 28, currentAir: 29, voltageDrop: 26.8156, r20: 12.1, x: 0.107, mass: 0.048 },
  { size: 4, currentGround: 42, currentDuct: 36, currentAir: 38, voltageDrop: 16.4012, r20: 7.41, x: 0.101, mass: 0.065 },
  { size: 6, currentGround: 53, currentDuct: 45, currentAir: 49, voltageDrop: 10.2082, r20: 4.61, x: 0.096, mass: 0.085 },
  { size: 10, currentGround: 70, currentDuct: 60, currentAir: 67, voltageDrop: 6.8178, r20: 3.08, x: 0.091, mass: 0.120 },
  { size: 16, currentGround: 90, currentDuct: 77, currentAir: 90, voltageDrop: 4.2236, r20: 1.91, x: 0.088, mass: 0.165 },
  { size: 25, currentGround: 115, currentDuct: 98, currentAir: 120, voltageDrop: 2.6679, r20: 1.20, x: 0.085, mass: 0.235 },
  { size: 35, currentGround: 140, currentDuct: 120, currentAir: 145, voltageDrop: 1.9252, r20: 0.868, x: 0.083, mass: 0.310 },
  { size: 50, currentGround: 165, currentDuct: 142, currentAir: 175, voltageDrop: 1.4252, r20: 0.641, x: 0.082, mass: 0.410 },
  { size: 70, currentGround: 205, currentDuct: 175, currentAir: 225, voltageDrop: 0.9895, r20: 0.443, x: 0.081, mass: 0.560 },
  { size: 95, currentGround: 245, currentDuct: 210, currentAir: 280, voltageDrop: 0.7206, r20: 0.320, x: 0.081, mass: 0.750 },
  { size: 120, currentGround: 280, currentDuct: 240, currentAir: 325, voltageDrop: 0.5744, r20: 0.253, x: 0.080, mass: 0.920 },
  { size: 150, currentGround: 315, currentDuct: 270, currentAir: 370, voltageDrop: 0.4740, r20: 0.206, x: 0.080, mass: 1.120 },
  { size: 185, currentGround: 360, currentDuct: 305, currentAir: 425, voltageDrop: 0.3845, r20: 0.164, x: 0.080, mass: 1.380 },
  { size: 240, currentGround: 415, currentDuct: 355, currentAir: 505, voltageDrop: 0.3035, r20: 0.125, x: 0.079, mass: 1.780 },
  { size: 300, currentGround: 470, currentDuct: 405, currentAir: 580, voltageDrop: 0.2533, r20: 0.100, x: 0.079, mass: 2.180 },
  { size: 400, currentGround: 535, currentDuct: 460, currentAir: 675, voltageDrop: 0.2117, r20: 0.0778, x: 0.078, mass: 2.850 },
];

export const LV_COPPER_XLPE_3C: CableSpec[] = [
  { size: 1.5, currentGround: 25, currentDuct: 22, currentAir: 22, voltageDrop: 26.8156, r20: 12.1, x: 0.115, mass: 0.280 },
  { size: 2.5, currentGround: 34, currentDuct: 28, currentAir: 28, voltageDrop: 16.4013, r20: 7.41, x: 0.107, mass: 0.360 },
  { size: 4, currentGround: 44, currentDuct: 37, currentAir: 38, voltageDrop: 10.2083, r20: 4.61, x: 0.101, mass: 0.480 },
  { size: 6, currentGround: 55, currentDuct: 46, currentAir: 51, voltageDrop: 6.8180, r20: 3.08, x: 0.096, mass: 0.620 },
  { size: 10, currentGround: 72, currentDuct: 60, currentAir: 66, voltageDrop: 4.0509, r20: 1.83, x: 0.091, mass: 0.880 },
  { size: 16, currentGround: 95, currentDuct: 79, currentAir: 85, voltageDrop: 2.5470, r20: 1.15, x: 0.088, mass: 1.250 },
  { size: 25, currentGround: 122, currentDuct: 100, currentAir: 122, voltageDrop: 1.6151, r20: 0.727, x: 0.085, mass: 1.850 },
  { size: 35, currentGround: 146, currentDuct: 120, currentAir: 148, voltageDrop: 1.1689, r20: 0.524, x: 0.083, mass: 2.350 },
  { size: 50, currentGround: 175, currentDuct: 151, currentAir: 181, voltageDrop: 0.8673, r20: 0.387, x: 0.082, mass: 3.100 },
  { size: 70, currentGround: 212, currentDuct: 182, currentAir: 230, voltageDrop: 0.6075, r20: 0.268, x: 0.081, mass: 4.200 },
  { size: 95, currentGround: 253, currentDuct: 211, currentAir: 284, voltageDrop: 0.4458, r20: 0.193, x: 0.081, mass: 5.600 },
  { size: 120, currentGround: 290, currentDuct: 236, currentAir: 330, voltageDrop: 0.3616, r20: 0.153, x: 0.080, mass: 6.900 },
  { size: 150, currentGround: 325, currentDuct: 271, currentAir: 375, voltageDrop: 0.3028, r20: 0.124, x: 0.080, mass: 8.400 },
  { size: 185, currentGround: 362, currentDuct: 308, currentAir: 431, voltageDrop: 0.2532, r20: 0.0991, x: 0.080, mass: 10.300 },
  { size: 240, currentGround: 418, currentDuct: 357, currentAir: 512, voltageDrop: 0.2082, r20: 0.0754, x: 0.079, mass: 13.500 },
  { size: 300, currentGround: 467, currentDuct: 406, currentAir: 582, voltageDrop: 0.1812, r20: 0.0601, x: 0.079, mass: 16.800 },
  { size: 400, currentGround: 518, currentDuct: 439, currentAir: 661, voltageDrop: 0.1604, r20: 0.0470, x: 0.078, mass: 21.500 },
];

export const MV_3_6_6KV_COPPER_XLPE_3C: CableSpec[] = [
  { size: 35, currentGround: 166, currentDuct: 157, currentAir: 198, voltageDrop: 1.050, r20: 0.524, x: 0.120, diameter: 7.0, insulationThickness: 2.5, overallDiameter: 41.0, mass: 3.06 },
  { size: 50, currentGround: 196, currentDuct: 186, currentAir: 238, voltageDrop: 0.779, r20: 0.387, x: 0.116, diameter: 8.1, insulationThickness: 2.5, overallDiameter: 45.0, mass: 3.89 },
  { size: 70, currentGround: 239, currentDuct: 227, currentAir: 296, voltageDrop: 0.542, r20: 0.268, x: 0.107, diameter: 9.8, insulationThickness: 2.5, overallDiameter: 49.0, mass: 4.80 },
  { size: 95, currentGround: 285, currentDuct: 271, currentAir: 361, voltageDrop: 0.395, r20: 0.193, x: 0.103, diameter: 11.3, insulationThickness: 2.5, overallDiameter: 52.0, mass: 5.69 },
  { size: 120, currentGround: 323, currentDuct: 308, currentAir: 417, voltageDrop: 0.316, r20: 0.153, x: 0.099, diameter: 12.9, insulationThickness: 2.5, overallDiameter: 56.0, mass: 6.69 },
  { size: 150, currentGround: 361, currentDuct: 343, currentAir: 473, voltageDrop: 0.261, r20: 0.124, x: 0.097, diameter: 13.9, insulationThickness: 2.5, overallDiameter: 58.0, mass: 7.62 },
  { size: 185, currentGround: 406, currentDuct: 387, currentAir: 543, voltageDrop: 0.213, r20: 0.0991, x: 0.093, diameter: 15.9, insulationThickness: 2.5, overallDiameter: 63.0, mass: 8.94 },
  { size: 240, currentGround: 469, currentDuct: 447, currentAir: 641, voltageDrop: 0.168, r20: 0.0754, x: 0.091, diameter: 18.1, insulationThickness: 2.6, overallDiameter: 69.0, mass: 11.00 },
  { size: 300, currentGround: 526, currentDuct: 504, currentAir: 735, voltageDrop: 0.140, r20: 0.0601, x: 0.090, diameter: 19.8, insulationThickness: 2.8, overallDiameter: 75.0, mass: 13.80 },
  { size: 400, currentGround: 590, currentDuct: 564, currentAir: 845, voltageDrop: 0.116, r20: 0.0470, x: 0.087, diameter: 22.9, insulationThickness: 3.0, overallDiameter: 84.0, mass: 16.92 },
];

export const MV_3_6_6KV_AL_XLPE_3C: CableSpec[] = [
  { size: 35, currentGround: 129, currentDuct: 122, currentAir: 154, voltageDrop: 1.662, r20: 0.868, x: 0.110, diameter: 7.0, insulationThickness: 2.5, overallDiameter: 40.0, mass: 2.42 },
  { size: 50, currentGround: 152, currentDuct: 144, currentAir: 184, voltageDrop: 1.232, r20: 0.641, x: 0.105, diameter: 8.1, insulationThickness: 2.5, overallDiameter: 44.0, mass: 3.06 },
  { size: 70, currentGround: 186, currentDuct: 176, currentAir: 230, voltageDrop: 0.887, r20: 0.443, x: 0.097, diameter: 9.8, insulationThickness: 2.5, overallDiameter: 49.0, mass: 3.53 },
  { size: 95, currentGround: 221, currentDuct: 210, currentAir: 280, voltageDrop: 0.663, r20: 0.320, x: 0.093, diameter: 11.3, insulationThickness: 2.5, overallDiameter: 51.0, mass: 4.04 },
  { size: 120, currentGround: 252, currentDuct: 240, currentAir: 324, voltageDrop: 0.539, r20: 0.253, x: 0.090, diameter: 12.9, insulationThickness: 2.5, overallDiameter: 55.0, mass: 4.57 },
  { size: 150, currentGround: 281, currentDuct: 267, currentAir: 368, voltageDrop: 0.453, r20: 0.206, x: 0.088, diameter: 13.9, insulationThickness: 2.5, overallDiameter: 58.0, mass: 5.00 },
  { size: 185, currentGround: 317, currentDuct: 303, currentAir: 424, voltageDrop: 0.373, r20: 0.164, x: 0.085, diameter: 15.9, insulationThickness: 2.5, overallDiameter: 62.0, mass: 5.72 },
  { size: 240, currentGround: 367, currentDuct: 351, currentAir: 502, voltageDrop: 0.301, r20: 0.125, x: 0.083, diameter: 18.1, insulationThickness: 2.6, overallDiameter: 68.0, mass: 6.62 },
  { size: 300, currentGround: 414, currentDuct: 397, currentAir: 577, voltageDrop: 0.250, r20: 0.100, x: 0.082, diameter: 19.8, insulationThickness: 2.8, overallDiameter: 75.0, mass: 8.50 },
  { size: 400, currentGround: 470, currentDuct: 451, currentAir: 673, voltageDrop: 0.205, r20: 0.0778, x: 0.080, diameter: 22.9, insulationThickness: 3.0, overallDiameter: 83.0, mass: 10.14 },
];

export const MV_6_10KV_COPPER_XLPE_3C: CableSpec[] = [
  { size: 35, currentGround: 154, currentDuct: 134, currentAir: 172, voltageDrop: 1.046, r20: 0.524, x: 0.109, diameter: 7.0, insulationThickness: 3.4, overallDiameter: 41.0, mass: 3.06 },
  { size: 50, currentGround: 181, currentDuct: 158, currentAir: 205, voltageDrop: 0.781, r20: 0.387, x: 0.104, diameter: 8.1, insulationThickness: 3.4, overallDiameter: 45.0, mass: 3.89 },
  { size: 70, currentGround: 220, currentDuct: 194, currentAir: 253, voltageDrop: 0.559, r20: 0.268, x: 0.096, diameter: 9.8, insulationThickness: 3.4, overallDiameter: 49.0, mass: 4.80 },
  { size: 95, currentGround: 263, currentDuct: 232, currentAir: 307, voltageDrop: 0.423, r20: 0.193, x: 0.093, diameter: 11.3, insulationThickness: 3.4, overallDiameter: 52.0, mass: 5.69 },
  { size: 120, currentGround: 298, currentDuct: 264, currentAir: 352, voltageDrop: 0.348, r20: 0.153, x: 0.090, diameter: 12.9, insulationThickness: 3.4, overallDiameter: 56.0, mass: 6.69 },
  { size: 150, currentGround: 332, currentDuct: 296, currentAir: 397, voltageDrop: 0.291, r20: 0.124, x: 0.088, diameter: 13.9, insulationThickness: 3.4, overallDiameter: 58.0, mass: 7.62 },
  { size: 185, currentGround: 374, currentDuct: 335, currentAir: 453, voltageDrop: 0.244, r20: 0.0991, x: 0.084, diameter: 15.9, insulationThickness: 3.4, overallDiameter: 63.0, mass: 8.94 },
  { size: 240, currentGround: 431, currentDuct: 387, currentAir: 529, voltageDrop: 0.200, r20: 0.0754, x: 0.083, diameter: 18.1, insulationThickness: 3.4, overallDiameter: 69.0, mass: 11.00 },
  { size: 300, currentGround: 482, currentDuct: 435, currentAir: 599, voltageDrop: 0.171, r20: 0.0601, x: 0.082, diameter: 19.8, insulationThickness: 3.4, overallDiameter: 75.0, mass: 13.80 },
  { size: 400, currentGround: 541, currentDuct: 492, currentAir: 683, voltageDrop: 0.147, r20: 0.0470, x: 0.080, diameter: 22.9, insulationThickness: 3.4, overallDiameter: 84.0, mass: 16.92 },
];


export const LV_AL_XLPE_3C: CableSpec[] = [
  { size: 1.5, currentGround: 20, currentDuct: 18, currentAir: 18, voltageDrop: 40.0845, mass: 0.210 },
  { size: 2.5, currentGround: 27, currentDuct: 23, currentAir: 23, voltageDrop: 26.8156, mass: 0.260 },
  { size: 4, currentGround: 34, currentDuct: 28, currentAir: 31, voltageDrop: 16.4012, mass: 0.330 },
  { size: 6, currentGround: 43, currentDuct: 37, currentAir: 45, voltageDrop: 10.2082, mass: 0.420 },
  { size: 10, currentGround: 57, currentDuct: 48, currentAir: 60, voltageDrop: 6.8178, mass: 0.580 },
  { size: 16, currentGround: 73, currentDuct: 61, currentAir: 70, voltageDrop: 4.2236, mass: 0.820 },
  { size: 25, currentGround: 96, currentDuct: 80, currentAir: 95, voltageDrop: 2.6679, mass: 1.150 },
  { size: 35, currentGround: 115, currentDuct: 96, currentAir: 117, voltageDrop: 1.9252, mass: 1.450 },
  { size: 50, currentGround: 134, currentDuct: 116, currentAir: 141, voltageDrop: 1.4252, mass: 1.850 },
  { size: 70, currentGround: 165, currentDuct: 141, currentAir: 177, voltageDrop: 0.9895, mass: 2.450 },
  { size: 95, currentGround: 198, currentDuct: 168, currentAir: 221, voltageDrop: 0.7206, mass: 3.200 },
  { size: 120, currentGround: 225, currentDuct: 189, currentAir: 257, voltageDrop: 0.5744, mass: 3.850 },
  { size: 150, currentGround: 252, currentDuct: 210, currentAir: 293, voltageDrop: 0.4740, mass: 4.650 },
  { size: 185, currentGround: 285, currentDuct: 243, currentAir: 338, voltageDrop: 0.3845, mass: 5.600 },
  { size: 240, currentGround: 330, currentDuct: 282, currentAir: 401, voltageDrop: 0.3035, mass: 7.200 },
  { size: 300, currentGround: 371, currentDuct: 316, currentAir: 459, voltageDrop: 0.2533, mass: 8.800 },
  { size: 400, currentGround: 423, currentDuct: 366, currentAir: 536, voltageDrop: 0.2117, mass: 11.200 },
];

export const LV_CU_PVC_3C: CableSpec[] = [
  { size: 1.5, currentGround: 21, currentDuct: 17, currentAir: 17, voltageDrop: 25.0857, mass: 0.310 },
  { size: 2.5, currentGround: 27, currentDuct: 24, currentAir: 24, voltageDrop: 15.3981, mass: 0.400 },
  { size: 4, currentGround: 36, currentDuct: 30, currentAir: 30, voltageDrop: 9.5513, mass: 0.530 },
  { size: 6, currentGround: 45, currentDuct: 38, currentAir: 39, voltageDrop: 6.3860, mass: 0.680 },
  { size: 10, currentGround: 60, currentDuct: 50, currentAir: 52, voltageDrop: 3.7920, mass: 0.960 },
  { size: 16, currentGround: 77, currentDuct: 64, currentAir: 66, voltageDrop: 2.3922, mass: 1.350 },
  { size: 25, currentGround: 99, currentDuct: 81, currentAir: 90, voltageDrop: 1.5125, mass: 1.950 },
  { size: 35, currentGround: 120, currentDuct: 99, currentAir: 110, voltageDrop: 1.0994, mass: 2.550 },
  { size: 50, currentGround: 145, currentDuct: 125, currentAir: 135, voltageDrop: 0.8157, mass: 3.350 },
  { size: 70, currentGround: 175, currentDuct: 150, currentAir: 165, voltageDrop: 0.5715, mass: 4.500 },
  { size: 95, currentGround: 210, currentDuct: 175, currentAir: 200, voltageDrop: 0.4232, mass: 5.950 },
  { size: 120, currentGround: 240, currentDuct: 195, currentAir: 230, voltageDrop: 0.3441, mass: 7.300 },
  { size: 150, currentGround: 270, currentDuct: 225, currentAir: 265, voltageDrop: 0.2908, mass: 8.900 },
  { size: 185, currentGround: 300, currentDuct: 255, currentAir: 305, voltageDrop: 0.2463, mass: 10.900 },
  { size: 240, currentGround: 345, currentDuct: 295, currentAir: 355, voltageDrop: 0.2061, mass: 14.200 },
  { size: 300, currentGround: 385, currentDuct: 335, currentAir: 400, voltageDrop: 0.1823, mass: 17.600 },
  { size: 400, currentGround: 425, currentDuct: 360, currentAir: 455, voltageDrop: 0.1639, mass: 22.500 },
];

export const LV_AL_PVC_3C: CableSpec[] = [
  { size: 1.5, currentGround: 16, currentDuct: 14, currentAir: 13, voltageDrop: 37.5415, mass: 0.240 },
  { size: 2.5, currentGround: 21, currentDuct: 18, currentAir: 18, voltageDrop: 25.0857, mass: 0.300 },
  { size: 4, currentGround: 28, currentDuct: 23, currentAir: 23, voltageDrop: 15.3980, mass: 0.380 },
  { size: 6, currentGround: 35, currentDuct: 30, currentAir: 30, voltageDrop: 9.5857, mass: 0.480 },
  { size: 10, currentGround: 46, currentDuct: 39, currentAir: 40, voltageDrop: 6.4030, mass: 0.660 },
  { size: 16, currentGround: 60, currentDuct: 50, currentAir: 51, voltageDrop: 3.9819, mass: 0.920 },
  { size: 25, currentGround: 76, currentDuct: 63, currentAir: 70, voltageDrop: 2.4956, mass: 1.250 },
  { size: 35, currentGround: 92, currentDuct: 77, currentAir: 86, voltageDrop: 1.8050, mass: 1.650 },
  { size: 50, currentGround: 110, currentDuct: 95, currentAir: 105, voltageDrop: 1.3399, mass: 2.100 },
  { size: 70, currentGround: 135, currentDuct: 115, currentAir: 130, voltageDrop: 0.9319, mass: 2.800 },
  { size: 95, currentGround: 165, currentDuct: 140, currentAir: 155, voltageDrop: 0.6794, mass: 3.650 },
  { size: 120, currentGround: 185, currentDuct: 155, currentAir: 180, voltageDrop: 0.5436, mass: 4.400 },
  { size: 150, currentGround: 210, currentDuct: 175, currentAir: 205, voltageDrop: 0.4503, mass: 5.300 },
  { size: 185, currentGround: 235, currentDuct: 200, currentAir: 240, voltageDrop: 0.3663, mass: 6.400 },
  { size: 240, currentGround: 275, currentDuct: 235, currentAir: 280, voltageDrop: 0.2928, mass: 8.200 },
  { size: 300, currentGround: 305, currentDuct: 260, currentAir: 315, voltageDrop: 0.2469, mass: 10.100 },
  { size: 400, currentGround: 335, currentDuct: 290, currentAir: 375, voltageDrop: 0.2088, mass: 12.800 },
];

export const MV_6_10KV_AL_XLPE_3C: CableSpec[] = [
  { size: 35, currentGround: 119, currentDuct: 104, currentAir: 133, voltageDrop: 1.662, r20: 0.868, x: 0.117, diameter: 6.8, insulationThickness: 3.4, overallDiameter: 40.0, mass: 2.42 },
  { size: 50, currentGround: 140, currentDuct: 123, currentAir: 159, voltageDrop: 1.232, r20: 0.641, x: 0.112, diameter: 7.9, insulationThickness: 3.4, overallDiameter: 44.0, mass: 3.06 },
  { size: 70, currentGround: 171, currentDuct: 150, currentAir: 196, voltageDrop: 0.887, r20: 0.443, x: 0.103, diameter: 9.7, insulationThickness: 3.4, overallDiameter: 49.0, mass: 3.53 },
  { size: 95, currentGround: 204, currentDuct: 180, currentAir: 238, voltageDrop: 0.663, r20: 0.320, x: 0.099, diameter: 11.0, insulationThickness: 3.4, overallDiameter: 51.0, mass: 4.04 },
  { size: 120, currentGround: 232, currentDuct: 206, currentAir: 274, voltageDrop: 0.539, r20: 0.253, x: 0.095, diameter: 12.6, insulationThickness: 3.4, overallDiameter: 55.0, mass: 4.57 },
  { size: 150, currentGround: 259, currentDuct: 231, currentAir: 309, voltageDrop: 0.453, r20: 0.206, x: 0.093, diameter: 13.9, insulationThickness: 3.4, overallDiameter: 58.0, mass: 5.00 },
  { size: 185, currentGround: 293, currentDuct: 262, currentAir: 354, voltageDrop: 0.373, r20: 0.164, x: 0.089, diameter: 15.6, insulationThickness: 3.4, overallDiameter: 62.0, mass: 5.72 },
  { size: 240, currentGround: 338, currentDuct: 304, currentAir: 415, voltageDrop: 0.301, r20: 0.125, x: 0.087, diameter: 17.6, insulationThickness: 3.4, overallDiameter: 68.0, mass: 6.62 },
  { size: 300, currentGround: 380, currentDuct: 343, currentAir: 472, voltageDrop: 0.250, r20: 0.100, x: 0.084, diameter: 19.7, insulationThickness: 3.4, overallDiameter: 75.0, mass: 8.50 },
  { size: 400, currentGround: 432, currentDuct: 393, currentAir: 545, voltageDrop: 0.205, r20: 0.0778, x: 0.081, diameter: 22.6, insulationThickness: 3.4, overallDiameter: 83.0, mass: 10.14 },
];

export const MV_8_7_15KV_COPPER_XLPE_3C: CableSpec[] = [
  { size: 35, currentGround: 166, currentDuct: 157, currentAir: 198, voltageDrop: 1.050, r20: 0.524, x: 0.134, diameter: 7.0, insulationThickness: 4.5, overallDiameter: 51.0, mass: 4.28 },
  { size: 50, currentGround: 196, currentDuct: 186, currentAir: 238, voltageDrop: 0.779, r20: 0.387, x: 0.128, diameter: 8.1, insulationThickness: 4.5, overallDiameter: 54.0, mass: 4.87 },
  { size: 70, currentGround: 239, currentDuct: 227, currentAir: 296, voltageDrop: 0.542, r20: 0.268, x: 0.118, diameter: 9.8, insulationThickness: 4.5, overallDiameter: 58.0, mass: 5.71 },
  { size: 95, currentGround: 285, currentDuct: 271, currentAir: 361, voltageDrop: 0.395, r20: 0.193, x: 0.113, diameter: 11.3, insulationThickness: 4.5, overallDiameter: 61.0, mass: 6.78 },
  { size: 120, currentGround: 323, currentDuct: 308, currentAir: 417, voltageDrop: 0.316, r20: 0.153, x: 0.109, diameter: 12.9, insulationThickness: 4.5, overallDiameter: 65.0, mass: 7.81 },
  { size: 150, currentGround: 361, currentDuct: 343, currentAir: 473, voltageDrop: 0.261, r20: 0.124, x: 0.107, diameter: 13.9, insulationThickness: 4.5, overallDiameter: 67.0, mass: 8.69 },
  { size: 185, currentGround: 406, currentDuct: 387, currentAir: 543, voltageDrop: 0.213, r20: 0.0991, x: 0.102, diameter: 15.9, insulationThickness: 4.5, overallDiameter: 74.0, mass: 10.89 },
  { size: 240, currentGround: 469, currentDuct: 447, currentAir: 641, voltageDrop: 0.168, r20: 0.0754, x: 0.098, diameter: 18.1, insulationThickness: 4.5, overallDiameter: 79.0, mass: 12.88 },
  { size: 300, currentGround: 526, currentDuct: 504, currentAir: 735, voltageDrop: 0.140, r20: 0.0601, x: 0.096, diameter: 19.8, insulationThickness: 4.5, overallDiameter: 83.0, mass: 14.99 },
  { size: 400, currentGround: 590, currentDuct: 564, currentAir: 845, voltageDrop: 0.116, r20: 0.0470, x: 0.092, diameter: 22.9, insulationThickness: 4.5, overallDiameter: 90.0, mass: 18.02 },
];

export const MV_8_7_15KV_AL_XLPE_3C: CableSpec[] = [
  { size: 35, currentGround: 119, currentDuct: 104, currentAir: 133, voltageDrop: 1.662, r20: 0.868, x: 0.126, diameter: 7.0, insulationThickness: 4.5, overallDiameter: 51.0, mass: 3.66 },
  { size: 50, currentGround: 140, currentDuct: 123, currentAir: 159, voltageDrop: 1.232, r20: 0.641, x: 0.120, diameter: 8.1, insulationThickness: 4.5, overallDiameter: 53.0, mass: 4.00 },
  { size: 70, currentGround: 171, currentDuct: 150, currentAir: 196, voltageDrop: 0.887, r20: 0.443, x: 0.110, diameter: 9.7, insulationThickness: 4.5, overallDiameter: 57.0, mass: 4.52 },
  { size: 95, currentGround: 204, currentDuct: 180, currentAir: 238, voltageDrop: 0.663, r20: 0.320, x: 0.106, diameter: 11.3, insulationThickness: 4.5, overallDiameter: 61.0, mass: 5.12 },
  { size: 120, currentGround: 232, currentDuct: 206, currentAir: 274, voltageDrop: 0.539, r20: 0.253, x: 0.102, diameter: 12.9, insulationThickness: 4.5, overallDiameter: 64.0, mass: 5.68 },
  { size: 150, currentGround: 259, currentDuct: 231, currentAir: 309, voltageDrop: 0.453, r20: 0.206, x: 0.099, diameter: 13.9, insulationThickness: 4.5, overallDiameter: 67.0, mass: 6.14 },
  { size: 185, currentGround: 293, currentDuct: 262, currentAir: 354, voltageDrop: 0.373, r20: 0.164, x: 0.095, diameter: 15.9, insulationThickness: 4.5, overallDiameter: 73.0, mass: 7.60 },
  { size: 240, currentGround: 338, currentDuct: 304, currentAir: 415, voltageDrop: 0.301, r20: 0.125, x: 0.092, diameter: 18.1, insulationThickness: 4.5, overallDiameter: 78.0, mass: 8.58 },
  { size: 300, currentGround: 380, currentDuct: 343, currentAir: 472, voltageDrop: 0.250, r20: 0.100, x: 0.089, diameter: 19.8, insulationThickness: 4.5, overallDiameter: 83.0, mass: 9.68 },
  { size: 400, currentGround: 432, currentDuct: 393, currentAir: 545, voltageDrop: 0.205, r20: 0.0778, x: 0.086, diameter: 22.9, insulationThickness: 4.5, overallDiameter: 90.0, mass: 11.25 },
];

export const MV_12_20KV_COPPER_XLPE_3C: CableSpec[] = [
  { size: 35, currentGround: 154, currentDuct: 134, currentAir: 172, voltageDrop: 1.046, r20: 0.524, x: 0.131, diameter: 7.0, insulationThickness: 5.5, overallDiameter: 56.0, mass: 4.79 },
  { size: 50, currentGround: 181, currentDuct: 158, currentAir: 205, voltageDrop: 0.781, r20: 0.387, x: 0.125, diameter: 8.1, insulationThickness: 5.5, overallDiameter: 58.0, mass: 5.43 },
  { size: 70, currentGround: 220, currentDuct: 194, currentAir: 253, voltageDrop: 0.559, r20: 0.268, x: 0.115, diameter: 9.8, insulationThickness: 5.5, overallDiameter: 62.0, mass: 6.36 },
  { size: 95, currentGround: 263, currentDuct: 232, currentAir: 307, voltageDrop: 0.423, r20: 0.193, x: 0.111, diameter: 11.3, insulationThickness: 5.5, overallDiameter: 66.0, mass: 7.39 },
  { size: 120, currentGround: 298, currentDuct: 264, currentAir: 352, voltageDrop: 0.348, r20: 0.153, x: 0.106, diameter: 12.9, insulationThickness: 5.5, overallDiameter: 71.0, mass: 9.11 },
  { size: 150, currentGround: 332, currentDuct: 296, currentAir: 397, voltageDrop: 0.291, r20: 0.124, x: 0.104, diameter: 13.9, insulationThickness: 5.5, overallDiameter: 74.0, mass: 10.08 },
  { size: 185, currentGround: 374, currentDuct: 335, currentAir: 453, voltageDrop: 0.244, r20: 0.0991, x: 0.099, diameter: 15.9, insulationThickness: 5.5, overallDiameter: 78.0, mass: 11.58 },
  { size: 240, currentGround: 431, currentDuct: 387, currentAir: 529, voltageDrop: 0.200, r20: 0.0754, x: 0.095, diameter: 18.1, insulationThickness: 5.5, overallDiameter: 83.0, mass: 13.62 },
  { size: 300, currentGround: 482, currentDuct: 435, currentAir: 599, voltageDrop: 0.171, r20: 0.0601, x: 0.093, diameter: 19.8, insulationThickness: 5.5, overallDiameter: 88.0, mass: 15.71 },
  { size: 400, currentGround: 541, currentDuct: 492, currentAir: 683, voltageDrop: 0.147, r20: 0.0470, x: 0.089, diameter: 22.9, insulationThickness: 5.5, overallDiameter: 89.0, mass: 17.45 },
];

export const MV_12_20KV_AL_XLPE_3C: CableSpec[] = [
  { size: 35, currentGround: 119, currentDuct: 104, currentAir: 133, voltageDrop: 1.662, r20: 0.868, x: 0.133, diameter: 7.0, insulationThickness: 5.5, overallDiameter: 55.0, mass: 4.17 },
  { size: 50, currentGround: 140, currentDuct: 123, currentAir: 159, voltageDrop: 1.232, r20: 0.641, x: 0.126, diameter: 8.1, insulationThickness: 5.5, overallDiameter: 58.0, mass: 4.52 },
  { size: 70, currentGround: 171, currentDuct: 150, currentAir: 196, voltageDrop: 0.887, r20: 0.443, x: 0.116, diameter: 9.7, insulationThickness: 5.5, overallDiameter: 62.0, mass: 5.13 },
  { size: 95, currentGround: 204, currentDuct: 180, currentAir: 238, voltageDrop: 0.663, r20: 0.320, x: 0.111, diameter: 11.3, insulationThickness: 5.5, overallDiameter: 65.0, mass: 5.69 },
  { size: 120, currentGround: 232, currentDuct: 206, currentAir: 274, voltageDrop: 0.539, r20: 0.253, x: 0.107, diameter: 12.9, insulationThickness: 5.5, overallDiameter: 70.0, mass: 6.95 },
  { size: 150, currentGround: 259, currentDuct: 231, currentAir: 309, voltageDrop: 0.453, r20: 0.206, x: 0.104, diameter: 13.9, insulationThickness: 5.5, overallDiameter: 74.0, mass: 7.54 },
  { size: 185, currentGround: 293, currentDuct: 262, currentAir: 354, voltageDrop: 0.373, r20: 0.164, x: 0.100, diameter: 15.9, insulationThickness: 5.5, overallDiameter: 78.0, mass: 8.29 },
  { size: 240, currentGround: 338, currentDuct: 304, currentAir: 415, voltageDrop: 0.301, r20: 0.125, x: 0.096, diameter: 18.1, insulationThickness: 5.5, overallDiameter: 82.0, mass: 9.32 },
  { size: 300, currentGround: 380, currentDuct: 343, currentAir: 472, voltageDrop: 0.250, r20: 0.100, x: 0.093, diameter: 19.8, insulationThickness: 5.5, overallDiameter: 87.0, mass: 10.40 },
  { size: 400, currentGround: 432, currentDuct: 393, currentAir: 545, voltageDrop: 0.205, r20: 0.0778, x: 0.089, diameter: 22.9, insulationThickness: 5.5, overallDiameter: 88.0, mass: 10.65 },
];

export const MV_18_30KV_COPPER_XLPE_3C: CableSpec[] = [
  { size: 50, currentGround: 181, currentDuct: 158, currentAir: 205, voltageDrop: 0.781, r20: 0.387, x: 0.140, diameter: 8.1, insulationThickness: 8.0, overallDiameter: 72.0, mass: 7.72 },
  { size: 70, currentGround: 220, currentDuct: 194, currentAir: 253, voltageDrop: 0.559, r20: 0.268, x: 0.129, diameter: 9.8, insulationThickness: 8.0, overallDiameter: 76.0, mass: 8.69 },
  { size: 95, currentGround: 263, currentDuct: 232, currentAir: 307, voltageDrop: 0.423, r20: 0.193, x: 0.123, diameter: 11.3, insulationThickness: 8.0, overallDiameter: 80.0, mass: 9.85 },
  { size: 120, currentGround: 298, currentDuct: 264, currentAir: 352, voltageDrop: 0.348, r20: 0.153, x: 0.118, diameter: 12.9, insulationThickness: 8.0, overallDiameter: 84.0, mass: 10.93 },
  { size: 150, currentGround: 332, currentDuct: 296, currentAir: 397, voltageDrop: 0.291, r20: 0.124, x: 0.115, diameter: 13.9, insulationThickness: 8.0, overallDiameter: 86.0, mass: 11.94 },
  { size: 185, currentGround: 374, currentDuct: 335, currentAir: 453, voltageDrop: 0.244, r20: 0.0991, x: 0.110, diameter: 15.9, insulationThickness: 8.0, overallDiameter: 91.0, mass: 13.62 },
  { size: 240, currentGround: 431, currentDuct: 387, currentAir: 529, voltageDrop: 0.200, r20: 0.0754, x: 0.105, diameter: 18.1, insulationThickness: 8.0, overallDiameter: 89.0, mass: 14.34 },
  { size: 300, currentGround: 482, currentDuct: 435, currentAir: 599, voltageDrop: 0.171, r20: 0.0601, x: 0.103, diameter: 19.8, insulationThickness: 8.0, overallDiameter: 93.0, mass: 16.43 },
  { size: 400, currentGround: 541, currentDuct: 492, currentAir: 683, voltageDrop: 0.147, r20: 0.0470, x: 0.098, diameter: 22.9, insulationThickness: 8.0, overallDiameter: 100.0, mass: 19.32 },
];

export const MV_18_30KV_AL_XLPE_3C: CableSpec[] = [
  { size: 50, currentGround: 140, currentDuct: 123, currentAir: 159, voltageDrop: 1.232, r20: 0.641, x: 0.141, diameter: 8.1, insulationThickness: 8.0, overallDiameter: 72.0, mass: 6.82 },
  { size: 70, currentGround: 171, currentDuct: 150, currentAir: 196, voltageDrop: 0.887, r20: 0.443, x: 0.129, diameter: 9.7, insulationThickness: 8.0, overallDiameter: 76.0, mass: 7.50 },
  { size: 95, currentGround: 204, currentDuct: 180, currentAir: 238, voltageDrop: 0.663, r20: 0.320, x: 0.124, diameter: 11.3, insulationThickness: 8.0, overallDiameter: 79.0, mass: 8.05 },
  { size: 120, currentGround: 232, currentDuct: 206, currentAir: 274, voltageDrop: 0.539, r20: 0.253, x: 0.119, diameter: 12.9, insulationThickness: 8.0, overallDiameter: 83.0, mass: 8.83 },
  { size: 150, currentGround: 259, currentDuct: 231, currentAir: 309, voltageDrop: 0.453, r20: 0.206, x: 0.115, diameter: 13.9, insulationThickness: 8.0, overallDiameter: 86.0, mass: 9.39 },
  { size: 185, currentGround: 293, currentDuct: 262, currentAir: 354, voltageDrop: 0.373, r20: 0.164, x: 0.110, diameter: 15.9, insulationThickness: 8.0, overallDiameter: 90.0, mass: 10.32 },
  { size: 240, currentGround: 338, currentDuct: 304, currentAir: 415, voltageDrop: 0.301, r20: 0.125, x: 0.106, diameter: 18.1, insulationThickness: 8.0, overallDiameter: 88.0, mass: 10.03 },
  { size: 300, currentGround: 380, currentDuct: 343, currentAir: 472, voltageDrop: 0.250, r20: 0.100, x: 0.103, diameter: 19.8, insulationThickness: 8.0, overallDiameter: 93.0, mass: 11.13 },
  { size: 400, currentGround: 432, currentDuct: 393, currentAir: 545, voltageDrop: 0.205, r20: 0.0778, x: 0.098, diameter: 22.9, insulationThickness: 8.0, overallDiameter: 100.0, mass: 12.48 },
];

export const FACTORS: RatingFactors = {

  ambientAir: {
    25: 1.14,
    30: 1.10,
    35: 1.04,
    40: 1.00,
    45: 0.95,
    50: 0.89
  },
  ambientGround: {
    15: 1.12,
    20: 1.08,
    25: 1.04,
    30: 1.00,
    35: 0.96,
    40: 0.91,
    45: 0.87
  },
  soilResistivity: {
    1.0: 1.15,
    1.2: 1.08,
    1.5: 1.00,
    2.0: 0.90,
    2.5: 0.83,
    3.0: 0.76
  }
};
