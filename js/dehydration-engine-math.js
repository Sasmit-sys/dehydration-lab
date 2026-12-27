/*
 * Universal Dehydration Science Engine — Pure Physics & Math Module
 *
 * Completely independent from DOM, UI, and any backend server.
 *
 * Scientific basis & references:
 * - Thin-layer kinetics: Lewis/Newton exponential model with equilibrium
 *   moisture content M_e: MR = (M - M_e) / (M_0 - M_e) = exp(-k * t).
 * - Multi-phase drying: exact piecewise-constant ODE integration of
 *   dM/dt = -k(t) * (M - M_e) where phase weights are fractions of total time.
 * - Slab thickness scaling: Crank (1975) Fickian diffusion, t ∝ (L / L_ref)^2
 *   (assumes flat slab, double-sided airflow, internal-resistance controlled).
 * - Temperature dependence: Arrhenius equation using universal gas constant R.
 * - Atmospheric pressure: ISO 2533 / ICAO Standard Atmosphere (troposphere).
 * - Saturation vapor pressure: Arden Buck (1981) (<0.05% error, 0–100°C).
 * - Dew point & target-RH temperature: exact numerical inversion of Buck (1981).
 * - Moist air psychrometrics: ASHRAE Handbook Fundamentals.
 * - Latent heat of vaporization: linear fit over 0–100°C (<0.3% error).
 */

export const CONSTANTS = Object.freeze({
    R_UNIVERSAL: 8.314462618,       // J / (mol·K), CODATA 2018 exact
    R_VAPOR: 461.522,               // J / (kg·K), water vapor specific gas constant
    P0_STD_KPA: 101.325,            // kPa, standard sea-level pressure
    T0_STD_K: 288.15,               // K (15°C), ISA standard sea-level temperature
    LAPSE_RATE_K_M: 0.0065,         // K / m, ISA tropospheric lapse rate
    GRAVITY: 9.80665,               // m / s², standard gravity
    M_DRY_AIR: 0.0289644,           // kg / mol, molar mass of dry air
    M_WATER: 0.01801528,            // kg / mol, molar mass of water
    BAROMETRIC_EXPONENT: (9.80665 * 0.0289644) / (8.314462618 * 0.0065), // ≈ 5.255876
    HUMIDITY_RATIO_FACTOR: 0.01801528 / 0.0289644, // ≈ 0.621945 (M_w / M_d)
    CP_DRY_AIR: 1.006,              // kJ / (kg·K)
    CP_WATER_VAPOR: 1.86,           // kJ / (kg·K)
    H_FG0: 2501.0,                  // kJ / kg, latent heat of vaporization at 0°C
    DEFAULT_REF_TEMP_C: 50,         // °C, reference temperature for k_base
    DEFAULT_REF_THICKNESS_MM: 5,    // mm, reference slice thickness for k_base
    DEFAULT_EA_KJ_MOL: 30.0         // kJ / mol, typical fruit/vegetable drying Ea
});

