// tests/engine.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// Import directly from the JS modules (no JSON fetching)
import { CONSTANTS, Physics } from '../js/dehydration-engine-math.js';
import { MATRIX_CLASSES } from '../js/dehydration-engine-data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('HTML, CSS, and JS files are separated and properly namespaced', () => {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const css = fs.readFileSync(path.join(ROOT, 'css/dehydration-engine.css'), 'utf8');
    const mathJs = fs.readFileSync(path.join(ROOT, 'js/dehydration-engine-math.js'), 'utf8');
    const uiJs = fs.readFileSync(path.join(ROOT, 'js/dehydration-engine-ui.js'), 'utf8');

    // 1. HTML checks
    assert.ok(!/<style/i.test(html), 'index.html must not contain inline <style>');
    assert.ok(html.includes('<link rel="stylesheet" href="css/dehydration-engine.css">'));
    assert.ok(html.includes('<script type="module" src="js/dehydration-engine-ui.js"></script>'));
    assert.ok(html.includes('id="dehydration-engine"'));

    // 2. CSS scoping checks (basic check for the main wrapper)
    assert.ok(css.includes('#dehydration-engine'), 'CSS must be scoped to #dehydration-engine');

    // 3. Math module purity checks (No DOM or side effects)
    for (const forbidden of ['document', 'window', 'localStorage', 'alert(', 'confirm(']) {
        assert.ok(!mathJs.includes(forbidden), `Math module must not reference ${forbidden}`);
    }

    // 4. UI module checks
    assert.ok(!uiJs.includes('window.'), 'UI module must not write to window');
    assert.ok(!uiJs.includes('globalThis.'), 'UI module must not write to globalThis');
});

test('Matrix data module is valid, complete, and matches UI expectations', () => {
    const validLevels = new Set(['low', 'medium', 'high']);

    assert.deepEqual(Object.keys(MATRIX_CLASSES).sort(), ['1', '2', '3', '4', '5', '6', '7', '8']);
    
    for (const [key, cls] of Object.entries(MATRIX_CLASSES)) {
        assert.equal(typeof cls.name, 'string', `Class ${key} missing name`);
        assert.ok(cls.defaultMC > cls.smc_max && cls.defaultMC < 100, `Class ${key} invalid defaultMC`);
        assert.ok(cls.eq_mc_wb >= 0 && cls.eq_mc_wb < cls.smc_max, `Class ${key} invalid eq_mc_wb`);
        assert.ok(cls.k_base > 0, `Class ${key} invalid k_base`);
        assert.ok(cls.ea_kj_mol >= 15 && cls.ea_kj_mol <= 60, `Class ${key} unrealistic Ea`);
        
        for (const field of ['sugar', 'fiber', 'acid', 'fat']) {
            assert.ok(validLevels.has(cls[field]), `Class ${key}.${field} must be low/medium/high, got ${cls[field]}`);
        }
    }
});

test('Moisture conversions and dry-solids mass balance are exact', () => {
    for (const wb of [0, 10, 15, 50, 85, 95]) {
        const db = Physics.wbToDb(wb);
        assert.ok(Math.abs(Physics.dbToWb(db) - wb) < 1e-12);
    }

    const y = Physics.calculateYield(10, 85, 15);
    assert.ok(Math.abs(y.solidsKg - 1.5) < 1e-12);
    assert.ok(Math.abs(y.finalWeight + y.waterRemoved - 10) < 1e-12);

    assert.throws(() => Physics.wbToDb(100), RangeError);
    assert.throws(() => Physics.calculateYield(10, 50, 60), RangeError);
});

test('Arrhenius kinetics, Fickian thickness scaling, and Lewis equilibrium model', () => {
    assert.equal(Physics.getThicknessFactor(5), 1);
    assert.equal(Physics.getThicknessFactor(10), 4);
    assert.throws(() => Physics.getThicknessFactor(0), RangeError);

    assert.equal(Physics.getTempFactor(50, 50, 30), 1);
    
    // Cannot dry at or below equilibrium moisture
    assert.throws(() => Physics.calculateTime(85, 3.5, 0.338, 1, 1, 3.5), RangeError);
});

test('Psychrometrics match ISA and Arden Buck (1981) benchmarks', () => {
    // ISA troposphere
    assert.ok(Math.abs(Physics.calculatePressure(0) - 101.325) < 1e-12);
    assert.ok(Math.abs(Physics.calculatePressure(1350) - 86.10) < 0.1); // Kathmandu approx
    
    // Arden Buck (1981) vs steam table values (kPa)
    assert.ok(Math.abs(Physics.satVaporPressure(0) - 0.6113) < 0.001);
    assert.ok(Math.abs(Physics.satVaporPressure(25) - 3.169) < 0.005);
    assert.ok(Math.abs(Physics.satVaporPressure(100) - 101.325) < 0.05);

    // Dew point consistency
    const td = Physics.calculateDewPoint(25, 60);
    const eaExpected = Physics.satVaporPressure(25) * 0.6;
    const eaFromTd = Physics.satVaporPressure(td);
    assert.ok(Math.abs(eaFromTd - eaExpected) < 1e-9, 'Dew point mismatch');
    
    assert.equal(Physics.calculateDewPoint(25, 0), null);
});
