// js/dehydration-engine-data.js
// Scientific categorization with example crops for user reference

export const MATRIX_CLASSES = {
    "1": {
        name: "High Moisture, High Soluble Solids, High Organic Acids",
        examples: "Mango, Apple, Citrus, Orange, Lemon, Lime, Pineapple, Papaya, Lychee, Grapes, Pear, Plum, Apricot, Kiwi, Peach, Nectarine, Pomegranate, Guava, Passion Fruit, Blueberry, Raspberry, Blackberry, Mulberry, Gooseberry, Quince, Starfruit, Loquat, Tamarind, Fig, Date, Rambutan, Longan, Mangosteen, Dragon Fruit, Jackfruit, Cherimoya, Soursop, Sugar Apple, Boysenberry, Loganberry, Cranberry, Sour Cherry, Acerola, Camu Camu, Sea Buckthorn, Rose Hip, Hibiscus, Rhubarb, Grapefruit, Pomelo, Kumquat, Calamansi, Citron, Ume, Green Mango, Tomatillo, Cape Gooseberry, Physalis, Naranjilla",
        defaultMC: 85,
        smc_max: 20,
        eq_mc_wb: 3.5,
        k_base: 0.338,
        ea_kj_mol: 30.0,
        sugar: "high",
        fiber: "medium",
        acid: "high",
        fat: "low",
        protocol: "Two-stage: 50-55°C initial, drop to 40-45°C final to prevent Maillard browning."
    },
    "2": {
        name: "High Moisture, High Soluble Solids, Low-Moderate Acids",
        examples: "Banana, Persimmon, Ripe Jackfruit, Sweet Cherry, Fig, Melon, Cantaloupe, Honeydew, Watermelon, Sapodilla, Custard Apple, Atemoya, Sweetsop, Dragon Fruit, Star Apple, Mamey Sapote, Black Sapote, White Sapote, Prickly Pear, Tangerine, Mandarin, Clementine, Satsuma, Sweet Orange, Date Palm, Papaya, Mango, Plantain, Ripe Breadfruit, Ripe Plantain, Medlar, Carob, Mesquite, Sweet Tamarind, Sweet Plum, Sweet Apricot, Sweet Peach, Sweet Nectarine, Sweet Grape, Sweet Pineapple, Sweet Papaya, Sweet Lychee, Sweet Longan, Sweet Rambutan, Sweet Mangosteen, Sweet Cherimoya, Sweet Soursop, Sweet Sugar Apple, Sweet Starfruit, Sweet Loquat, Sweet Quince, Sweet Guava, Sweet Passion Fruit, Sweet Pomegranate, Sweet Kiwi, Sweet Pear, Sweet Plum, Sweet Apricot, Sweet Peach",
        defaultMC: 80,
        smc_max: 15,
        eq_mc_wb: 3.5,
        k_base: 0.318,
        ea_kj_mol: 32.0,
        sugar: "high",
        fiber: "medium",
        acid: "medium",
        fat: "low",
        protocol: "Mandatory pretreatment (citric acid/blanching). Strict final MC ≤12-15%."
    },
    "3": {
        name: "Very High Moisture, Low Soluble Solids, High Organic Acids",
        examples: "Tomato, Strawberry, Hog Plum, Yuzu, Lemon, Lime, Cranberry, Rhubarb, Tamarind, Sour Cherry, Green Mango, Unripe Papaya, Gooseberry, Amla, Barberry, Sumac, Sorrel, Hibiscus, Rose Hip, Sea Buckthorn, Acerola, Camu Camu, Calamansi, Citron, Buddha's Hand, Bitter Orange, Sour Plum, Umeboshi, Pickling Cucumber, Green Tomato, Tomatillo, Cape Gooseberry, Physalis, Ground Cherry, Naranjilla, Marula, Baobab, Starfruit, Kumquat, Grapefruit, Pomelo, Quince, Loquat, Medlar, Tamarind Pod, Unripe Jackfruit, Unripe Breadfruit, Unripe Plantain, Unripe Banana, Unripe Mango, Unripe Papaya, Unripe Guava, Unripe Passion Fruit, Unripe Pomegranate, Unripe Kiwi, Unripe Peach, Unripe Pear, Unripe Plum, Unripe Apricot, Unripe Cherry, Unripe Grape, Unripe Pineapple, Unripe Lychee, Unripe Longan, Unripe Rambutan, Unripe Mangosteen, Unripe Dragon Fruit, Unripe Starfruit, Unripe Loquat, Unripe Quince, Unripe Medlar",
        defaultMC: 92,
        smc_max: 15,
        eq_mc_wb: 3.0,
        k_base: 0.287,
        ea_kj_mol: 28.0,
        sugar: "low",
        fiber: "medium",
        acid: "high",
        fat: "low",
        protocol: "Steady airflow 50-60°C. Prone to cell collapse if dried too fast."
    },
    "4": {
        name: "Very High Moisture, Low Soluble Solids, Low Acids",
        examples: "Cucumber, Spinach, Cabbage, Lettuce, Celery, Cauliflower, Broccoli, Green Beans, Okra, Eggplant, Radish, Zucchini, Summer Squash, Bottle Gourd, Bitter Gourd, Ridge Gourd, Snake Gourd, Ash Gourd, Wax Gourd, Ivy Gourd, Chayote, Jicama, Daikon, Turnip, Rutabaga, Kohlrabi, Watercress, Arugula, Endive, Radicchio, Chicory, Mustard Greens, Collard Greens, Kale, Swiss Chard, Bok Choy, Pak Choi, Tatsoi, Mizuna, Komatsuna, Napa Cabbage, Savoy Cabbage, Red Cabbage, Brussels Sprouts, Artichoke, Asparagus, Bamboo Shoots, Bean Sprouts, Mung Bean Sprouts, Pea Shoots, Fiddlehead Ferns, Hearts of Palm, Lotus Root, Water Chestnut, Cress, Dandelion Greens, Purslane, Lambsquarters, Amaranth Leaves, Fenugreek Leaves, Coriander Leaves, Parsley, Basil, Mint, Chives, Scallions, Leeks, Onion, Garlic Scapes, Seaweed, Kelp, Wakame, Nori, Spinach, Kale, Chard, Beet Greens, Turnip Greens, Mustard Greens, Collard Greens, Dandelion Greens, Watercress, Arugula, Endive, Radicchio, Chicory, Escarole, Frisee, Mache, Sorrel, Miner's Lettuce, Claytonia, Corn Salad, Land Cress, Winter Purslane, Good King Henry, Orach, Saltbush, Sea Kale, Samphire, Rock Samphire, Marsh Samphire, Glasswort, Salicornia",
        defaultMC: 94,
        smc_max: 10,
        eq_mc_wb: 2.5,
        k_base: 0.4,
        ea_kj_mol: 26.0,
        sugar: "low",
        fiber: "high",
        acid: "low",
        fat: "low",
        protocol: "Strict blanching required. Must reach crisp/brittle state (≤8-10% MC) for a_w ≤ 0.60."
    },
    "5": {
        name: "Moderate Moisture, Starch-Dominant Structure",
        examples: "Potato, Sweet Potato, Cassava, Taro, Yam, Pumpkin, Beetroot, Carrot, Turnip, Parsnip, Rutabaga, Jerusalem Artichoke, Celeriac, Arrowroot, Konjac, Lotus Root, Water Chestnut, Malanga, Yuca, Green Banana, Breadfruit, Unripe Jackfruit, Corn, Peas, Lentils, Chickpeas, Fava Beans, Edamame, Lima Beans, Butter Beans, Black-eyed Peas, Pigeon Peas, Cowpeas, Winged Beans, Hyacinth Beans, Sword Beans, Yam Bean, Maca Root, Oca, Ulluco, Mashua, Arracacha, Yacon, Tigernut, Bambara Groundnut, Lupin, Soybeans, Peanuts, Cashews, Almonds, Walnuts, Pecans, Hazelnuts, Macadamia, Pistachios, Brazil Nuts, Pine Nuts, Chestnuts, Acorns, Beechnuts, Hickory Nuts, Butternuts, Black Walnuts, English Walnuts, Coconuts, Palm Nuts, Shea Nuts, Illipe Nuts, Sal Seeds, Mango Kernel, Kokum Seed, Tamarind Seed, Date Seed, Palm Kernel, Babassu Kernel, Tucumã Kernel, Buriti Kernel, Murumuru Kernel, Bacuri Kernel, Cupuacu Seed, Acai Seed, Pataua Seed, Tucuma Seed, Buritirana Seed, Jarina Seed, Tagua Nut, Corozo Nut, Ivory Nut, Vegetable Ivory",
        defaultMC: 75,
        smc_max: 10,
        eq_mc_wb: 3.0,
        k_base: 0.45,
        ea_kj_mol: 30.0,
        sugar: "low",
        fiber: "high",
        acid: "low",
        fat: "low",
        protocol: "Thin slicing (3-5mm). 55-60°C after blanching. Do not exceed 65°C (starch gelatinization)."
    },
    "6": {
        name: "Low Moisture, High Volatile Oils/Aromatic Compounds",
        examples: "Ginger, Turmeric, Black Turmeric, Cardamom, Chili, Pepper, Timbur, Mint, Oregano, Coriander, Rose Petals, Bauhinia, Basil, Thyme, Rosemary, Sage, Marjoram, Savory, Tarragon, Chervil, Dill, Fennel, Caraway, Cumin, Anise, Star Anise, Celery Seed, Ajwain, Fenugreek Seeds, Mustard Seed, Black Pepper, White Pepper, Green Pepper, Pink Pepper, Sichuan Pepper, Sansho, Long Pepper, Grains of Paradise, Allspice, Clove, Cinnamon, Cassia, Nutmeg, Mace, Vanilla, Saffron, Bay Leaf, Curry Leaf, Kaffir Lime Leaf, Lemongrass, Galangal, Horseradish, Wasabi, Garlic, Onion, Shallot, Chive, Chamomile, Lavender, Elderflower, Linden Flower, Hibiscus Flower, Jasmine, Osmanthus, Safflower, Calendula, Borage, Ylang Ylang, Patchouli, Vetiver, Sandalwood, Cedarwood, Pine, Spruce, Fir, Juniper, Cypress, Eucalyptus, Tea Tree, Myrtle, Myrrh, Frankincense, Benzoin, Copal, Elemi, Labdanum, Opopanax, Peruvian Balsam, Tolu Balsam, Storax, Liquidambar, Sweetgum",
        defaultMC: 70,
        smc_max: 10,
        eq_mc_wb: 2.5,
        k_base: 0.61,
        ea_kj_mol: 34.0,
        sugar: "low",
        fiber: "high",
        acid: "low",
        fat: "low",
        protocol: "Split approach: Thick rhizomes 55-60°C, delicate leaves/petals 35-42°C. Final MC ≤8-10%."
    },
    "7": {
        name: "Non-Plant Cellular Structure (Fungi/Chitin-Based)",
        examples: "Shiitake, Oyster Mushroom, Button Mushroom, Yangben, Portobello, Cremini, Enoki, Maitake, Lion's Mane, Reishi, Turkey Tail, Cordyceps, Chaga, Birch Polypore, Wood Ear, Cloud Ear, Snow Ear, Tremella, Nameko, Shimeji, Beech Mushroom, Pioppini, King Oyster, Caesar's Mushroom, Chanterelle, Morel, Truffle, Porcini, Cep, Matsutake, Black Trumpet, Hedgehog Mushroom, Chicken of the Woods, Hen of the Woods, Dryad's Saddle, Puffball, Giant Puffball, Meadow Mushroom, Field Mushroom, Parasol Mushroom, Shaggy Mane, Ink Cap, Coprinus, Agaricus, Lentinula, Pleurotus, Auricularia, Grifola, Hericium, Ganoderma, Trametes, Phellinus, Ophiocordyceps, Flammulina, Hypsizygus, Stropharia, Pholiota, Kuehneromyces, Panellus, Panus, Lentinus, Neolentinus, Tuber, Cantharellus, Craterellus, Boletus, Leccinum, Suillus, Xerocomus, Chalciporus, Imleria, Butyriboletus, Rubroboletus, Neoboletus, Caloboletus, Cyanoboletus, Pulchroboletus, Retiboletus, Sinoboletus, Aureoboletus, Phylloboletus, Xanthoconium, Gyrodon, Gyroporus, Boletinus, Strobilomyces, Boletellus, Pseudoboletus, Hemileccinum, Imperator, Suillellus, Hortiboletus, Rhodogyroporus",
        defaultMC: 90,
        smc_max: 10,
        eq_mc_wb: 2.5,
        k_base: 0.45,
        ea_kj_mol: 29.0,
        sugar: "low",
        fiber: "high",
        acid: "low",
        fat: "low",
        protocol: "High initial airflow 45-55°C. Do not wash heavily; brush clean to avoid saturating porous tissue."
    },
    "8": {
        name: "High Protein, Pre-Fermented or Legume-Based",
        examples: "Masaura, Soybeans, Tofu, Tempeh, Natto, Miso, Fermented Black Beans, Douchi, Cheonggukjang, Kinema, Thua Nao, Pepo, Okara, Soy Milk Solids, Peanuts, Lupin Beans, Chickpeas, Lentils, Mung Beans, Black Gram, Green Gram, Pigeon Pea, Horse Gram, Moth Bean, Rice Bean, Cowpea, Bambara Groundnut, Winged Bean, Velvet Bean, Jack Bean, Grass Pea, Lathyrus, Vetch, Mesquite Pods, Carob, Locust Bean, Soy Natto, Fermented Soy Paste, Fermented Tofu, Sufu, Doufu Ru, Oncom, Sumbala, Dawadawa, Ogiri, Iru, Afitin, Soumbala, Netetu, Guedj, Mbburu, Bikalga, Dawa Dawa, Soump, Kabilga, Bandama",
        defaultMC: 60,
        smc_max: 12,
        eq_mc_wb: 4.0,
        k_base: 0.4,
        ea_kj_mol: 36.0,
        sugar: "low",
        fiber: "high",
        acid: "low",
        fat: "low",
        protocol: "Gentle steady heat 45-50°C with controlled humidity/recirculation to prevent severe case hardening."
    }
// ==========================================
// QUALITY & SENSORY DATA
// ==========================================

// Water Activity (aw) estimation tables
// Format: { mcPercent: estimatedAw }
// Based on published sorption isotherms for each matrix class
export const AW_ESTIMATION_TABLES = {
    "1": { // High sugar, acidic (mango, apple, citrus)
        10: 0.45, 12: 0.52, 15: 0.60, 18: 0.68, 20: 0.73, 25: 0.82
    },
    "2": { // High sugar, sub-acid (banana, persimmon)
        8: 0.42, 10: 0.48, 12: 0.55, 15: 0.63, 18: 0.70, 22: 0.78
    },
    "3": { // Very high moisture, acidic (tomato, strawberry)
        10: 0.40, 12: 0.47, 15: 0.55, 18: 0.62, 20: 0.68
    },
    "4": { // Very high moisture, low acid (leafy greens)
        6: 0.25, 8: 0.32, 10: 0.38, 12: 0.45, 15: 0.55
    },
    "5": { // Starch-dominant (potato, cassava)
        6: 0.28, 8: 0.35, 10: 0.42, 12: 0.50, 15: 0.58
    },
    "6": { // Aromatic/oleoresin (ginger, herbs)
        6: 0.25, 8: 0.33, 10: 0.40, 12: 0.48, 15: 0.56
    },
    "7": { // Fungi/chitin (mushrooms)
        6: 0.28, 8: 0.36, 10: 0.44, 12: 0.52, 15: 0.60
    },
    "8": { // High protein/legume (masaura)
        8: 0.38, 10: 0.45, 12: 0.55, 15: 0.65, 18: 0.72
    }
};

// Rehydration Ratio benchmarks per matrix class
// Format: { excellent: min, good: min, acceptable: min, poor: below }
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

// Defect Diagnostic Tree
export const DEFECT_DIAGNOSIS = {
    visual: {
        "uniform": { cause: null, fix: null },
        "darkened": {
            cause: "Non-enzymatic browning (Maillard reaction) occurred during drying or storage.",
            fix: "Reduce final-phase temperature to 40-45°C. Ensure product is fully cooled before packaging. Store in dark, cool conditions."
        },
        "enzymatic_brown": {
            cause: "Enzymatic browning due to incomplete enzyme inactivation before drying.",
            fix: "Add a 1-2 hour pre-treatment phase at 65°C with exhaust closed (20-25% open) to raise product core above 60°C. Alternatively, use citric acid dip (1% solution for 10 min) before drying."
        },
        "glossy": {
            cause: "Sugar migration to surface (case hardening) or product was packaged while still warm, trapping moisture.",
            fix: "Cool product completely (to room temperature) before packaging. Reduce final-phase temperature. Check with 24-hour jar test for residual moisture."
        },
        "mold": {
            cause: "Microbial growth due to insufficient drying (final MC too high) or packaging while warm.",
            fix: "DISCARD affected product. Ensure final MC is below the Safe Moisture Content (SMC) for this matrix class. Verify with jar test. Cool completely before sealing."
        },
        "spotted": {
            cause: "Uneven drying due to inconsistent slice thickness, overcrowded trays, or poor air circulation.",
            fix: "Slice uniformly to same thickness. Reduce tray load by 20%. Rotate trays mid-cycle. Ensure 2-3 cm spacing between slices."
        },
        "shriveled": {
            cause: "Excessive initial temperature caused rapid surface drying and cell collapse.",
            fix: "Start drying at lower temperature (45-50°C) with high airflow. Gradually increase temperature in later phases."
        }
    },
    tactile: {
        "perfect": { cause: null, fix: null },
        "sticky": {
            cause: "Final moisture too high for the sugar content, causing amorphous sugars to become rubbery and hygroscopic (above glass transition temperature).",
            fix: "Dry to lower final MC (reduce by 2-3%). Add a final low-temperature phase (40°C) with high exhaust (75-100%) to drive off surface moisture. Store with desiccant packets."
        },
        "hard_outside": {
            cause: "Case hardening — surface sealed too quickly, trapping moisture inside. Common with high initial temperature or low airflow.",
            fix: "Start at lower temperature (45-50°C) with 100% exhaust open for first 2 hours. Then increase temperature gradually. Slice thinner (3-5mm)."
        },
        "brittle": {
            cause: "Over-drying or excessive temperature, causing cellular structure to become glassy and fragile.",
            fix: "Reduce total drying time by 10-15%. Lower final-phase temperature. For fruits, target pliable texture (15-18% MC) rather than brittle."
        },
        "tough": {
            cause: "Fiber over-drying or prolonged exposure to moderate heat, tightening the cellulose/chitin matrix.",
            fix: "Reduce total drying time. For high-fiber products, consider blanching before drying to soften cell walls. Slice thinner."
        },
        "powdery": {
            cause: "Starch retrogradation (cooling recrystallization) or cellular collapse from rapid moisture loss.",
            fix: "Blanch starchy crops before drying to properly gelatinize starch. Dry at steady, moderate temperature (50-55°C). Avoid rapid cooling after drying."
        }
    },
    aroma: {
        "pleasant": { cause: null, fix: null },
        "cooked": {
            cause: "Maillard reaction or caramelization from excessive temperature, especially in final phase.",
            fix: "Reduce final-phase temperature to 40-45°C. Shorten high-temperature phases. For high-sugar fruits, never exceed 55°C."
        },
        "sour": {
            cause: "Fermentation began before or during drying due to slow initial drying, high ambient humidity, or delayed processing after harvest.",
            fix: "Process within 4-6 hours of harvest. Start drying immediately at higher temperature (55-60°C) with 100% exhaust to rapidly reduce surface moisture. Discard fermented batches."
        },
        "rancid": {
            cause: "Lipid oxidation in high-fat products (nuts, seeds, coconut) due to exposure to oxygen, light, or heat during drying/storage.",
            fix: "Dry at lower temperature (35-42°C). Use oxygen-barrier packaging (foil-lined). Add oxygen absorbers. Store in cool, dark place. Consume within 3-6 months."
        },
        "none": {
            cause: "Volatile aroma compounds lost due to excessive temperature or over-drying.",
            fix: "Reduce drying temperature, especially for herbs/spices (35-42°C). Shorten drying time. Store in airtight containers immediately after cooling."
        },
        "chemical": {
            cause: "Contamination from cleaning agents, fuel exhaust (if using gas heater), or improper pre-treatment chemicals.",
            fix: "Ensure gas heater exhaust does not enter drying chamber. Rinse pre-treatment chemicals thoroughly. Use food-grade cleaning agents only. DISCARD affected batch."
        }
    },
    jar: {
        "clear": { cause: null, fix: null },
        "foggy": {
            cause: "Residual moisture is migrating from product core to surface and condensing in sealed jar. Product is NOT shelf-stable yet.",
            fix: "Return product to dryer for additional 1-2 hours at 45°C with high exhaust. Re-test with jar test after cooling. Do not ship or sell until jar test passes."
        },
        "not_done": {
            cause: "Jar test not performed — shelf stability is unverified.",
            fix: "Place cooled product in sealed glass jar for 24 hours at room temperature. Check for condensation on inside of jar. If clear, product is shelf-stable."
        }
    }
};

// Mouthfeel Diagnostic (Dehydration-Specific)
export const MOUTHFEEL_DIAGNOSIS = {
    "crispy": {
        label: "Perfectly Crispy / Brittle",
        science: "Glassy State Achieved",
        explanation: "The product's moisture content is below its glass transition temperature (Tg). The amorphous sugars/starches are in a rigid, glassy state, producing a clean shatter when bitten. This is the ideal texture for vegetable crisps, herb powders, and crunchy snacks.",
        fix: "PACKAGE IMMEDIATELY in moisture-barrier packaging (foil-lined bags with oxygen absorbers). If exposed to humid air, the product will absorb moisture, cross Tg, and become chewy/sticky within hours.",
        shelfLife: "6-12 months in moisture-barrier packaging"
    },
    "chewy": {
        label: "Perfectly Chewy / Leathery (Good)",
        science: "Rubbery State — Controlled",
        explanation: "The product is in the ideal rubbery state — moisture is high enough to keep sugars/plasticized, but low enough to prevent stickiness. This is the target for fruit leathers, dried mango, banana chips (chewy style), and similar products.",
        fix: "Maintain current parameters. Store in moderate moisture-barrier packaging. Avoid high-humidity storage which will push product toward sticky state.",
        shelfLife: "4-8 months in sealed packaging"
    },
    "sticky": {
        label: "Sticky / Tacky (Defect)",
        science: "Sugar Glass Transition — Exceeded",
        explanation: "The product's moisture content has pushed it ABOVE its glass transition temperature. The amorphous sugars have become rubbery and hygroscopic, creating a sticky, tacky mouthfeel that adheres to teeth and palate. This is the most common defect in high-sugar dried fruits.",
        fix: "Dry to lower final MC (reduce by 2-3% WB). Add a final low-temperature phase (40°C) with 100% exhaust for 1-2 hours. Store with desiccant packets in moisture-barrier packaging. Consider pre-treatment with citric acid to lower Tg.",
        shelfLife: "Reduced — 2-4 months, high risk of further degradation"
    },
    "tough": {
        label: "Tough / Leathery (Negative)",
        science: "Case Hardening or Fiber Over-Crosslinking",
        explanation: "The surface sealed too quickly during drying (case hardening), OR prolonged heat exposure has caused cellulose/chitin fibers to crosslink and toughen. The product requires excessive jaw force to chew and feels unpleasantly dense.",
        fix: "Start drying at lower temperature (45-50°C) with 100% exhaust open. Slice thinner (3-5mm). For high-fiber products, blanch before drying to soften cell walls. Reduce total drying time.",
        shelfLife: "Stable but poor eating quality"
    },
    "gritty": {
        label: "Gritty / Mealy / Chalky",
        science: "Starch Retrogradation or Cellular Collapse",
        explanation: "Starches have recrystallized improperly during cooling (retrogradation), OR rapid moisture loss caused cell walls to collapse, creating a powdery, sandy, or chalky sensation. Common in starchy roots (potato, cassava) and improperly processed legumes.",
        fix: "Blanch starchy crops before drying to properly gelatinize starch (90-100°C water for 3-5 min). Dry at steady, moderate temperature (50-55°C). Avoid rapid cooling after drying — allow gradual cooldown in dryer.",
        shelfLife: "Stable but poor eating quality"
    }
};

// Microbial Risk Thresholds (standard food science)
export const MICROBIAL_THRESHOLDS = {
    safe: { max: 0.60, label: "Safe", color: "success", description: "No microbial growth. Shelf-stable for 6-12+ months." },
    caution: { max: 0.70, label: "Caution", color: "warning", description: "Xerophilic molds and osmophilic yeasts possible. Use oxygen absorbers. Shelf life 3-6 months." },
    risk: { max: 0.85, label: "High Risk", color: "danger", description: "Most molds and many yeasts can grow. Do NOT seal in airtight packaging yet. Consume within 1-2 months." },
    danger: { max: 1.0, label: "DANGER", color: "danger", description: "Bacterial growth possible (including pathogens). Product is UNSAFE. Return to dryer immediately." }
};

