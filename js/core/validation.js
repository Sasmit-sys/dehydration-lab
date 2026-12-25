// js/core/validation.js
// Handles scientific confidence, risk flags, and qualitative sensory diagnosis.

export const VALIDATION_LEVELS = {
  CALIBRATED: "calibrated",
  LITERATURE_ESTIMATE: "literature_estimate",
  UNCALIBRATED: "uncalibrated"
};

/**
 * Wraps a calculation result with its validation status and warnings.
 */
export function wrapResult(value, unit, validationLevel, warnings = []) {
  return {
    value,
    unit,
    validationLevel,
    warnings,
    isExperimental: validationLevel !== VALIDATION_LEVELS.CALIBRATED
  };
}

/**
 * Generates Enzyme Risk Assessment.
 * Correction: Does NOT automatically prescribe a thermal schedule.
 */
export function assessEnzymeRisk(pretreatmentApplied, enzymeRiskLevel, cropName) {
  if (pretreatmentApplied) {
    return {
      status: "mitigated",
      message: `Pretreatment applied. Enzymatic browning risk for ${cropName} is significantly reduced.`
    };
  }

  if (enzymeRiskLevel === "critical" || enzymeRiskLevel === "high") {
    return {
      status: "unverified_risk",
      message: `⚠️ High Enzyme Risk: No validated thermal inactivation protocol exists for ${cropName} in this engine. Skipping pretreatment will likely result in enzymatic browning (PPO activity).`,
      recommendation: "Apply chemical pretreatment (e.g., 1% citric acid) or validate a specific thermal protocol for your equipment."
    };
  }

  return {
    status: "low_risk",
    message: `Enzyme risk for ${cropName} is low, but quality degradation may still occur without pretreatment.`
  };
}

/**
 * Generates Sensory Diagnosis without false precision.
 * Correction: Never infers numerical water activity from appearance alone.
 */
export function diagnoseSensory(visual, tactile, aroma) {
  const explanations = [];
  const verifications = [];

  if (visual === "glossy" || tactile === "sticky") {
    explanations.push("Residual surface moisture or high soluble-solids concentration (hygroscopicity).");
    explanations.push("Moisture redistribution from the core to the surface during cooling.");
    verifications.push("Measure water activity ($a_w$) directly using a meter.");
    verifications.push("Perform the 24-hour Jar Test to check for condensation.");
  }

  if (tactile === "hard_outside") {
    explanations.push("Case hardening: Surface dried too rapidly, trapping moisture inside.");
    verifications.push("Cut the thickest piece in half to check the core moisture.");
  }

  if (explanations.length === 0) {
    explanations.push("Observations align with standard drying progression.");
    verifications.push("Verify final moisture content against target specifications.");
  }

  return { explanations, verifications, confidence: "qualitative" };
}
