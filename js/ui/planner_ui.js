// js/ui/planner_ui.js
import { MATRIX_CLASSES, getMatrixDefaults, getEnzymeRisk } from '../data/matrices.js';
import { calculateYield } from '../core/mass_balance.js';
import { calculateMultiPhaseTime } from '../core/kinetics.js';
import { assessEnzymeRisk } from '../core/validation.js';

export function initPlannerUI() {
  const matrixSelect = document.getElementById('matrixClass');
  const initMCInput = document.getElementById('initMC');
  const finalMCInput = document.getElementById('finalMC');
  const calcBtn = document.getElementById('calcPlannerBtn');

  // Auto-fill defaults when matrix class changes
  matrixSelect.addEventListener('change', () => {
    const classId = parseInt(matrixSelect.value);
    const defaults = getMatrixDefaults(classId);
    if (defaults) {
      initMCInput.value = defaults.initialMoistureWB;
      finalMCInput.value = defaults.targetMoistureWB;
    }
  });

  // Handle Calculation
  calcBtn.addEventListener('click', () => {
    try {
      // 1. Gather Inputs
      const classId = parseInt(matrixSelect.value);
      const cropName = document.getElementById('cropName').value.trim() || MATRIX_CLASSES[classId].name;
      const enzymeGate = document.getElementById('enzymeGate').value;
      const initWeight = parseFloat(document.getElementById('initWeight').value);
      const initMC = parseFloat(initMCInput.value);
      const finalMC = parseFloat(finalMCInput.value);
      const thickness = parseFloat(document.getElementById('thickness').value);
      const temp = parseFloat(document.getElementById('temp').value);
      const efficiency = parseFloat(document.getElementById('efficiency').value);

      // 2. Run Core Engine
      const yieldData = calculateYield(initWeight, initMC, finalMC);
      
      // Simplified single-phase calculation for demonstration (can be expanded to multi-phase UI)
      const phases = [{
        tempC: temp,
        durationPercent: 100,
        thicknessMm: thickness,
        kRef: 0.35, // Default literature estimate
        Ea: 30000,  // Default activation energy J/mol
        n: 1.0
      }];
      
      // Equilibrium MC estimation (simplified: ~2-3% for standard drying conditions)
      const equilibriumMC = 2.5; 
      const timeData = calculateMultiPhaseTime(phases, initMC, finalMC, equilibriumMC);

      // Energy estimation: ~0.67 kWh per kg of water removed / efficiency
      const energyKwh = (yieldData.waterRemovedKg * 0.67) / efficiency;

      // 3. Run Validation
      const enzymeRiskLevel = getEnzymeRisk(classId);
      const enzymeAssessment = assessEnzymeRisk(enzymeGate === 'yes', enzymeRiskLevel, cropName);

      // 4. Update DOM
      document.getElementById('resFinalWeight').textContent = yieldData.finalWeightKg.toFixed(2);
      document.getElementById('resWaterRemoved').textContent = yieldData.waterRemovedKg.toFixed(2);
      document.getElementById('resYield').textContent = yieldData.yieldPercent.toFixed(1);
      document.getElementById('resTime').textContent = timeData.totalTimeHours.toFixed(1);
      document.getElementById('resEnergy').textContent = energyKwh.toFixed(1);

      // Render Enzyme Warning (Using exact requested phrasing)
      const enzymeAlertDiv = document.getElementById('enzymeAlert');
      if (enzymeAssessment.status === 'unverified_risk') {
        enzymeAlertDiv.innerHTML = `
          <div class="alert alert-warning">
            <strong>⚠️ Pretreatment Not Verified:</strong> 
            For this crop category, skipping pretreatment carries a high risk of browning. 
            <strong>Recommendation:</strong> At the start, dry with high temperature with exhaust closed or 20-25% open for 1-2 hours to allow the product core to reach >60°C.
          </div>
        `;
      } else {
        enzymeAlertDiv.innerHTML = '';
      }

      // Render SMC Warning
      const smcMax = MATRIX_CLASSES[classId].smcMax; // Note: adjust if your matrices.js uses smc_max
      const smcAlertDiv = document.getElementById('smcAlert');
      if (finalMC > smcMax) {
        smcAlertDiv.innerHTML = `
          <div class="alert alert-danger">
            <strong>🚨 Safety Warning:</strong> Target moisture (${finalMC}%) exceeds the recommended Safe Moisture Content limit (${smcMax}%) for this matrix class. High risk of microbial spoilage.
          </div>
        `;
      } else {
        smcAlertDiv.innerHTML = '';
      }

      // Render Phase Schedule
      const scheduleDiv = document.getElementById('phaseSchedule');
      scheduleDiv.innerHTML = `
        <h4 style="margin-bottom: 0.5rem; color: var(--accent);">📋 Estimated Phase Schedule</h4>
        ${timeData.phaseBreakdown.map((p, i) => `
          <div class="phase-card">
            <h5>Phase ${i + 1}</h5>
            <div class="phase-grid">
              <div><strong>Temp:</strong> ${p.tempC}°C</div>
              <div><strong>Duration:</strong> ${p.estimatedTimeHours} hrs</div>
              <div><strong>Target MC:</strong> ~${p.targetMC_wb}%</div>
            </div>
          </div>
        `).join('')}
      `;

    } catch (error) {
      console.error("Calculation Error:", error);
      alert("Please check your inputs. Target moisture cannot be lower than equilibrium moisture.");
    }
  });
}
