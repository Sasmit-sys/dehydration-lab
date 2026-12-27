// js/dehydration-engine-data.js
// Embedded data module to prevent fetch/CORS issues while maintaining clean separation.

export const MATRIX_CLASSES = {
    "1": {
        "name": "High-Moisture, High-Sugar, Acidic",
        "defaultMC": 85, "smc_max": 20, "eq_mc_wb": 3.5,
        "k_base": 0.338, "ea_kj_mol": 30.0,
        "sugar": "high", "fiber": "medium", "acid": "high", "fat": "low", "cellWall": "cellulose",
        "protocol": "Two-stage: 50-55°C initial, drop to 40-45°C final to prevent Maillard browning."
    },
    "2": {
        "name": "High-Moisture, High-Sugar, Sub-Acid",
        "defaultMC": 80, "smc_max": 15, "eq_mc_wb": 3.5,
        "k_base": 0.318, "ea_kj_mol": 32.0,
        "sugar": "high", "fiber": "medium", "acid": "medium", "fat": "low", "cellWall": "cellulose",
        "protocol": "Mandatory pre-treatment (citric acid/blanching). Strict final MC ≤12-15%."
    },
    "3": {
        "name": "Very-High-Moisture, Low-Sugar, Acidic",
        "defaultMC": 92, "smc_max": 15, "eq_mc_wb": 3.0,
        "k_base": 0.287, "ea_kj_mol": 28.0,
        "sugar": "low", "fiber": "medium", "acid": "high", "fat": "low", "cellWall": "cellulose",
        "protocol": "Steady airflow 50-60°C. Prone to cell collapse if dried too fast."
    },
    "4": {
        "name": "Very-High-Moisture, Low-Sugar, Low-Acid",
        "defaultMC": 94, "smc_max": 10, "eq_mc_wb": 2.5,
        "k_base": 0.4, "ea_kj_mol": 26.0,
        "sugar": "low", "fiber": "high", "acid": "low", "fat": "low", "cellWall": "cellulose",
        "protocol": "Strict blanching required. Must reach crisp/brittle state (≤8-10% MC) for a_w ≤ 0.60."
    },
    "5": {
        "name": "Moderate-Moisture, Starch-Dominant",
        "defaultMC": 75, "smc_max": 10, "eq_mc_wb": 3.0,
        "k_base": 0.45, "ea_kj_mol": 30.0,
        "sugar": "low", "fiber": "high", "acid": "low", "fat": "low", "cellWall": "starch",
        "protocol": "Thin slicing (3-5mm). 55-60°C after blanching. Do not exceed 65°C (starch gelatinization)."
    },
    "6": {
        "name": "Low-Moisture, Aromatic/Oleoresin",
        "defaultMC": 70, "smc_max": 10, "eq_mc_wb": 2.5,
        "k_base": 0.61, "ea_kj_mol": 34.0,
        "sugar": "low", "fiber": "high", "acid": "low", "fat": "low", "cellWall": "cellulose",
        "protocol": "Split approach: Thick rhizomes 55-60°C, delicate leaves/petals 35-42°C. Final MC ≤8-10%."
    },
    "7": {
        "name": "Non-Plant Cellular: Fungi & Chitin",
        "defaultMC": 90, "smc_max": 10, "eq_mc_wb": 2.5,
        "k_base": 0.45, "ea_kj_mol": 29.0,
        "sugar": "low", "fiber": "high", "acid": "low", "fat": "low", "cellWall": "chitin",
        "protocol": "High initial airflow 45-55°C. Do not wash heavily; brush clean to avoid saturating porous tissue."
    },
    "8": {
        "name": "High-Protein, Pre-Fermented / Legume",
        "defaultMC": 60, "smc_max": 12, "eq_mc_wb": 4.0,
        "k_base": 0.4, "ea_kj_mol": 36.0,
        "sugar": "low", "fiber": "high", "acid": "low", "fat": "low", "cellWall": "protein",
        "protocol": "Gentle, steady heat 45-50°C with controlled humidity/recirculation to prevent severe case hardening."
    }
};
