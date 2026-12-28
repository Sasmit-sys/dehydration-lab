// js/dehydration-engine-data.js
// Scientific categorization with corrected, safety-first water activity estimates

export const MATRIX_CLASSES = {
    "1": {
        name: "High Moisture, High Soluble Solids, High Organic Acids",
        examples: "Mango, Apple, Citrus, Pineapple, Papaya, Lychee, Grapes, Pear, Plum, Apricot, Kiwi, Peach, Pomegranate, Guava, Passion Fruit, Berries",
        defaultMC: 85, smc_max: 18, eq_mc_wb: 3.5, k_base: 0.338, ea_kj_mol: 30.0,
        sugar: "high", fiber: "medium", acid: "high", fat: "low",
        protocol: "Two-stage: 50-55°C initial, drop to 40-45°C final to prevent Maillard browning."
    },
    "2": {
        name: "High Moisture, High Soluble Solids, Low-Moderate Acids",
        examples: "Banana, Persimmon, Ripe Jackfruit, Sweet Cherry, Fig, Melon, Sapodilla, Custard Apple, Dates",
        defaultMC: 80, smc_max: 15, eq_mc_wb: 3.5, k_base: 0.318, ea_kj_mol: 32.0,
        sugar: "high", fiber: "medium", acid: "medium", fat: "low",
        protocol: "Mandatory pretreatment (citric acid/blanching). Strict final MC ≤12-15%."
    },
    "3": {
        name: "Very High Moisture, Low Soluble Solids, High Organic Acids",
        examples: "Tomato, Strawberry, Hog Plum, Lemon, Lime, Cranberry, Rhubarb, Tamarind, Sour Cherry, Green Mango",
        defaultMC: 92, smc_max: 15, eq_mc_wb: 3.0, k_base: 0.287, ea_kj_mol: 28.0,
        sugar: "low", fiber: "medium", acid: "high", fat: "low",
        protocol: "Steady airflow 50-60°C. Prone to cell collapse if dried too fast."
    },
    "4": {
        name: "Very High Moisture, Low Soluble Solids, Low Acids",
        examples: "Cucumber, Spinach, Cabbage, Lettuce, Celery, Cauliflower, Broccoli, Green Beans, Okra, Eggplant, Radish, Zucchini, Bell Pepper",
        defaultMC: 94, smc_max: 10, eq_mc_wb: 2.5, k_base: 0.4, ea_kj_mol: 26.0,
        sugar: "low", fiber: "high", acid: "low", fat: "low",
        protocol: "Strict blanching required. Must reach crisp/brittle state (≤8-10% MC) for a_w ≤ 0.60."
    },
    "5": {
        name: "Moderate Moisture, Starch-Dominant Structure",
        examples: "Potato, Sweet Potato, Taro, Yam, Pumpkin, Beetroot, Carrot, Turnip, Parsnip, Corn, Peas, Lentils",
        defaultMC: 75, smc_max: 10, eq_mc_wb: 3.0, k_base: 0.45, ea_kj_mol: 30.0,
        sugar: "low", fiber: "high", acid: "low", fat: "low",
        protocol: "Thin slicing (3-5mm). 55-60°C after blanching. Do not exceed 65°C (starch gelatinization). WARNING: Root crops like Cassava require proper detoxification (peeling, soaking, fermenting) BEFORE drying to remove cyanogenic glycosides. This tool does not cover detox protocols."
    },
    "6": {
        name: "Low Moisture, High Volatile Oils/Aromatic Compounds (Dried)",
        examples: "Dried Ginger, Dried Turmeric, Cardamom, Chili, Black Pepper, Mint, Oregano, Coriander, Rose Petals, Basil, Thyme, Rosemary, Cinnamon, Clove",
        defaultMC: 70, smc_max: 10, eq_mc_wb: 2.5, k_base: 0.61, ea_kj_mol: 34.0,
        sugar: "low", fiber: "high", acid: "low", fat: "low",
        protocol: "Split approach: Thick rhizomes 55-60°C, delicate leaves/petals 35-42°C. Final MC ≤8-10%."
    },
    "7": {
        name: "Non-Plant Cellular Structure (Fungi/Chitin-Based)",
        examples: "Shiitake, Oyster Mushroom, Button Mushroom, Portobello, Maitake, Lion's Mane, Morel, Truffle, Porcini",
        defaultMC: 90, smc_max: 10, eq_mc_wb: 2.5, k_base: 0.45, ea_kj_mol: 29.0,
        sugar: "low", fiber: "high", acid: "low", fat: "low",
        protocol: "High initial airflow 45-55°C. Do not wash heavily; brush clean to avoid saturating porous tissue."
    },
    "8": {
        name: "High Protein, Pre-Fermented or Legume-Based",
        examples: "Soybeans (Tempeh, Natto, Miso), Chickpeas, Lentils, Mung Beans, Black Gram, Pigeon Pea, Fermented Black Beans",
        defaultMC: 60, smc_max: 12, eq_mc_wb: 4.0, k_base: 0.4, ea_kj_mol: 36.0,
        sugar: "low", fiber: "high", acid: "low", fat: "low",
        protocol: "Gentle steady heat 45-50°C with controlled humidity/recirculation to prevent severe case hardening."
    }
};

