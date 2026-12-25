// js/core/kinetics.js
import { wbToDb } from './mass_balance.js';

const R_GAS = 8.314; // Universal gas constant J/(mol·K)

/**
 * Calculates the adjusted drying rate constant (k) based on temperature using the Arrhenius equation.
 */
export function getAdjustedK(kRef, Ea, tempC, tRefC = 50) {
  const T_K = tempC + 273.15;
  const T_ref_K = tRefC + 273.15;
  return kRef * Math.exp(-(Ea / R_GAS) * (1 / T_K - 1 / T_ref_K));
}

/**
 * Calculates thickness adjustment factor.
 * Based on Fick's law approximation: time scales with the square of thickness.
 */
export function getThicknessFactor(thicknessMm, refThicknessMm = 5) {
  return Math.pow(thicknessMm / refThicknessMm, 2);
}

/**
 * Calculates drying time using the Page Model: MR = exp(-k * t^n)
 * Solves for t: t = (-ln(MR) / k)^(1/n)
 */
export function calculatePageModelTime(initialMC_wb, targetMC_wb, equilibriumMC_wb, k, n = 1.0) {
  const M0_db = wbToDb(initialMC_wb);
  const Mf_db = wbToDb(targetMC_wb);
  const Me_db = wbToDb(equilibriumMC_wb);

  if (Mf_db <= Me_db) {
    throw new Error("Target moisture cannot be lower than or equal to equilibrium moisture.");
  }

  const MR = (Mf_db - Me_db) / (M0_db - Me_db);
  if (MR <= 0 || MR >= 1) return 0;

  return Math.pow(-Math.log(MR) / k, 1 / n);
}

/**
 * Calculates total drying time for a multi-phase schedule.
 */
export function calculateMultiPhaseTime(phases, initialMC_wb, targetMC_wb, equilibriumMC_wb) {
  let currentMC_wb = initialMC_wb;
  let totalTimeHours = 0;
  const phaseBreakdown = [];
  const totalMoistureDrop = initialMC_wb - targetMC_wb;

  for (const phase of phases) {
    const kAdj = getAdjustedK(phase.kRef, phase.Ea || 30000, phase.tempC, 50); // Default Ea ~30 kJ/mol
    const thickFactor = getThicknessFactor(phase.thicknessMm, 5);
    const effectiveK = kAdj / thickFactor;
    
    // Allocate moisture drop proportionally to the phase's duration percentage
    const phaseMoistureDrop = totalMoistureDrop * (phase.durationPercent / 100);
    const phaseTargetMC_wb = Math.max(equilibriumMC_wb + 0.1, currentMC_wb - phaseMoistureDrop);
    
    const phaseTime = calculatePageModelTime(
      currentMC_wb, 
      phaseTargetMC_wb, 
      equilibriumMC_wb, 
      effectiveK, 
      phase.n || 1.0
    );
    
    totalTimeHours += phaseTime;
    phaseBreakdown.push({
      tempC: phase.tempC,
      durationPercent: phase.durationPercent,
      estimatedTimeHours: parseFloat(phaseTime.toFixed(1)),
      targetMC_wb: parseFloat(phaseTargetMC_wb.toFixed(1))
    });
    
    currentMC_wb = phaseTargetMC_wb;
  }

  return {
    totalTimeHours: parseFloat(totalTimeHours.toFixed(1)),
    phaseBreakdown
  };
}
