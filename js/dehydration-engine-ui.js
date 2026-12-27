// js/dehydration-engine-ui.js
import { CONSTANTS, Physics } from './dehydration-engine-math.js';
import { MATRIX_CLASSES } from './dehydration-engine-data.js';

const root = document.getElementById('dehydration-engine');

export function initDehydrationEngine() {
    if (!root) {
        console.error('Dehydration Engine: #dehydration-engine container not found.');
        return;
    }

    console.log('Dehydration Engine initializing...');

    populateMatrixDropdown();
    bindTabSwitching();
    bindExhaustToggle();
    bindPhaseBuilder();
    bindCalculationButtons();
    renderPhaseInputs();
    renderBatchLogList();

    console.log('Dehydration Engine initialized successfully.');
}

function populateMatrixDropdown() {
    const select = root.querySelector('#matrixClass');
    if (!select) {
        console.error('Matrix dropdown not found');
        return;
    }

    select.innerHTML = '';
    for (const [key, value] of Object.entries(MATRIX_CLASSES)) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = `Class ${key}: ${value.name}`;
        select.appendChild(option);
    }

    select.addEventListener('change', () => {
        const matrix = MATRIX_CLASSES[select.value];
        if (!matrix) return;

        const mcInit = root.querySelector('#mcInit');
        const mcInitVal = root.querySelector('#mcInitVal');
        const mcFinal = root.querySelector('#mcFinal');
        const mcFinalVal = root.querySelector('#mcFinalVal');
        const mcEq = root.querySelector('#mcEq');
        const mcFinalHint = root.querySelector('#mcFinalHint');

        if (mcInit) mcInit.value = matrix.defaultMC;
        if (mcInitVal) mcInitVal.textContent = matrix.defaultMC + '%';
        if (mcFinal) mcFinal.value = matrix.smc_max - 2;
        if (mcFinalVal) mcFinalVal.textContent = (matrix.smc_max - 2) + '%';
        if (mcEq) mcEq.value = matrix.eq_mc_wb;
        if (mcFinalHint) mcFinalHint.textContent = `Safe storage for this category requires ≤ ${matrix.smc_max}% WB.`;
    });
}

function bindTabSwitching() {
    root.querySelectorAll('.tool-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            root.querySelectorAll('.tool-tab').forEach(t => t.classList.remove('active'));
            root.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-tab');
            const panel = root.querySelector(`#panel-${targetId}`);
            if (panel) panel.classList.add('active');
        });
    });
}

function bindExhaustToggle() {
    const exhaustControl = root.querySelector('#hasExhaustControl');
    const phaseBuilder = root.querySelector('#phaseBuilder');
    if (exhaustControl && phaseBuilder) {
        exhaustControl.addEventListener('change', (e) => {
            phaseBuilder.style.display = e.target.checked ? 'block' : 'none';
        });
    }
}

function bindPhaseBuilder() {
    const numPhasesSelect = root.querySelector('#numPhases');
    if (numPhasesSelect) {
        numPhasesSelect.addEventListener('change', renderPhaseInputs);
    }
}

function bindCalculationButtons() {
    const calcBtn = root.querySelector('#calcKineticsBtn');
    if (calcBtn) calcBtn.addEventListener('click', runCalculation);

    const envBtn = root.querySelector('#calcEnvBtn');
    if (envBtn) envBtn.addEventListener('click', runEnvironmentCalculation);

    const sensoryBtn = root.querySelector('#calcSensoryBtn');
    if (sensoryBtn) sensoryBtn.addEventListener('click', runSensoryDiagnosis);

    const mouthfeelBtn = root.querySelector('#calcMouthfeelBtn');
    if (mouthfeelBtn) mouthfeelBtn.addEventListener('click', runMouthfeelPrediction);

    const saveBatchBtn = root.querySelector('#saveBatchBtn');
    if (saveBatchBtn) saveBatchBtn.addEventListener('click', saveBatchLog);

    const exportCsvBtn = root.querySelector('#exportBatchLog');
    if (exportCsvBtn) exportCsvBtn.addEventListener('click', () => exportBatches('csv'));

    const exportJsonBtn = root.querySelector('#exportBatchJSON');
    if (exportJsonBtn) exportJsonBtn.addEventListener('click', () => exportBatches('json'));

    const clearBatchBtn = root.querySelector('#clearBatchLog');
    if (clearBatchBtn) clearBatchBtn.addEventListener('click', clearBatchLog);
}