// CORRECTED: Conservative, safety-first water activity estimates
// Format: { mcPercent: estimatedAw }
export const AW_ESTIMATION_TABLES = {
    "1": { 10: 0.45, 12: 0.50, 15: 0.58, 18: 0.65, 20: 0.72, 25: 0.80 },
    "2": { 8: 0.42, 10: 0.48, 12: 0.55, 15: 0.62, 18: 0.70, 22: 0.78 },
    "3": { 10: 0.40, 12: 0.47, 15: 0.55, 18: 0.62, 20: 0.68 },
    "4": { 6: 0.25, 8: 0.32, 10: 0.38, 12: 0.45, 15: 0.55 },
    "5": { 6: 0.28, 8: 0.35, 10: 0.42, 12: 0.50, 15: 0.58 },
    "6": { 6: 0.25, 8: 0.33, 10: 0.40, 12: 0.48, 15: 0.56 },
    "7": { 6: 0.28, 8: 0.36, 10: 0.44, 12: 0.52, 15: 0.60 },
    "8": { 8: 0.38, 10: 0.45, 12: 0.55, 15: 0.65, 18: 0.72 }
};

export const RR_BENCHMARKS = {
    "1": { excellent: 3.0, good: 2.2, acceptable: 1.7, note: "Fruits are rarely rehydrated; low RR is acceptable" },
    "2": { excellent: 3.0, good: 2.2, acceptable: 1.7, note: "Fruits are rarely rehydrated; low RR is acceptable" },
    "3": { excellent: 4.0, good: 3.0, acceptable: 2.2, note: "Tomatoes/strawberries should rehydrate well for cooking" },
    "4": { excellent: 5.5, good: 4.0, acceptable: 3.0, note: "Vegetables must rehydrate fully for culinary use" },
    "5": { excellent: 3.5, good: 2.8, acceptable: 2.2, note: "Starchy roots should soften evenly when rehydrated" },
    "6": { excellent: 3.0, good: 2.3, acceptable: 1.8, note: "Rhizomes should release flavor when rehydrated" },
    "7": { excellent: 4.5, good: 3.5, acceptable: 2.5, note: "Mushrooms must rehydrate to near-fresh texture" },
    "8": { excellent: 2.8, good: 2.2, acceptable: 1.8, note: "Legumes should soften without disintegrating" }
};

