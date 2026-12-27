// js/dehydration-engine-data.js
// Matrix class data for the 8 Composite Food Matrix Archetypes
// Includes extensive English crop names for easy user selection

export const MATRIX_CLASSES = {
    "1": {
        name: "High-Moisture, High-Sugar, Acidic (e.g., Mango, Apple, Citrus, Orange, Lemon, Lime, Pineapple, Papaya, Lychee, Grapes, Pear, Plum, Apricot, Kiwi, Peach, Nectarine, Pomegranate, Guava, Passion Fruit, Blueberry, Raspberry, Blackberry, Mulberry, Gooseberry, Quince, Starfruit, Loquat, Tamarind, Fig, Date, Rambutan, Longan, Mangosteen, Dragon Fruit, Jackfruit, Cherimoya, Soursop, Sugar Apple, Boysenberry, Loganberry, Cranberry, Sour Cherry, Acerola, Camu Camu, Sea Buckthorn, Rose Hip, Hibiscus, Rhubarb, Grapefruit, Pomelo, Kumquat, Calamansi, Citron, Ume, Green Mango, Tomatillo, Cape Gooseberry, Physalis, Naranjilla)",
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
        name: "High-Moisture, High-Sugar, Sub-Acid (e.g., Banana, Persimmon, Ripe Jackfruit, Sweet Cherry, Fig, Melon, Cantaloupe, Honeydew, Watermelon, Sapodilla, Custard Apple, Atemoya, Sweetsop, Dragon Fruit, Star Apple, Mamey Sapote, Black Sapote, White Sapote, Prickly Pear, Tangerine, Mandarin, Clementine, Satsuma, Sweet Orange, Date Palm, Papaya, Mango, Plantain, Ripe Breadfruit, Ripe Plantain, Medlar, Carob, Mesquite, Ripe Banana varieties, Sweet Tamarind, Sweet Plum, Sweet Apricot, Sweet Peach, Sweet Nectarine, Sweet Grape, Sweet Pineapple, Sweet Papaya, Sweet Lychee, Sweet Longan, Sweet Rambutan, Sweet Mangosteen, Sweet Cherimoya, Sweet Soursop, Sweet Sugar Apple, Sweet Starfruit, Sweet Loquat, Sweet Quince, Sweet Guava, Sweet Passion Fruit, Sweet Pomegranate, Sweet Kiwi, Sweet Pear, Sweet Plum, Sweet Apricot, Sweet Peach)",
        defaultMC: 80,
        smc_max: 15,
        eq_mc_wb: 3.5,
        k_base: 0.318,
        ea_kj_mol: 32.0,
        sugar: "high",
        fiber: "medium",
        acid: "medium",
        fat: "low",
        protocol: "Mandatory pre-treatment (citric acid/blanching). Strict final MC ≤12-15%."
    },
    "3": {
        name: "Very-High-Moisture, Low-Sugar, Acidic (e.g., Tomato, Strawberry, Hog Plum, Yuzu, Lemon, Lime, Cranberry, Rhubarb, Tamarind, Sour Cherry, Green Mango, Unripe Papaya, Gooseberry, Amla, Barberry, Sumac, Sorrel, Hibiscus, Rose Hip, Sea Buckthorn, Acerola, Camu Camu, Calamansi, Citron, Buddha's Hand, Bitter Orange, Sour Plum, Umeboshi, Pickling Cucumber, Green Tomato, Tomatillo, Cape Gooseberry, Physalis, Ground Cherry, Naranjilla, Marula, Baobab, Starfruit, Kumquat, Grapefruit, Pomelo, Quince, Loquat, Medlar, Tamarind Pod, Unripe Jackfruit, Unripe Breadfruit, Unripe Plantain, Unripe Banana, Unripe Mango, Unripe Papaya, Unripe Guava, Unripe Passion Fruit, Unripe Pomegranate, Unripe Kiwi, Unripe Peach, Unripe Pear, Unripe Plum, Unripe Apricot, Unripe Cherry, Unripe Grape, Unripe Pineapple, Unripe Lychee, Unripe Longan, Unripe Rambutan, Unripe Mangosteen, Unripe Dragon Fruit, Unripe Starfruit, Unripe Loquat, Unripe Quince, Unripe Medlar)",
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
        name: "Very-High-Moisture, Low-Sugar, Low-Acid (e.g., Cucumber, Spinach, Cabbage, Lettuce, Celery, Cauliflower, Broccoli, Green Beans, Okra, Eggplant, Radish, Zucchini, Summer Squash, Bottle Gourd, Bitter Gourd, Ridge Gourd, Snake Gourd, Ash Gourd, Wax Gourd, Ivy Gourd, Chayote, Jicama, Daikon, Turnip, Rutabaga, Kohlrabi, Watercress, Arugula, Endive, Radicchio, Chicory, Mustard Greens, Collard Greens, Kale, Swiss Chard, Bok Choy, Pak Choi, Tatsoi, Mizuna, Komatsuna, Napa Cabbage, Savoy Cabbage, Red Cabbage, Brussels Sprouts, Artichoke, Asparagus, Bamboo Shoots, Bean Sprouts, Mung Bean Sprouts, Pea Shoots, Fiddlehead Ferns, Hearts of Palm, Lotus Root, Water Chestnut, Cress, Dandelion Greens, Purslane, Lambsquarters, Amaranth Leaves, Fenugreek Leaves, Coriander Leaves, Parsley, Basil, Mint, Chives, Scallions, Leeks, Onion, Garlic Scapes, Seaweed, Kelp, Wakame, Nori, Spinach, Kale, Chard, Beet Greens, Turnip Greens, Mustard Greens, Collard Greens, Dandelion Greens, Watercress, Arugula, Endive, Radicchio, Chicory, Escarole, Frisee, Mache, Sorrel, Miner's Lettuce, Claytonia, Corn Salad, Land Cress, Winter Purslane, Good King Henry, Orach, Saltbush, Sea Kale, Samphire, Rock Samphire, Marsh Samphire, Glasswort, Salicornia)",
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
        name: "Moderate-Moisture, Starch-Dominant (e.g., Potato, Sweet Potato, Cassava, Taro, Yam, Pumpkin, Beetroot, Carrot, Turnip, Parsnip, Rutabaga, Jerusalem Artichoke, Celeriac, Arrowroot, Konjac, Lotus Root, Water Chestnut, Malanga, Yuca, Green Banana, Breadfruit, Unripe Jackfruit, Corn, Peas, Lentils, Chickpeas, Fava Beans, Edamame, Lima Beans, Butter Beans, Black-eyed Peas, Pigeon Peas, Cowpeas, Winged Beans, Hyacinth Beans, Sword Beans, Yam Bean, Maca Root, Oca, Ulluco, Mashua, Arracacha, Yacon, Tigernut, Bambara Groundnut, Lupin, Soybeans, Peanuts, Cashews, Almonds, Walnuts, Pecans, Hazelnuts, Macadamia, Pistachios, Brazil Nuts, Pine Nuts, Chestnuts, Acorns, Beechnuts, Hickory Nuts, Butternuts, Black Walnuts, English Walnuts, Coconuts, Palm Nuts, Shea Nuts, Illipe Nuts, Sal Seeds, Mango Kernel, Kokum Seed, Tamarind Seed, Date Seed, Palm Kernel, Babassu Kernel, Tucumã Kernel, Buriti Kernel, Murumuru Kernel, Bacuri Kernel, Cupuacu Seed, Acai Seed, Pataua Seed, Tucuma Seed, Buritirana Seed, Jarina Seed, Tagua Nut, Corozo Nut, Ivory Nut, Vegetable Ivory)",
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
        name: "Low-Moisture, Aromatic/Oleoresin (e.g., Ginger, Turmeric, Black Turmeric, Cardamom, Chili, Pepper, Timbur, Mint, Oregano, Coriander, Rose Petals, Bauhinia, Basil, Thyme, Rosemary, Sage, Marjoram, Savory, Tarragon, Chervil, Dill, Fennel, Caraway, Cumin, Anise, Star Anise, Celery Seed, Ajwain, Fenugreek Seeds, Mustard Seed, Black Pepper, White Pepper, Green Pepper, Pink Pepper, Sichuan Pepper, Sansho, Long Pepper, Grains of Paradise, Allspice, Clove, Cinnamon, Cassia, Nutmeg, Mace, Vanilla, Saffron, Bay Leaf, Curry Leaf, Kaffir Lime Leaf, Lemongrass, Galangal, Horseradish, Wasabi, Garlic, Onion, Shallot, Chive, Chamomile, Lavender, Elderflower, Linden Flower, Hibiscus Flower, Jasmine, Osmanthus, Safflower, Calendula, Borage, Ylang Ylang, Patchouli, Vetiver, Sandalwood, Cedarwood, Pine, Spruce, Fir, Juniper, Cypress, Eucalyptus, Tea Tree, Myrtle, Myrrh, Frankincense, Benzoin, Copal, Elemi, Labdanum, Opopanax, Peruvian Balsam, Tolu Balsam, Storax, Liquidambar, Sweetgum)",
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
        name: "Non-Plant Cellular: Fungi & Chitin (e.g., Shiitake, Oyster Mushroom, Button Mushroom, Yangben, Portobello, Cremini, Enoki, Maitake, Lion's Mane, Reishi, Turkey Tail, Cordyceps, Chaga, Birch Polypore, Wood Ear, Cloud Ear, Snow Ear, Tremella, Nameko, Shimeji, Beech Mushroom, Pioppini, King Oyster, Caesar's Mushroom, Chanterelle, Morel, Truffle, Porcini, Cep, Matsutake, Black Trumpet, Hedgehog Mushroom, Chicken of the Woods, Hen of the Woods, Dryad's Saddle, Puffball, Giant Puffball, Meadow Mushroom, Field Mushroom, Parasol Mushroom, Shaggy Mane, Ink Cap, Coprinus, Agaricus, Lentinula, Pleurotus, Auricularia, Grifola, Hericium, Ganoderma, Trametes, Phellinus, Ophiocordyceps, Flammulina, Hypsizygus, Stropharia, Pholiota, Kuehneromyces, Panellus, Panus, Lentinus, Neolentinus, Tuber, Cantharellus, Craterellus, Boletus, Leccinum, Suillus, Xerocomus, Chalciporus, Imleria, Butyriboletus, Rubroboletus, Neoboletus, Caloboletus, Cyanoboletus, Cyanoboletus, Pulchroboletus, Retiboletus, Sinoboletus, Aureoboletus, Phylloboletus, Xanthoconium, Gyrodon, Gyroporus, Boletinus, Strobilomyces, Boletellus, Chalciporus, Pseudoboletus, Hemileccinum, Imperator, Suillellus, Hortiboletus, Rhodogyroporus, Cyanoboletus, Pulchroboletus, Retiboletus, Sinoboletus, Aureoboletus, Phylloboletus, Xanthoconium)",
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
        name: "High-Protein, Pre-Fermented / Legume (e.g., Masaura, Soybeans, Tofu, Tempeh, Natto, Miso, Fermented Black Beans, Douchi, Cheonggukjang, Kinema, Thua Nao, Pepo, Okara, Soy Milk Solids, Peanuts, Lupin Beans, Chickpeas, Lentils, Mung Beans, Black Gram, Green Gram, Pigeon Pea, Horse Gram, Moth Bean, Rice Bean, Cowpea, Bambara Groundnut, Winged Bean, Velvet Bean, Jack Bean, Grass Pea, Lathyrus, Vetch, Mesquite Pods, Carob, Locust Bean, Tamarind Seed, Date Seed, Palm Kernel, Soy Natto, Fermented Soy Paste, Fermented Tofu, Sufu, Doufu Ru, Tempeh, Oncom, Penem, Kinema, Thua Nao, Pepo, Sumbala, Dawadawa, Ogiri, Iru, Afitin, Soumbala, Netetu, Guedj, Mbburu, Bikalga, Dawa Dawa, Soump, Kabilga, Bandama, Ogiri, Iru, Afitin, Soumbala, Netetu, Guedj, Mbburu, Bikalga, Dawa Dawa, Soump, Kabilga, Bandama)",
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
};