function getDamperDescription(value) {
    if (value == 100) return "Fully Open — 100% fresh air in, 100% moist air out";
    if (value == 0) return "Fully Closed — 0% fresh air, 100% internal recirculation";
    if (value >= 75) return `Mostly Open — ${value}% fresh air in, ${value}% moist air out`;
    if (value >= 50) return `Balanced — ${value}% fresh air in, ${value}% moist air out`;
    if (value >= 25) return `Mostly Closed — ${value}% fresh air in, ${100-value}% recirculation`;
    return `Nearly Closed — ${value}% fresh air in, ${100-value}% recirculation`;
}

function renderPhaseInputs() {
    const numPhasesSelect = root.querySelector('#numPhases');
    if (!numPhasesSelect) return;

    const num = parseInt(numPhasesSelect.value);
    const container = root.querySelector('#phaseInputsContainer');
    if (!container) return;

    let html = '';
    for (let i = 1; i <= num; i++) {
        let defaultTemp = 55;
        let defaultDamper = 50;
        let defaultDuration = 4;

        const enzymeGate = root.querySelector('#enzymeGate');
        const enzymeGateValue = enzymeGate ? enzymeGate.value : 'yes';

        if (i === 1 && enzymeGateValue === 'no') {
            defaultTemp = 65;
            defaultDamper = 25;
            defaultDuration = 2;
        } else if (i === num) {
            defaultTemp = 45;
            defaultDamper = 75;
            defaultDuration = 3;
        }

        html += `
            <div class="phase-card">
                <h5>Phase ${i}</h5>
                <div class="phase-grid">
                    <div class="form-group" style="margin:0;">
                        <label>Temp (°C)</label>
                        <input type="number" class="phase-temp" value="${defaultTemp}" min="30" max="90" step="1">
                    </div>
                    <div class="form-group" style="margin:0;">
                        <label>Duration (hours)</label>
                        <input type="number" class="phase-duration" value="${defaultDuration}" min="0.5" max="24" step="0.5">
                    </div>
                    <div class="form-group" style="margin:0;">
                        <label>
                            Airflow / Exhaust: <span class="exhaust-value" style="color: var(--accent); font-weight: 700;">${defaultDamper}%</span>
                        </label>
                        <input type="range" class="phase-damper" min="0" max="100" value="${defaultDamper}" step="5" 
                               style="width: 100%; accent-color: var(--accent); cursor: pointer;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.7rem; color: var(--text-secondary); margin-top: 0.25rem; font-weight: 600;">
                            <span>🌬️ Open (100% fresh air in, 100% exhaust out)</span>
                            <span>🔄 Closed (0% fresh air, 100% recirculation)</span>
                        </div>
                        <div class="exhaust-description" style="font-size: 0.75rem; color: var(--info); margin-top: 0.35rem; font-style: italic;">
                            ${getDamperDescription(defaultDamper)}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    container.innerHTML = html;

    container.querySelectorAll('.phase-damper').forEach(slider => {
        slider.addEventListener('input', (e) => {
            const formGroup = e.target.closest('.form-group');
            const valueSpan = formGroup.querySelector('.exhaust-value');
            const descDiv = formGroup.querySelector('.exhaust-description');
            const currentValue = parseInt(e.target.value);
            
            if (valueSpan) {
                valueSpan.textContent = currentValue + '%';
            }
            if (descDiv) {
                descDiv.textContent = getDamperDescription(currentValue);
            }
        });
    });
}

function runCalculation() {
    try {
        const classId = root.querySelector('#matrixClass').value;
        const matrix = MATRIX_CLASSES[classId];
        if (!matrix) {
            alert('Please select a matrix class');
            return;
        }

        const cropName = root.querySelector('#customCropName').value.trim() || matrix.name;
        const enzymeGate = root.querySelector('#enzymeGate').value;
        const initWeight = parseFloat(root.querySelector('#initialWeight').value);
        const initMC = parseFloat(root.querySelector('#mcInit').value);
        const finalMC = parseFloat(root.querySelector('#mcFinal').value);
        const mcEq = parseFloat(root.querySelector('#mcEq').value);
        const thickness = parseFloat(root.querySelector('#sliceThickness').value);
        const hasExhaust = root.querySelector('#hasExhaustControl').checked;

        if (finalMC <= mcEq) {
            alert(`⚠️ Warning: Your Target Final Moisture (${finalMC}%) is lower than the Equilibrium Moisture (${mcEq}%).\n\nThe product will likely not reach this dryness. Please raise your target moisture.`);
            return;
        }

        const yieldData = Physics.calculateYield(initWeight, initMC, finalMC);

        let totalTime = 0;
        let scheduleHtml = '';
        let actualFinalMC = initMC;
        let phases = [];

        if (!hasExhaust) {
            const kEff = Physics.effectiveRateConstant(matrix.k_base, thickness, 55, matrix.ea_kj_mol);
            totalTime = Physics.calculateTime(initMC, finalMC, kEff, 1, 1, mcEq);
            actualFinalMC = finalMC;
            scheduleHtml = `<div class="recommendation-box" style="border-color: var(--warning); background: rgba(245, 158, 11, 0.05);"><h4 style="color: var(--warning);">⚠️ Fixed Exhaust Limitation</h4><p>Without adjustable exhaust, you cannot trap heat for enzyme neutralization. Estimated drying time: <strong>${totalTime.toFixed(1)} hours</strong> at 55°C. <strong>Recommendation:</strong> Use chemical pre-treatment to prevent browning.</p></div>`;
        } else {
            const phaseElements = root.querySelectorAll('.phase-card');
            phaseElements.forEach(el => {
                phases.push({
                    tempC: parseFloat(el.querySelector('.phase-temp').value),
                    durationHours: parseFloat(el.querySelector('.phase-duration').value),
                    damper: el.querySelector('.phase-damper').value
                });
            });

            const scheduleData = Physics.calculateMultiPhaseSchedule({
                mc0_wb: initMC,
                me_wb: mcEq,
                kRef: matrix.k_base,
                thicknessMm: thickness,
                eaKjMol: matrix.ea_kj_mol,
                phases: phases
            });

            totalTime = scheduleData.totalTime;
            actualFinalMC = scheduleData.finalMcWb;

            scheduleHtml = `<h4 style="color: var(--accent); margin-bottom: 0.75rem;">📋 Multi-Phase Drying Schedule</h4>`;
            scheduleData.schedule.forEach((p, i) => {
                scheduleHtml += `
                    <div class="phase-card">
                        <h5>Phase ${i + 1}</h5>
                        <div class="phase-grid">
                            <div><strong>Temp:</strong> ${p.tempC}°C</div>
                            <div><strong>Duration:</strong> ${p.durationHours} hrs</div>
                            <div><strong>Exhaust:</strong> ${p.damper}% Open</div>
                            <div><strong>Moisture:</strong> ${p.startMcWb.toFixed(1)}% → ${p.endMcWb.toFixed(1)}%</div>
                        </div>
                    </div>
                `;
            });

            if (Math.abs(actualFinalMC - finalMC) > 0.5) {
                scheduleHtml += `
                    <div class="recommendation-box" style="border-color: var(--warning); background: rgba(245, 158, 11, 0.05); margin-top: 1rem;">
                        <h4 style="color: var(--warning);">⚠️ Target Moisture Not Achieved</h4>
                        <p>Your phase schedule will result in <strong>${actualFinalMC.toFixed(1)}%</strong> moisture, but your target is <strong>${finalMC}%</strong>.</p>
                        <p><strong>Suggestion:</strong> Adjust phase durations or temperatures to reach your target.</p>
                    </div>
                `;
            }
        }

        const minEnergy = Physics.theoreticalMinEnergyKwh(yieldData.waterRemoved, 55);

        root.querySelector('#resFinalWeight').textContent = yieldData.finalWeight.toFixed(2);
        root.querySelector('#resWaterRemoved').textContent = yieldData.waterRemoved.toFixed(2);
        root.querySelector('#resYield').textContent = yieldData.yieldPct.toFixed(1);
        root.querySelector('#resTime').textContent = totalTime.toFixed(1);
        root.querySelector('#resMinEnergy').textContent = minEnergy.toFixed(1);
        root.querySelector('#phaseSchedule').innerHTML = scheduleHtml;

        const alertsDiv = root.querySelector('#kineticsRecommendations');
        let recs = [];

        if (finalMC > matrix.smc_max) {
            recs.push(`🚨 <strong>Safety Warning:</strong> Target moisture (${finalMC}%) exceeds the Safe Moisture Content limit (${matrix.smc_max}%) for this matrix class. High risk of microbial spoilage.`);
        }

        if (enzymeGate === 'no' && (matrix.name.includes('High-Sugar') || matrix.name.includes('Very-High-Moisture, Low-Sugar, Low-Acid'))) {
            recs.push(`⚠️ <strong>Pretreatment Not Verified:</strong> For this crop category, skipping pretreatment carries a high risk of browning. <strong>Recommendation:</strong> At the start, dry with high temperature with exhaust closed or 20-25% open for 1-2 hours to allow the product core to reach >60°C.`);
        }

        if (matrix.name.includes('Starch-Dominant') && thickness > 6) {
            recs.push(`🥔 <strong>Starch Gelatinization Risk:</strong> Slices thicker than 6mm may trap water if overheated. Keep uniform thin slicing (3-5mm) and do not exceed 65°C.`);
        }

        if (recs.length === 0) {
            recs.push(`✅ <strong>Optimal Parameters:</strong> Your settings align with scientific protocols for ${cropName}.`);
        }

        alertsDiv.querySelector('#recList').innerHTML = recs.map(r => `<li>${r}</li>`).join('');

    } catch (error) {
        console.error("Calculation Error:", error);
        alert("Calculation error: " + error.message);
    }
}

function runEnvironmentCalculation() {
    try {
        const altitude = parseFloat(root.querySelector('#altitude').value) || 0;
        const ambientTemp = parseFloat(root.querySelector('#ambientTemp').value) || 25;
        const ambientRh = parseFloat(root.querySelector('#ambientRH').value) || 60;
        const targetTemp = parseFloat(root.querySelector('#targetRoomTemp').value) || 30;

        const state = Physics.calculateHeatedAirState(altitude, ambientTemp, ambientRh, targetTemp, 40);

        root.querySelector('#resPressure').textContent = state.pressureKpa.toFixed(1);
        root.querySelector('#resDewPoint').textContent = state.dewPointC !== null ? state.dewPointC.toFixed(1) : 'N/A';
        root.querySelector('#resVPD').textContent = state.heatedVpdKpa.toFixed(3);
        root.querySelector('#resHeatedRH').textContent = state.heatedRhPct.toFixed(1);
        root.querySelector('#resAbsHumidity').textContent = state.humidityRatioGkg.toFixed(1);
        root.querySelector('#resVolHumidity').textContent = state.absHumidityGm3.toFixed(1);

        const recsDiv = root.querySelector('#roomList');
        let recs = [];

        if (ambientTemp <= state.dewPointC) {
            recs.push(`🚨 <strong>CRITICAL:</strong> Room temperature (${ambientTemp}°C) is at or below the dew point (${state.dewPointC.toFixed(1)}°C). Condensation will occur, and the product will re-absorb moisture. <strong>Action:</strong> Heat the room immediately.`);
        }

        if (state.heatedVpdKpa < 0.5) {
            recs.push(`⚠️ <strong>Low Air Thirst:</strong> VPD is ${state.heatedVpdKpa.toFixed(3)} kPa (below 0.5). The air is too saturated to dry effectively.`);
        } else if (state.heatedVpdKpa < 1.0) {
            recs.push(`🟡 <strong>Moderate Air Thirst:</strong> VPD is ${state.heatedVpdKpa.toFixed(3)} kPa. Acceptable, but consider raising the room temperature to improve drying speed.`);
        } else {
            recs.push(`🟢 <strong>Excellent Air Thirst:</strong> VPD is ${state.heatedVpdKpa.toFixed(3)} kPa. The air is "thirsty" enough for highly efficient drying.`);
        }

        if (ambientRh > 50) {
            const tempNeeded = state.tempForTargetRhC !== null ? state.tempForTargetRhC.toFixed(1) : 'N/A';
            recs.push(`💧 <strong>High Humidity Strategy:</strong> Current RH is ${ambientRh}%. To reach an ideal ~40% RH, you must either:
                <ul style="margin-top: 0.5rem; padding-left: 1.2rem;">
                    <li><strong>Option A (Heater):</strong> Raise the room temperature to at least <strong>${tempNeeded}°C</strong> (which will naturally drop RH to ~40%).</li>
                    <li><strong>Option B (Dehumidifier/AC):</strong> Run a dehumidifier or AC in dry mode to actively remove moisture from the air.</li>
                </ul>`);
        }

        recsDiv.innerHTML = recs.map(r => `<li>${r}</li>`).join('');

    } catch (error) {
        console.error("Environment Error:", error);
        root.querySelector('#roomList').innerHTML = `<li style="color: var(--danger);">Error: ${error.message}</li>`;
    }
}

function runSensoryDiagnosis() {
    const visual = root.querySelector('#sensoryVisual').value;
    const tactile = root.querySelector('#sensoryTactile').value;
    const aroma = root.querySelector('#sensoryAroma').value;
    const jar = root.querySelector('#sensoryJar').value;

    const explanations = [];
    const verifications = [];

    if (visual === 'glossy' || tactile === 'sticky') {
        explanations.push("Residual surface moisture or high soluble-solids concentration (hygroscopicity).");
        explanations.push("Moisture redistribution from the core to the surface during cooling.");
        verifications.push("Measure water activity ($a_w$) directly using a meter.");
        verifications.push("Perform the 24-hour Jar Test to check for condensation.");
    }
    if (tactile === 'hard_outside') {
        explanations.push("Case hardening: Surface dried too rapidly, trapping moisture inside.");
        verifications.push("Cut the thickest piece in half to check the core moisture.");
    }
    if (visual === 'darkened' && aroma === 'cooked') {
        explanations.push("Non-enzymatic browning (Maillard reaction): Final temperature was too high for the sugar content.");
        verifications.push("Drop temperature to 40-45°C in the final 20% of drying time.");
    }
    if (visual === 'mold') {
        explanations.push("Microbial spoilage: Target moisture was too high, or product was packaged while still warm.");
        verifications.push("Discard batch. Ensure $a_w$ < 0.65 and cool completely before sealing.");
    }

    if (explanations.length === 0) {
        explanations.push("Observations align with standard drying progression.");
        verifications.push("Verify final moisture content against target specifications.");
    }

    const resultDiv = root.querySelector('#sensoryResult');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <h4>🧠 Sensory Diagnosis</h4>
        <p><strong>Possible Explanations:</strong></p>
        <ul>${explanations.map(e => `<li>${e}</li>`).join('')}</ul>
        <p style="margin-top: 0.75rem;"><strong>Recommended Verification:</strong></p>
        <ul>${verifications.map(v => `<li>${v}</li>`).join('')}</ul>
    `;
}

function runMouthfeelPrediction() {
    const sugar = root.querySelector('#sugarLevel').value;
    const fiber = root.querySelector('#fiberLevel').value;
    const acid = root.querySelector('#acidLevel').value;
    const fat = root.querySelector('#fatLevel').value;

    let dimensions = { contracting: 0, coating: 0, drying: 0, crunch: 0 };
    let description = '';

    if (acid === 'high') dimensions.contracting += 3; else if (acid === 'medium') dimensions.contracting += 1.5;
    if (fiber === 'high') dimensions.contracting += 1;
    if (sugar === 'high') dimensions.coating += 3; else if (sugar === 'medium') dimensions.coating += 1.5;
    if (fat === 'high') dimensions.coating += 3; else if (fat === 'medium') dimensions.coating += 1.5;
    if (fiber === 'high') dimensions.drying += 3; else if (fiber === 'medium') dimensions.drying += 1.5;
    if (sugar === 'low') dimensions.drying += 1;
    if (fiber === 'high' && sugar === 'low') dimensions.crunch += 3;

    const maxDim = Math.max(dimensions.contracting, dimensions.coating, dimensions.drying, dimensions.crunch);
    
    if (maxDim === dimensions.contracting) {
        description = `<strong>Contracting (Pucker/Cleansing):</strong> Creates a puckering, refreshing sensation. Driven by high acidity and/or tannins (e.g., dried Lapsi, Timbur, Citrus). <em>Best used as flavoring agent or balanced with sugar.</em>`;
    } else if (maxDim === dimensions.coating) {
        description = `<strong>Coating (Rich/Film-forming):</strong> Leaves a residual film on the palate, feeling rich and lingering. Driven by high sugar and/or fat (e.g., dried Mango, Dates, Coconut). <em>Best as standalone snack or paired with contracting elements.</em>`;
    } else if (maxDim === dimensions.crunch) {
        description = `<strong>Crunchy / Brittle:</strong> Shatters cleanly when bitten. Driven by low sugar, low moisture, and high fiber/starch (e.g., dried Ginger, Cassava chips, Vegetable crisps). <em>Best as savory snacks or soup garnishes.</em>`;
    } else {
        description = `<strong>Drying / Pliable (Absorbent/Chewy):</strong> Absorbs saliva, creating a chewy or powdery finish. Driven by high fiber, starch, and low sugar/fat (e.g., dried Apple, Peach, Herbs). <em>Versatile for baking, rehydration, or teas.</em>`;
    }

    if (fat === 'high' || fat === 'medium') {
        description += `<br><br>🛡️ <strong>Packaging Alert:</strong> Moderate-to-high fat content increases risk of lipid oxidation (rancidity). Use oxygen-barrier packaging (foil-lined, vacuum seal, or oxygen absorber). Store in cool, dark place.`;
    }

    const resultDiv = root.querySelector('#mouthfeelResult');
    resultDiv.style.display = 'block';
    resultDiv.querySelector('#mouthfeelText').innerHTML = description;
}

function saveBatchLog() {
    const cropName = root.querySelector('#logCropName').value.trim();
    const initW = parseFloat(root.querySelector('#logInitialWeight').value);
    const finalW = parseFloat(root.querySelector('#logFinalWeight').value);
    const actualTime = parseFloat(root.querySelector('#logActualTime').value);
    const temp = parseFloat(root.querySelector('#logTemp').value);
    const thickness = parseFloat(root.querySelector('#logThickness').value);
    const energy = parseFloat(root.querySelector('#logEnergy').value);
    const roomRh = parseFloat(root.querySelector('#logRoomRH').value);
    const preTreatment = root.querySelector('#logPreTreatment').value;
    const texture = root.querySelector('#logFinalTexture').value;
    const grade = root.querySelector('#logQualityGrade').value;
    const notes = root.querySelector('#logNotes').value.trim();

    if (!cropName || isNaN(initW) || isNaN(finalW) || isNaN(actualTime)) {
        showToast('Please fill in crop name, initial weight, final weight, and actual time.', 'error');
        return;
    }

    const actualYield = (finalW / initW) * 100;
    const predictedTime = parseFloat(root.querySelector('#resTime').textContent) || actualTime;
    const predictedYield = parseFloat(root.querySelector('#resYield').textContent) || actualYield;

    let diagnosis = '';
    const timeRatio = actualTime / predictedTime;
    const yieldRatio = actualYield / predictedYield;

    if (texture === 'sticky') diagnosis = '⚠️ <strong>Sticky/Soggy:</strong> Final temperature was likely too high, causing sugar degradation. Or, humidity was too high in the final phase. <strong>Fix:</strong> Next batch, drop temp to 45-48°C in final 20% of drying. Increase recirculation (exhaust 25% open) in final phase.';
    else if (texture === 'brittle') diagnosis = '⚠️ <strong>Too Brittle/Burnt:</strong> Temperature was too high or time too long. <strong>Fix:</strong> Reduce temp by 5-10°C.';
    else if (texture === 'casehardened') diagnosis = '🛡️ <strong>Case Hardening:</strong> Outer layer dried too fast, trapping moisture inside. <strong>Fix:</strong> Start at lower temp (45-50°C) for first 2 hours, then increase. Ensure high airflow (exhaust 100% open) in early phase.';
    else if (texture === 'moldy') diagnosis = '🦠 <strong>Mold/Spoilage:</strong> Target moisture was too high, or product was packaged while still warm. <strong>Fix:</strong> Ensure $a_w$ < 0.65. Cool completely before sealing.';
    else if (texture === 'discolored') diagnosis = '🎨 <strong>Discoloration/Browning:</strong> Enzymatic or non-enzymatic browning occurred. <strong>Fix:</strong> If enzymatic: add pre-treatment or add initial phase at 60-65°C with exhaust closed (20-25% open) for 1-2 hrs. If non-enzymatic: reduce final phase temperature to 40-45°C.';
    else if (timeRatio > 1.3) diagnosis = `⏳ <strong>Slow Drying:</strong> Took ${timeRatio.toFixed(1)}x longer than predicted. Likely causes: ambient humidity too high (check: room RH was ${roomRh || 'unknown'}%), trays overloaded, or airflow blocked. <strong>Fix:</strong> Reduce load by 20%, ensure uniform airflow.`;
    else if (timeRatio < 0.7) diagnosis = `⚡ <strong>Faster Than Expected:</strong> Dried ${timeRatio.toFixed(1)}x faster than predicted. Likely causes: slices thinner than specified, or ambient air very dry. <strong>Note:</strong> Verify final moisture — may be over-dried.`;
    else if (yieldRatio > 1.2) diagnosis = `📊 <strong>Higher Yield Than Expected:</strong> Actual yield ${actualYield.toFixed(1)}% vs predicted ${predictedYield.toFixed(1)}%. Product may be under-dried (still contains excess moisture). Verify with jar test.`;
    else if (yieldRatio < 0.8) diagnosis = `📊 <strong>Lower Yield Than Expected:</strong> Actual yield ${actualYield.toFixed(1)}% vs predicted ${predictedYield.toFixed(1)}%. Product may be over-dried, or there was significant waste during preparation.`;
    else diagnosis = '✅ <strong>Successful Batch:</strong> Results align with scientific predictions. Maintain these parameters for future runs.';

    const troubleshootDiv = root.querySelector('#troubleshootResult');
    troubleshootDiv.style.display = 'block';
    troubleshootDiv.querySelector('#troubleshootText').innerHTML = diagnosis;
    troubleshootDiv.className = 'recommendation-box ' + (texture === 'moldy' || texture === 'casehardened' ? 'danger' : texture === 'perfect' ? 'success' : '');

    const batch = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        crop: cropName,
        initialWeight: initW,
        finalWeight: finalW,
        actualYield: actualYield.toFixed(1),
        predictedYield: predictedYield.toFixed(1),
        actualTime: actualTime,
        predictedTime: predictedTime.toFixed(1),
        temp: temp,
        thickness: thickness,
        energy: energy,
        roomRh: roomRh,
        preTreatment: preTreatment,
        texture: texture,
        grade: grade,
        notes: notes
    };

    const batches = JSON.parse(localStorage.getItem('dehydration_batches') || '[]');
    batches.unshift(batch);
    if (batches.length > 100) batches.pop();
    localStorage.setItem('dehydration_batches', JSON.stringify(batches));
    
    renderBatchLogList();
    showToast('✓ Batch saved & analyzed (Diagnosis shown above, not saved to log)');
}