export const Physics = {
    /**
     * Convert wet-basis moisture content (%) to dry-basis ratio (kg water / kg dry solid).
     */
    wbToDb: (wb) => {
        if (!Number.isFinite(wb) || wb < 0 || wb >= 100) {
            throw new RangeError('Wet-basis moisture content must be in [0, 100).');
        }
        return wb / (100 - wb);
    },

    /**
     * Convert dry-basis moisture ratio (kg water / kg dry solid) to wet-basis (%).
     */
    dbToWb: (db) => {
        if (!Number.isFinite(db) || db < 0) {
            throw new RangeError('Dry-basis moisture ratio must be >= 0.');
        }
        return (100 * db) / (1 + db);
    },

    /**
     * Slab thickness time-scaling factor from Crank's Fickian diffusion solution:
     * t ∝ (L / L_ref)^2 (infinite slab, double-sided airflow, Bi >> 1).
     */
    getThicknessFactor: (mm, refMm = CONSTANTS.DEFAULT_REF_THICKNESS_MM) => {
        if (!Number.isFinite(mm) || mm <= 0) {
            throw new RangeError('Slice thickness must be > 0 mm.');
        }
        if (!Number.isFinite(refMm) || refMm <= 0) {
            throw new RangeError('Reference thickness must be > 0 mm.');
        }
        return Math.pow(mm / refMm, 2);
    },

    /**
     * Arrhenius temperature scaling factor for drying rate constant k(T) / k(T_ref).
     */
    getTempFactor: (
        tempC,
        refTempC = CONSTANTS.DEFAULT_REF_TEMP_C,
        eaKjMol = CONSTANTS.DEFAULT_EA_KJ_MOL
    ) => {
        const tK = tempC + 273.15;
        const tRefK = refTempC + 273.15;
        if (!Number.isFinite(tK) || tK <= 0 || !Number.isFinite(tRefK) || tRefK <= 0) {
            throw new RangeError('Temperatures must be above absolute zero.');
        }
        if (!Number.isFinite(eaKjMol) || eaKjMol < 0) {
            throw new RangeError('Activation energy must be >= 0 kJ/mol.');
        }
        const eaJ = eaKjMol * 1000;
        return Math.exp((-eaJ / CONSTANTS.R_UNIVERSAL) * ((1 / tK) - (1 / tRefK)));
    },

    /**
     * Effective Lewis drying rate constant k (h⁻¹) adjusted for thickness and temperature.
     */
    effectiveRateConstant: (
        kRef,
        thicknessMm,
        tempC,
        eaKjMol = CONSTANTS.DEFAULT_EA_KJ_MOL,
        refTempC = CONSTANTS.DEFAULT_REF_TEMP_C,
        refMm = CONSTANTS.DEFAULT_REF_THICKNESS_MM
    ) => {
        if (!Number.isFinite(kRef) || kRef <= 0) {
            throw new RangeError('Reference drying constant k must be > 0 h⁻¹.');
        }
        const thicknessFactor = Physics.getThicknessFactor(thicknessMm, refMm);
        const tempFactor = Physics.getTempFactor(tempC, refTempC, eaKjMol);
        return (kRef * tempFactor) / thicknessFactor;
    },

    /**
     * Drying time (hours) from the Lewis/Newton thin-layer model:
     *   t = ln((M0 - Me) / (Mf - Me)) / k_eff
     *
     * Moisture values are converted from wet basis (%) to dry basis ratios.
     * Defaults me_wb = 0 (irreducible dry limit) if omitted.
     */
    calculateTime: (mc0_wb, mc_final_wb, k, thicknessFactor, tempFactor, me_wb = 0) => {
        if (!Number.isFinite(k) || k <= 0) {
            throw new RangeError('Drying rate constant k must be > 0.');
        }
        if (!Number.isFinite(thicknessFactor) || thicknessFactor <= 0) {
            throw new RangeError('Thickness factor must be > 0.');
        }
        if (!Number.isFinite(tempFactor) || tempFactor <= 0) {
            throw new RangeError('Temperature factor must be > 0.');
        }
        if (mc_final_wb >= mc0_wb) {
            return 0;
        }
        if (mc_final_wb <= me_wb) {
            throw new RangeError(
                `Target moisture (${mc_final_wb}%) must exceed equilibrium moisture (${me_wb}%).`
            );
        }

        const m0_db = Physics.wbToDb(mc0_wb);
        const mf_db = Physics.wbToDb(mc_final_wb);
        const me_db = Physics.wbToDb(me_wb);

        const mrTarget = (mf_db - me_db) / (m0_db - me_db);
        const baseTime = -Math.log(mrTarget) / k;
        return (baseTime * thicknessFactor) / tempFactor;
    },

    /**
     * Exact piecewise-constant integration of dM/dt = -k(t) * (M - M_e)
     * across drying phases whose durations are specified as fractions of total time.
     *
     * Guarantees:
     * 1. Each phase runs for exactly w_i * totalTime (normalized weights sum to 1).
     * 2. Final moisture at the end of the last phase equals mcFinal_wb exactly.
     */
    calculateMultiPhaseSchedule: ({
        mc0_wb,
        mcFinal_wb,
        me_wb = 0,
        kRef,
        thicknessMm,
        eaKjMol = CONSTANTS.DEFAULT_EA_KJ_MOL,
        refTempC = CONSTANTS.DEFAULT_REF_TEMP_C,
        refMm = CONSTANTS.DEFAULT_REF_THICKNESS_MM,
        phases
    }) => {
        if (!Array.isArray(phases) || phases.length === 0) {
            throw new RangeError('At least one drying phase is required.');
        }
        if (mcFinal_wb >= mc0_wb) {
            return {
                totalTime: 0,
                effectiveK: 0,
                durationSumRaw: phases.reduce((s, p) => s + (p.durationPct || 0), 0),
                schedule: []
            };
        }
        if (mcFinal_wb <= me_wb) {
            throw new RangeError(
                `Target moisture (${mcFinal_wb}%) must exceed equilibrium moisture (${me_wb}%).`
            );
        }

        const m0_db = Physics.wbToDb(mc0_wb);
        const mf_db = Physics.wbToDb(mcFinal_wb);
        const me_db = Physics.wbToDb(me_wb);
        const lnInvMR = Math.log((m0_db - me_db) / (mf_db - me_db));

        const durationSumRaw = phases.reduce((sum, p) => {
            if (!Number.isFinite(p.durationPct) || p.durationPct <= 0) {
                throw new RangeError('Each phase duration percentage must be > 0.');
            }
            return sum + p.durationPct;
        }, 0);

        const enriched = phases.map((p) => {
            const weight = p.durationPct / durationSumRaw;
            const kPhase = Physics.effectiveRateConstant(
                kRef,
                thicknessMm,
                p.tempC,
                eaKjMol,
                refTempC,
                refMm
            );
            return { ...p, weight, weightPct: weight * 100, kPhase };
        });

        // Time-weighted arithmetic mean rate constant gives exact total drying time
        const effectiveK = enriched.reduce((sum, p) => sum + p.weight * p.kPhase, 0);
        const totalTime = lnInvMR / effectiveK;

        let currentDb = m0_db;
        const schedule = enriched.map((p) => {
            const timeHours = p.weight * totalTime;
            const startMcWb = Physics.dbToWb(currentDb);
            currentDb = me_db + (currentDb - me_db) * Math.exp(-p.kPhase * timeHours);
            const endMcWb = Physics.dbToWb(currentDb);
            return {
                tempC: p.tempC,
                damper: p.damper,
                weightPct: p.weightPct,
                timeHours,
                kPhase: p.kPhase,
                startMcWb,
                endMcWb
            };
        });

        return { totalTime, effectiveK, durationSumRaw, schedule };
    },

    /**
     * Dry-solids mass balance (assumes zero trim/peel loss between initial and dried state).
     */
    calculateYield: (initialWeight, mc0_wb, mc_final_wb) => {
        if (!Number.isFinite(initialWeight) || initialWeight <= 0) {
            throw new RangeError('Initial weight must be > 0 kg.');
        }
        if (!Number.isFinite(mc0_wb) || mc0_wb < 0 || mc0_wb >= 100) {
            throw new RangeError('Initial moisture must be in [0, 100).');
        }
        if (!Number.isFinite(mc_final_wb) || mc_final_wb < 0 || mc_final_wb >= 100) {
            throw new RangeError('Target final moisture must be in [0, 100).');
        }
        if (mc_final_wb > mc0_wb) {
            throw new RangeError('Target final moisture cannot exceed initial moisture.');
        }

        const solidsKg = initialWeight * (1 - mc0_wb / 100);
        const finalWeight = solidsKg / (1 - mc_final_wb / 100);
        const yieldPct = (finalWeight / initialWeight) * 100;
        return {
            solidsKg,
            finalWeight,
            yieldPct,
            waterRemoved: initialWeight - finalWeight
        };
    },

    /**
     * Latent heat of vaporization of water (kJ / kg) over 0–100°C.
     */
    latentHeatVaporization: (tempC) => 2501.0 - 2.381 * tempC,

    /**
     * Theoretical minimum evaporative energy (kWh) at 100% thermal efficiency.
     * Real convective cabinet dehydrators typically consume 1.5–4x this value.
     */
    theoreticalMinEnergyKwh: (waterRemovedKg, avgTempC = 50) => {
        if (!Number.isFinite(waterRemovedKg) || waterRemovedKg < 0) {
            throw new RangeError('Water removed must be >= 0 kg.');
        }
        return (waterRemovedKg * Physics.latentHeatVaporization(avgTempC)) / 3600;
    },

    /**
     * ISA tropospheric barometric pressure (kPa), valid for 0–11,000 m.
     */
    calculatePressure: (altitudeM) => {
        if (!Number.isFinite(altitudeM) || altitudeM < -500 || altitudeM > 11000) {
            throw new RangeError('Altitude must be within [-500, 11000] m (troposphere).');
        }
        const ratio = (CONSTANTS.T0_STD_K - CONSTANTS.LAPSE_RATE_K_M * altitudeM) / CONSTANTS.T0_STD_K;
        return CONSTANTS.P0_STD_KPA * Math.pow(ratio, CONSTANTS.BAROMETRIC_EXPONENT);
    },

    /**
     * Saturation vapor pressure of water (kPa) via Arden Buck (1981).
     * Error < 0.05% across 0–100°C (liquid water) and < 0.1% for sub-zero ice.
     */
    satVaporPressure: (tempC) => {
        if (!Number.isFinite(tempC) || tempC < -80 || tempC > 120) {
            throw new RangeError('Temperature must be within [-80, 120]°C.');
        }
        if (tempC >= 0) {
            return 0.61121 * Math.exp((18.678 - tempC / 234.5) * (tempC / (257.14 + tempC)));
        }
        return 0.61115 * Math.exp((23.036 - tempC / 333.7) * (tempC / (279.82 + tempC)));
    },

    /**
     * Exact numerical inverse of satVaporPressure (Buck 1981) via bisection.
     * Guarantees satVaporPressure(invertSatVaporPressure(ea)) === ea to < 1e-9 kPa.
     */
    invertSatVaporPressure: (eaKpa) => {
        if (!Number.isFinite(eaKpa) || eaKpa <= 0) {
            throw new RangeError('Vapor pressure must be > 0 kPa.');
        }
        let low = -80;
        let high = 120;
        const pLow = Physics.satVaporPressure(low);
        const pHigh = Physics.satVaporPressure(high);
        if (eaKpa < pLow || eaKpa > pHigh) {
            throw new RangeError('Vapor pressure outside supported range [-80, 120]°C.');
        }
        for (let i = 0; i < 64; i++) {
            const mid = (low + high) / 2;
            const pMid = Physics.satVaporPressure(mid);
            if (Math.abs(pMid - eaKpa) < 1e-10) {
                return mid;
            }
            if (pMid < eaKpa) {
                low = mid;
            } else {
                high = mid;
            }
        }
        return (low + high) / 2;
    },

    /**
     * Dew point temperature (°C), exact inverse of Buck (1981).
     * Returns null if RH <= 0 (dew point undefined in completely dry air).
     */
    calculateDewPoint: (tempC, rh) => {
        if (!Number.isFinite(rh) || rh < 0 || rh > 100) {
            throw new RangeError('Relative humidity must be within [0, 100]%.');
        }
        if (rh === 0) {
            return null;
        }
        const ea = Physics.satVaporPressure(tempC) * (rh / 100);
        return Physics.invertSatVaporPressure(ea);
    },

    /**
     * Temperature (°C) at which air with actual vapor pressure eaKpa achieves targetRhPct.
     * Returns null if eaKpa <= 0 or targetRhPct <= 0.
     */
    temperatureForTargetRH: (eaKpa, targetRhPct) => {
        if (eaKpa <= 0 || targetRhPct <= 0 || targetRhPct > 100) {
            return null;
        }
        const esNeeded = eaKpa / (targetRhPct / 100);
        try {
            return Physics.invertSatVaporPressure(esNeeded);
        } catch {
            return null;
        }
    },

    /**
     * Vapor Pressure Deficit (kPa) at a given temperature and relative humidity.
     */
    calculateVPD: (tempC, rh) => {
        if (!Number.isFinite(rh) || rh < 0 || rh > 100) {
            throw new RangeError('Relative humidity must be within [0, 100]%.');
        }
        const es = Physics.satVaporPressure(tempC);
        return es * (1 - rh / 100);
    },

    /**
     * Humidity ratio / mixing ratio W (g water vapor / kg dry air).
     */
    calculateHumidityRatio: (tempC, rh, pressureKpa) => {
        if (!Number.isFinite(rh) || rh < 0 || rh > 100) {
            throw new RangeError('Relative humidity must be within [0, 100]%.');
        }
        const ea = Physics.satVaporPressure(tempC) * (rh / 100);
        if (!Number.isFinite(pressureKpa) || pressureKpa <= ea) {
            throw new RangeError('Barometric pressure must exceed water vapor pressure.');
        }
        return (CONSTANTS.HUMIDITY_RATIO_FACTOR * ea) / (pressureKpa - ea) * 1000;
    },

    /**
     * True volumetric absolute humidity ρ_v (g water vapor / m³ air) via ideal gas law.
     */
    calculateAbsoluteHumidity: (tempC, rh) => {
        if (!Number.isFinite(rh) || rh < 0 || rh > 100) {
            throw new RangeError('Relative humidity must be within [0, 100]%.');
        }
        const eaPa = Physics.satVaporPressure(tempC) * (rh / 100) * 1000;
        const tK = tempC + 273.15;
        return (eaPa / (CONSTANTS.R_VAPOR * tK)) * 1000;
    },

    /**
     * Specific enthalpy of moist air (kJ / kg dry air), reference 0°C dry air & liquid water.
     */
    calculateEnthalpy: (tempC, humidityRatioGkg) => {
        const w = humidityRatioGkg / 1000;
        return CONSTANTS.CP_DRY_AIR * tempC + w * (CONSTANTS.H_FG0 + CONSTANTS.CP_WATER_VAPOR * tempC);
    },

    /**
     * Full psychrometric transition when ambient air is heated sensibly to targetTempC
     * (constant vapor pressure e_a and constant humidity ratio W).
     */
    calculateHeatedAirState: (altitudeM, ambientTempC, ambientRhPct, targetTempC, targetRhPct = 40) => {
        const pressureKpa = Physics.calculatePressure(altitudeM);
        const esAmbient = Physics.satVaporPressure(ambientTempC);
        const eaKpa = esAmbient * (ambientRhPct / 100);
        const dewPointC = Physics.calculateDewPoint(ambientTempC, ambientRhPct);
        const ambientVpdKpa = esAmbient - eaKpa;
        const humidityRatioGkg = Physics.calculateHumidityRatio(ambientTempC, ambientRhPct, pressureKpa);
        const absHumidityGm3 = Physics.calculateAbsoluteHumidity(ambientTempC, ambientRhPct);

        const esTarget = Physics.satVaporPressure(targetTempC);
        const heatedRhPct = Math.min(100, (eaKpa / esTarget) * 100);
        const heatedVpdKpa = Math.max(0, esTarget - eaKpa);
        const targetHumidityRatioGkg = Physics.calculateHumidityRatio(targetTempC, targetRhPct, pressureKpa);
        const dehumidifyGkg = Math.max(0, humidityRatioGkg - targetHumidityRatioGkg);
        const tempForTargetRhC = Physics.temperatureForTargetRH(eaKpa, targetRhPct);

        const enthalpyAmbientKjKg = Physics.calculateEnthalpy(ambientTempC, humidityRatioGkg);
        const enthalpyHeatedKjKg = Physics.calculateEnthalpy(targetTempC, humidityRatioGkg);

        return {
            pressureKpa,
            eaKpa,
            dewPointC,
            ambientVpdKpa,
            humidityRatioGkg,
            absHumidityGm3,
            heatedRhPct,
            heatedVpdKpa,
            targetRhPct,
            targetHumidityRatioGkg,
            dehumidifyGkg,
            tempForTargetRhC,
            enthalpyAmbientKjKg,
            enthalpyHeatedKjKg
        };
    }
};
