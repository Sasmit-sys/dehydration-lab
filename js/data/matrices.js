// js/data/matrices.js
// The 8 Composite Food Matrix Archetypes
// Strictly separates classification, defaults, and uncalibrated scientific parameters.

export const MATRIX_CLASSES = {
  1: {
    id: 1,
    name: "High-Moisture, High-Sugar, Acidic",
    defaults: {
      initialMoistureWB: 85,
      targetMoistureWB: 15,
      suggestedTempC: 50
    },
    characteristics: {
      sugar: "high", fiber: "medium", acidity: "high", fat: "low", cellWall: "cellulose"
    },
    kinetics: {
      model: null,
      parameters: null,
      validationStatus: "uncalibrated" 
    },
    enzymeRisk: "high" // Requires validated pretreatment
  },
  2: {
    id: 2,
    name: "High-Moisture, High-Sugar, Sub-Acid",
    defaults: { initialMoistureWB: 80, targetMoistureWB: 12, suggestedTempC: 50 },
    characteristics: { sugar: "high", fiber: "medium", acidity: "medium", fat: "low", cellWall: "cellulose" },
    kinetics: { model: null, parameters: null, validationStatus: "uncalibrated" },
    enzymeRisk: "critical" // Severe PPO activity
  },
  3: {
    id: 3,
    name: "Very-High-Moisture, Low-Sugar, Acidic",
    defaults: { initialMoistureWB: 92, targetMoistureWB: 15, suggestedTempC: 55 },
    characteristics: { sugar: "low", fiber: "medium", acidity: "high", fat: "low", cellWall: "cellulose" },
    kinetics: { model: null, parameters: null, validationStatus: "uncalibrated" },
    enzymeRisk: "medium"
  },
  4: {
    id: 4,
    name: "Very-High-Moisture, Low-Sugar, Low-Acid",
    defaults: { initialMoistureWB: 94, targetMoistureWB: 8, suggestedTempC: 55 },
    characteristics: { sugar: "low", fiber: "high", acidity: "low", fat: "low", cellWall: "cellulose" },
    kinetics: { model: null, parameters: null, validationStatus: "uncalibrated" },
    enzymeRisk: "critical" // Requires strict blanching
  },
  5: {
    id: 5,
    name: "Moderate-Moisture, Starch-Dominant",
    defaults: { initialMoistureWB: 75, targetMoistureWB: 10, suggestedTempC: 58 },
    characteristics: { sugar: "low", fiber: "high", acidity: "low", fat: "low", cellWall: "starch" },
    kinetics: { model: null, parameters: null, validationStatus: "uncalibrated" },
    enzymeRisk: "low"
  },
  6: {
    id: 6,
    name: "Low-Moisture, Aromatic/Oleoresin",
    defaults: { initialMoistureWB: 70, targetMoistureWB: 8, suggestedTempC: 40 },
    characteristics: { sugar: "low", fiber: "high", acidity: "low", fat: "medium", cellWall: "cellulose" },
    kinetics: { model: null, parameters: null, validationStatus: "uncalibrated" },
    enzymeRisk: "low"
  },
  7: {
    id: 7,
    name: "Non-Plant Cellular: Fungi & Chitin",
    defaults: { initialMoistureWB: 90, targetMoistureWB: 10, suggestedTempC: 50 },
    characteristics: { sugar: "low", fiber: "high", acidity: "low", fat: "low", cellWall: "chitin" },
    kinetics: { model: null, parameters: null, validationStatus: "uncalibrated" },
    enzymeRisk: "low"
  },
  8: {
    id: 8,
    name: "High-Protein, Pre-Fermented / Legume",
    defaults: { initialMoistureWB: 60, targetMoistureWB: 10, suggestedTempC: 48 },
    characteristics: { sugar: "low", fiber: "high", acidity: "low", fat: "low", cellWall: "protein" },
    kinetics: { model: null, parameters: null, validationStatus: "uncalibrated" },
    enzymeRisk: "medium"
  }
};

export function getMatrixDefaults(classId) {
  return MATRIX_CLASSES[classId]?.defaults || null;
}

export function getMatrixCharacteristics(classId) {
  return MATRIX_CLASSES[classId]?.characteristics || null;
}

export function getEnzymeRisk(classId) {
  return MATRIX_CLASSES[classId]?.enzymeRisk || "unknown";
}