function renderBatchLogList() {
    const batches = JSON.parse(localStorage.getItem('dehydration_batches') || '[]');
    const container = root.querySelector('#batchLogList');
    
    if (batches.length === 0) {
        container.innerHTML = '<div style="text-align:center; color:var(--text-secondary); padding:2rem;">No batches saved yet.</div>';
        return;
    }

    container.innerHTML = batches.map(b => `
        <div class="batch-item">
            <div class="batch-header">
                <span class="batch-title">${b.crop} ${b.grade ? '(Grade ' + b.grade + ')' : ''}</span>
                <span class="batch-date">${b.date}</span>
            </div>
            <div class="batch-details">
                <div class="batch-detail-item"><div class="label">Initial Weight</div><div class="value">${b.initialWeight} kg</div></div>
                <div class="batch-detail-item"><div class="label">Final Weight</div><div class="value">${b.finalWeight} kg</div></div>
                <div class="batch-detail-item"><div class="label">Actual Yield</div><div class="value">${b.actualYield}%</div></div>
                <div class="batch-detail-item"><div class="label">Predicted Yield</div><div class="value">${b.predictedYield}%</div></div>
                <div class="batch-detail-item"><div class="label">Actual Time</div><div class="value">${b.actualTime}h</div></div>
                <div class="batch-detail-item"><div class="label">Predicted Time</div><div class="value">${b.predictedTime}h</div></div>
                <div class="batch-detail-item"><div class="label">Temp</div><div class="value">${b.temp || '—'}°C</div></div>
                <div class="batch-detail-item"><div class="label">Thickness</div><div class="value">${b.thickness || '—'}mm</div></div>
                <div class="batch-detail-item"><div class="label">Energy</div><div class="value">${b.energy || '—'} kWh</div></div>
                <div class="batch-detail-item"><div class="label">Room RH</div><div class="value">${b.roomRh || '—'}%</div></div>
                <div class="batch-detail-item"><div class="label">Pre-treatment</div><div class="value">${b.preTreatment || 'none'}</div></div>
                <div class="batch-detail-item"><div class="label">Texture</div><div class="value">${b.texture}</div></div>
            </div>
            ${b.notes ? `<div style="font-size: 0.85rem; color: var(--text-primary); margin-bottom: 0.5rem; padding: 0.5rem; background: var(--bg-primary); border-radius: 6px;"><strong>Notes:</strong> ${b.notes}</div>` : ''}
        </div>
    `).join('');
}