// STRICTER MICROBIAL THRESHOLDS
export const MICROBIAL_THRESHOLDS = {
    safe: { max: 0.60, label: "Safe", color: "success", description: "Mold growth inhibited. Shelf-stable for 6-12+ months in moisture-barrier packaging." },
    caution: { max: 0.65, label: "Caution", color: "warning", description: "Osmophilic yeast/mold risk. Requires moisture-barrier packaging + oxygen absorber. Shelf life 3-6 months." },
    risk: { max: 0.70, label: "High Risk", color: "danger", description: "Do NOT store sealed at room temperature. High mold risk. Consume immediately or return to dryer." },
    danger: { max: 1.0, label: "DANGER", color: "danger", description: "Toxin-producing mold (e.g., Aspergillus) risk. Product is UNSAFE for storage. Return to dryer immediately." }
};

// CORRECTED: Removed dangerous/incorrect food examples, fixed Tg advice
export const DEFECT_DIAGNOSIS = {
    visual: {
        "uniform": { cause: null, fix: null },
        "darkened": { cause: "Non-enzymatic browning (Maillard reaction) occurred during drying or storage.", fix: "Reduce final-phase temperature to 40-45°C. Ensure product is fully cooled before packaging." },
        "enzymatic_brown": { cause: "Enzymatic browning due to incomplete enzyme inactivation before drying.", fix: "Add a 1-2 hour pre-treatment phase at 65°C with exhaust closed (20-25% open) to raise product core above 60°C. Alternatively, use citric acid dip (1% solution for 10 min) before drying." },
        "glossy": { cause: "Sugar migration to surface (case hardening) or product was packaged while still warm, trapping moisture.", fix: "Cool product completely (to room temperature) before packaging. Reduce final-phase temperature. Check with 7-10 day jar test for residual moisture." },
        "mold": { cause: "Microbial growth due to insufficient drying (final MC too high) or packaging while warm.", fix: "DISCARD affected product. Ensure final MC is below the Safe Moisture Content (SMC) for this matrix class. Verify with 7-10 day jar test." },
        "spotted": { cause: "Uneven drying due to inconsistent slice thickness, overcrowded trays, or poor air circulation.", fix: "Slice uniformly to same thickness. Reduce tray load by 20%. Rotate trays mid-cycle." },
        "shriveled": { cause: "Excessive initial temperature caused rapid surface drying and cell collapse.", fix: "Start drying at lower temperature (45-50°C) with high airflow. Gradually increase temperature in later phases." }
    },
    tactile: {
        "perfect": { cause: null, fix: null },
        "sticky": { cause: "Final moisture too high for the sugar content, causing amorphous sugars to become rubbery and hygroscopic (above glass transition temperature, Tg).", fix: "Dry to a lower final MC (reduce by 2-3%). Do NOT add acid to fix this, as it lowers Tg and increases stickiness. Instead, use anti-caking agents, package with desiccants, or dry longer at 40°C with high exhaust." },
        "hard_outside": { cause: "Case hardening — surface sealed too quickly, trapping moisture inside.", fix: "Start at lower temperature (45-50°C) with 100% exhaust open for first 2 hours. Slice thinner (3-5mm)." },
        "brittle": { cause: "Over-drying or excessive temperature, causing cellular structure to become glassy and fragile.", fix: "Reduce total drying time by 10-15%. Lower final-phase temperature." },
        "tough": { cause: "Fiber over-drying or prolonged exposure to moderate heat, tightening the cellulose/chitin matrix.", fix: "Reduce total drying time. For high-fiber products, consider blanching before drying to soften cell walls." },
        "powdery": { cause: "Starch retrogradation (cooling recrystallization) or cellular collapse from rapid moisture loss.", fix: "Blanch starchy crops before drying to properly gelatinize starch. Dry at steady, moderate temperature (50-55°C)." }
    },
    aroma: {
        "pleasant": { cause: null, fix: null },
        "cooked": { cause: "Maillard reaction or caramelization from excessive temperature, especially in final phase.", fix: "Reduce final-phase temperature to 40-45°C." },
        "sour": { cause: "Fermentation began before or during drying due to slow initial drying or high ambient humidity.", fix: "Process within 4-6 hours of harvest. Start drying immediately at higher temperature (55-60°C) with 100% exhaust." },
        "rancid": { cause: "Lipid oxidation in high-fat products due to exposure to oxygen, light, or heat.", fix: "Dry at lower temperature (35-42°C). Use oxygen-barrier packaging (foil-lined). Add oxygen absorbers." },
        "none": { cause: "Volatile aroma compounds lost due to excessive temperature or over-d", fix: "Reduce drying temperature, especially for herbs/spices (35-42°C)." },
        "chemical": { cause: "Contamination from cleaning agents, fuel exhaust, or improper pre-treatment chemicals.", fix: "Ensure gas heater exhaust does not enter drying chamber. Rinse pre-treatment chemicals thoroughly. DISCARD affected batch." }
    },
    jar: {
        "clear": { cause: null, fix: null },
        "foggy": { cause: "Residual moisture is migrating from product core to surface and condensing in sealed jar. Product is NOT shelf-stable yet.", fix: "Return product to dryer for additional 1-2 hours at 45°C with high exhaust. Re-test with 7-10 day jar test after cooling." },
        "not_done": { cause: "Jar test not performed — shelf stability is unverified.", fix: "Place cooled product in a sealed glass jar for 7-10 days at room temperature to allow moisture to fully equilibrate. Check for condensation. If clear, product is shelf-stable." }
    }
};

