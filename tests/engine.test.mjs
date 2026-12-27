import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { CONSTANTS, Physics } from '../js/dehydration-engine-math.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function stripCssComments(css) {
    return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function extractCssSelectors(css) {
    const cleaned = stripCssComments(css);
    const selectors = [];
    let i = 0;

    while (i < cleaned.length) {
        const braceOpen = cleaned.indexOf('{', i);
        if (braceOpen === -1) break;
        const header = cleaned.slice(i, braceOpen).trim();
        let depth = 1;
        let j = braceOpen + 1;
        while (j < cleaned.length && depth > 0) {
            if (cleaned[j] === '{') depth += 1;
            else if (cleaned[j] === '}') depth -= 1;
            j += 1;
        }
        const body = cleaned.slice(braceOpen + 1, j - 1);
        if (header.startsWith('@media')) {
            selectors.push(...extractCssSelectors(body));
        } else if (header.startsWith('@keyframes')) {
            if (!header.startsWith('@keyframes dehydration-engine-')) {
                selectors.push(header);
            }
        } else if (header) {
            selectors.push(...header.split(',').map((s) => s.trim()).filter(Boolean));
        }
        i = j;
    }

    return selectors;
}

test('HTML, CSS, JS, and JSON files are separated and properly namespaced', () => {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const css = fs.readFileSync(path.join(ROOT, 'css/dehydration-engine.css'), 'utf8');
    const mathJs = fs.readFileSync(path.join(ROOT, 'js/dehydration-engine-math.js'), 'utf8');
    const uiJs = fs.readFileSync(path.join(ROOT, 'js/dehydration-engine-ui.js'), 'utf8');

    assert.ok(!/<style/i.test(html), 'index.html must not contain inline <style>');
    assert.ok(html.includes('<link rel="stylesheet" href="css/dehydration-engine.css">'));
    assert.ok(html.includes('<script type="module" src="js/dehydration-engine-ui.js"></script>'));
    assert.equal((html.match(/<script/gi) || []).length, 1);
    assert.ok(html.includes('id="dehydration-engine"'));

    const selectors = extractCssSelectors(css);
    assert.ok(selectors.length > 0, 'Expected CSS selectors');
    for (const selector of selectors) {
        assert.ok(!selector.startsWith('@keyframes'), `Unscoped keyframes: ${selector}`);
        assert.ok(selector.includes('#dehydration-engine'), `Unscoped selector: ${selector}`);
    }

    for (const forbidden of ['document', 'window', 'localStorage', 'alert(', 'confirm(']) {
        assert.ok(!mathJs.includes(forbidden), `Math module must not reference ${forbidden}`);
    }

    assert.ok(!uiJs.includes('window.'), 'UI module must not write to window');
    assert.ok(!uiJs.includes('globalThis.'), 'UI module must not write to globalThis');

    const htmlIds = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
    const jsIds = new Set([...uiJs.matchAll(/byId\('([^']+)'\)/g)].map((m) => m[1]));
    for (const id of jsIds) {
        assert.ok(htmlIds.has(id), `Missing HTML id referenced in UI JS: ${id}`);
    }
});

test('JSON food property files are valid, complete, and match UI enum values', () => {
    const matrix = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/matrix-classes.json'), 'utf8'));
    const foods = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/foods.json'), 'utf8'));
    const validLevels = new Set(['low', 'medium', 'high']);

    assert.deepEqual(Object.keys(matrix).sort(), ['1', '2', '3', '4', '5', '6', '7', '8']);
    for (const [key, cls] of Object.entries(matrix)) {
        assert.equal(typeof cls.name, 'string', `Class ${key} missing name`);
        assert.ok(cls.defaultMC > cls.smc_max && cls.defaultMC < 100, `Class ${key} invalid defaultMC`);
        assert.ok(cls.eq_mc_wb >= 0 && cls.eq_mc_wb < cls.smc_max, `Class ${key} invalid eq_mc_wb`);
        assert.ok(cls.k_base > 0, `Class ${key} invalid k_base`);
        assert.ok(cls.ea_kj_mol >= 15 && cls.ea_kj_mol <= 60, `Class ${key} unrealistic Ea`);
        for (const field of ['sugar', 'fiber', 'acid', 'fat']) {
            assert.ok(validLevels.has(cls[field]), `Class ${key}.${field} must be low/medium/high, got ${cls[field]}`);
        }
    }

    assert.ok(Array.isArray(foods.foods), 'data/foods.json must contain a foods array');
});

test('Moisture conversions and dry-solids mass balance are exact', () => {
    for (const wb of [0, 10, 15, 50, 85, 95]) {
        const db = Physics.wbToDb(wb);
        assert.ok(Math.abs(Physics.dbToWb(db) - wb) < 1e-12);
    }

    const y = Physics.calculateYield(10, 85, 15);
    assert.ok(Math.abs(y.solidsKg - 1.5) < 1e-12);
    assert.ok(Math.abs(y.finalWeight - 1.5 / 0.85) < 1e-12);
    assert.ok(Math.abs(y.finalWeight + y.waterRemoved - 10) < 1e-12);
    assert.ok(Math.abs(y.solidsKg - y.finalWeight * (1 - 0.15)) < 1e-12);

    assert.throws(() => Physics.wbToDb(100), RangeError);
    assert.throws(() => Physics.wbToDb(-1), RangeError);
    assert.throws(() => Physics.calculateYield(10, 50, 60), RangeError);
    assert.throws(() => Physics.calculateYield(0, 85, 15), RangeError);
});

test('Arrhenius kinetics, Fickian thickness scaling, and Lewis equilibrium model', () => {
    assert.equal(Physics.getThicknessFactor(5), 1);
    assert.equal(Physics.getThicknessFactor(10), 4);
    assert.throws(() => Physics.getThicknessFactor(0), RangeError);

    assert.equal(Physics.getTempFactor(50, 50, 30), 1);
    const expected55 = Math.exp((-30000 / CONSTANTS.R_UNIVERSAL) * ((1 / 328.15) - (1 / 323.15)));
    assert.ok(Math.abs(Physics.getTempFactor(55, 50, 30) - expected55) < 1e-12);
    assert.ok(Physics.getTempFactor(60, 50, 30) > Physics.getTempFactor(50, 50, 30));

    // Higher equilibrium moisture extends required drying time toward infinity
    const tNoEq = Physics.calculateTime(85, 15, 0.338, 1, 1, 0);
    const tWithEq = Physics.calculateTime(85, 15, 0.338, 1, 1, 3.5);
    assert.ok(tWithEq > tNoEq);

    // Cannot dry at or below equilibrium moisture
    assert.throws(() => Physics.calculateTime(85, 3.5, 0.338, 1, 1, 3.5), RangeError);
    assert.throws(() => Physics.calculateTime(85, 2.0, 0.338, 1, 1, 3.5), RangeError);

    // Multi-phase ODE exactness: phase durations match % of total AND end moisture === target
    const mp = Physics.calculateMultiPhaseSchedule({
        mc0_wb: 85,
        mcFinal_wb: 15,
        me_wb: 3.5,
        kRef: 0.338,
        thicknessMm: 5,
        eaKjMol: 30,
        phases: [
            { tempC: 65, durationPct: 25, damper: '50' },
            { tempC: 55, durationPct: 50, damper: '100' },
            { tempC: 45, durationPct: 25, damper: '75' }
        ]
    });
    const sumHours = mp.schedule.reduce((s, p) => s + p.timeHours, 0);
    assert.ok(Math.abs(sumHours - mp.totalTime) < 1e-12);
    assert.ok(Math.abs(mp.schedule[0].timeHours / mp.totalTime - 0.25) < 1e-12);
    assert.ok(Math.abs(mp.schedule[1].timeHours / mp.totalTime - 0.50) < 1e-12);
    assert.ok(Math.abs(mp.schedule[2].timeHours / mp.totalTime - 0.25) < 1e-12);
    assert.ok(Math.abs(mp.schedule[2].endMcWb - 15) < 1e-9);
    assert.ok(mp.schedule[0].startMcWb > mp.schedule[0].endMcWb);
    assert.ok(Math.abs(mp.schedule[0].endMcWb - mp.schedule[1].startMcWb) < 1e-12);

    // Normalization when durations do not sum to 100% (e.g. 33 + 33 + 33 = 99%)
    const mpNorm = Physics.calculateMultiPhaseSchedule({
        mc0_wb: 85,
        mcFinal_wb: 15,
        me_wb: 3.5,
        kRef: 0.338,
        thicknessMm: 5,
        eaKjMol: 30,
        phases: [
            { tempC: 50, durationPct: 33, damper: '100' },
            { tempC: 50, durationPct: 33, damper: '100' },
            { tempC: 50, durationPct: 33, damper: '100' }
        ]
    });
    assert.ok(Math.abs(mpNorm.totalTime - tWithEq) < 1e-9);
    assert.ok(Math.abs(mpNorm.schedule[2].endMcWb - 15) < 1e-9);
});

test('Psychrometrics match ISA, Arden Buck (1981), and steam-table benchmarks', () => {
    // ISA troposphere
    assert.ok(Math.abs(Physics.calculatePressure(0) - 101.325) < 1e-12);
    assert.ok(Math.abs(Physics.calculatePressure(1350) - 86.10) < 0.05); // Kathmandu
    assert.throws(() => Physics.calculatePressure(15000), RangeError);

    // Arden Buck (1981) vs IAPWS-95 steam table values (kPa)
    assert.ok(Math.abs(Physics.satVaporPressure(0) - 0.6113) < 0.001);
    assert.ok(Math.abs(Physics.satVaporPressure(25) - 3.169) < 0.005);
    assert.ok(Math.abs(Physics.satVaporPressure(50) - 12.352) < 0.01);
    assert.ok(Math.abs(Physics.satVaporPressure(100) - 101.325) < 0.05);

    // Exact mutual consistency between satVaporPressure and calculateDewPoint
    for (const [t, rh] of [[25, 60], [30, 80], [50, 20], [10, 100]]) {
        const td = Physics.calculateDewPoint(t, rh);
        const eaExpected = Physics.satVaporPressure(t) * (rh / 100);
        const eaFromTd = Physics.satVaporPressure(td);
        assert.ok(Math.abs(eaFromTd - eaExpected) < 1e-9, `Dew point mismatch at ${t}C/${rh}%`);
    }
    assert.equal(Physics.calculateDewPoint(25, 0), null);

    // Sensible heating conserves vapor pressure and humidity ratio, lowers RH, raises VPD
    const state = Physics.calculateHeatedAirState(1350, 25, 60, 30, 40);
    assert.ok(state.heatedRhPct < 60);
    assert.ok(state.heatedVpdKpa > state.ambientVpdKpa);
    assert.ok(state.tempForTargetRhC > 25);
    assert.ok(Math.abs(Physics.satVaporPressure(state.tempForTargetRhC) * 0.4 - state.eaKpa) < 1e-8);
    assert.ok(state.dehumidifyGkg > 0);
    assert.ok(state.enthalpyHeatedKjKg > state.enthalpyAmbientKjKg);

    // At very high target temperature, heated RH < 40% so dehumidification needed is 0
    const hotState = Physics.calculateHeatedAirState(1350, 25, 60, 45, 40);
    assert.ok(hotState.heatedRhPct < 40);
    assert.equal(hotState.dehumidifyGkg, 0);

    // Mass-basis humidity ratio (g/kg dry air) vs volumetric absolute humidity (g/m³)
    const w = Physics.calculateHumidityRatio(25, 60, 101.325);
    const rhoV = Physics.calculateAbsoluteHumidity(25, 60);
    assert.ok(w > 11.5 && w < 12.2);   // ≈ 11.88 g/kg at 25°C, 60% RH, 101.325 kPa
    assert.ok(rhoV > 13.5 && rhoV < 14.1); // ≈ 13.81 g/m³ at 25°C, 60% RH

    // Latent heat & minimum evaporative energy vs steam tables
    assert.ok(Math.abs(Physics.latentHeatVaporization(50) - 2381.9) < 1.0);
    assert.ok(Math.abs(Physics.latentHeatVaporization(60) - 2357.7) < 1.5);
    assert.ok(Math.abs(Physics.theoreticalMinEnergyKwh(8.235, 50) - (8.235 * 2381.95 / 3600)) < 0.005);
});