function exportBatches(format) {
    const batches = JSON.parse(localStorage.getItem('dehydration_batches') || '[]');
    if (batches.length === 0) {
        showToast('No batches to export', 'error');
        return;
    }

    if (format === 'csv') {
        const headers = ['Date', 'Crop', 'Grade', 'Initial Weight (kg)', 'Final Weight (kg)', 'Actual Yield (%)', 'Predicted Yield (%)', 'Actual Time (h)', 'Predicted Time (h)', 'Temp (°C)', 'Thickness (mm)', 'Energy (kWh)', 'Room RH (%)', 'Pre-treatment', 'Texture', 'Notes'];
        const rows = batches.map(b => [
            b.date, b.crop, b.grade || '', b.initialWeight, b.finalWeight, b.actualYield, b.predictedYield,
            b.actualTime, b.predictedTime, b.temp || '', b.thickness || '', b.energy || '', b.roomRh || '',
            b.preTreatment || 'none', b.texture, `"${(b.notes || '').replace(/"/g, '""')}"`
        ]);
        const csv = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        downloadFile(csv, `dehydration_batch_log_${Date.now()}.csv`, 'text/csv;charset=utf-8;');
    } else {
        downloadFile(JSON.stringify(batches, null, 2), `dehydration_batch_log_${Date.now()}.json`, 'application/json');
    }
    showToast(`✓ Batch log exported as ${format.toUpperCase()}`);
}

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function clearBatchLog() {
    if (!confirm('Delete all batch logs? This cannot be undone.')) return;
    localStorage.removeItem('dehydration_batches');
    renderBatchLogList();
    root.querySelector('#troubleshootResult').style.display = 'none';
    showToast('✓ Batch log cleared');
}

function showToast(msg, type = 'info') {
    let toast = root.querySelector('#toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        root.appendChild(toast);
    }
    toast.textContent = msg;
    toast.className = 'toast show ' + (type === 'error' ? 'error' : '');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDehydrationEngine);
} else {
    initDehydrationEngine();
}
