// js/core/mass_balance.js
// Pure math for mass balance and moisture conversions.

/**
 * Converts Wet Basis Moisture (%) to Dry Basis Moisture (g water / g solids)
 */
export function wbToDb(wbPercent) {
  if (wbPercent >= 100) return Infinity;
  if (wbPercent <= 0) return 0;
  return wbPercent / (100 - wbPercent);
}

/**
 * Converts Dry Basis Moisture to Wet Basis Moisture (%)
 */
export function dbToWb(dbValue) {
  if (dbValue <= 0) return 0;
  return (dbValue / (1 + dbValue)) * 100;
}

/**
 * Calculates final weight, water removed, and yield based on mass balance.
 * Formula: W2 = W1 * (100 - M1) / (100 - M2)
 */
export function calculateYield(initialWeightKg, initialMC_wb, finalMC_wb) {
  const initialSolidsKg = initialWeightKg * (1 - (initialMC_wb / 100));
  const finalWeightKg = initialSolidsKg / (1 - (finalMC_wb / 100));
  const waterRemovedKg = initialWeightKg - finalWeightKg;
  const yieldPercent = (finalWeightKg / initialWeightKg) * 100;

  return {
    initialSolidsKg: parseFloat(initialSolidsKg.toFixed(3)),
    finalWeightKg: parseFloat(finalWeightKg.toFixed(3)),
    waterRemovedKg: parseFloat(waterRemovedKg.toFixed(3)),
    yieldPercent: parseFloat(yieldPercent.toFixed(2))
  };
}