export const MOUTHFEEL_DIAGNOSIS = {
    "crispy": {
        label: "Perfectly Crispy / Brittle", science: "Glassy State Achieved",
        explanation: "The product's moisture content is below its glass transition temperature (Tg). The amorphous sugars/starches are in a rigid, glassy state, producing a clean shatter when bitten.",
        fix: "PACKAGE IMMEDIATELY in moisture-barrier packaging (foil-lined bags with oxygen absorbers). If exposed to humid air, the product will absorb moisture, cross Tg, and become chewy/sticky within hours.",
        shelfLife: "6-12 months in moisture-barrier packaging"
        },
    "chewy": {
        label: "Perfectly Chewy / Leathery (Good)", science: "Rubbery State — Controlled",
        explanation: "The product is in the ideal rubbery state — moisture is high enough to keep sugars plasticized, but low enough to prevent stickiness.",
        fix: "Maintain current parameters. Store in moderate moisture-barrier packaging.",
        shelfLife: "4-8 months in sealed packaging"
    },
    "sticky": {
        label: "Sticky / Tacky (Defect)", science: "Sugar Glass Transition — Exceeded",
        explanation: "The product's moisture content has pushed it ABOVE its glass transition temperature. The amorphous sugars have become rubbery and hygroscopic. Note: Adding acid lowers Tg further, making this worse.",
        fix: "Dry to lower final MC (reduce by 2-3% WB). Add a final low-temperature phase (40°C) with 100% exhaust for 1-2 hours. Store with desiccant packets in moisture-barrier packaging.",
        shelfLife: "Reduced — 2-4 months, high risk of further degradation"
    },
    "tough": {
        label: "Tough / Leathery (Negative)", science: "Case Hardening or Fiber Over-Crosslinking",
        explanation: "The surface sealed too quickly during drying (case hardening), OR prolonged heat exposure has caused cellulose/chitin fibers to crosslink and toughen.",
        fix: "Start drying at lower temperature (45-50°C) with 100% exhaust open. Slice thinner (3-5mm).",
        shelfLife: "Stable but poor eating quality"
    },
    "gritty": {
        label: "Gritty / Mealy / Chalky", science: "Starch Retrogradation or Cellular Collapse",
        explanation: "Starches have recrystallized improperly during cooling (retrogradation), OR rapid moisture loss caused cell walls to collapse.",
        fix: "Blanch starchy crops before drying to properly gelatinize starch (90-100°C water, 3-5 min). Dry at steady, moderate temperature (50-55°C).",
        shelfLife: "Stable but poor eating quality"
    }
};

// HACCP & HYGIENE DATA (Codex CAC/RCP 5-1971 Aligned)
// (Keep the HAZARD_MAP, CCP_VALIDATORS, and HYGIENE_SOPS exactly as they were in the previous prompt, they are solid)
