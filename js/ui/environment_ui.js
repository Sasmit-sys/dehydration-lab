// js/ui/environment_ui.js
import { 
  getAtmosphericPressure, 
  getDewPoint, 
  getVPD, 
  getHumidityRatio,
  getSaturationVaporPressure
} from '../core/psychrometrics.js';

export function initEnvironmentUI() {
  const calcBtn = document.getElementById('calcEnvBtn');
  if (!calcBtn) return;

  calcBtn.addEventListener('click', () => {
    try {
      // 1. Gather Inputs
      const altitude = parseFloat(document.getElementById('altitude').value) || 0;
      const roomTemp = parseFloat(document.getElementById('roomTemp').value) || 25;
      const roomRH = parseFloat(document.getElementById('roomRH').value) || 60;
      const targetTemp = roomTemp + 5; // Default target: heat room by 5°C

      // 2. Run Core Engine
      const pressure = getAtmosphericPressure(altitude);
      const dewPoint = getDewPoint(roomTemp, roomRH);
      const vpd = getVPD(roomTemp, roomRH);
      const humidityRatio = getHumidityRatio(roomTemp, roomRH, pressure) * 1000; // Convert to g/kg

      // Calculate target conditions (e.g., heating to drop RH to 40%)
      const targetEs = getSaturationVaporPressure(targetTemp);
      const actualEa = getSaturationVaporPressure(roomTemp) * (roomRH / 100);
      const targetRH = (actualEa / targetEs) * 100;
      const targetVPD = getVPD(targetTemp, targetRH);

      // 3. Update DOM Results
      document.getElementById('resPressure').textContent = pressure.toFixed(1);
      document.getElementById('resDewPoint').textContent = dewPoint.toFixed(1);
      document.getElementById('resVPD').textContent = vpd.toFixed(3);
      document.getElementById('resHumRatio').textContent = humidityRatio.toFixed(1);

      // 4. Generate Recommendations
      const recDiv = document.getElementById('envRecommendations');
      let recommendations = [];

      if (roomTemp <= dewPoint) {
        recommendations.push(`<div class="alert alert-danger">🚨 <strong>CRITICAL:</strong> Room temperature (${roomTemp}°C) is at or below the dew point (${dewPoint.toFixed(1)}°C). Condensation will occur, and the product will re-absorb moisture. <strong>Action:</strong> Heat the room immediately.</div>`);
      }

      if (vpd < 0.5) {
        recommendations.push(`<div class="alert alert-warning">⚠️ <strong>Low Air Thirst:</strong> VPD is ${vpd.toFixed(3)} kPa (below 0.5). The air is too saturated to dry effectively. Drying will be very slow.</div>`);
      } else if (vpd < 1.0) {
        recommendations.push(`<div class="alert alert-info">🟡 <strong>Moderate Air Thirst:</strong> VPD is ${vpd.toFixed(3)} kPa. Acceptable, but consider raising the room temperature to improve drying speed.</div>`);
      } else {
        recommendations.push(`<div class="alert" style="background: rgba(16, 185, 129, 0.1); border: 1px solid var(--success); color: var(--success);">🟢 <strong>Excellent Air Thirst:</strong> VPD is ${vpd.toFixed(3)} kPa. The air is "thirsty" enough for highly efficient drying.</div>`);
      }

      if (roomRH > 50) {
        recommendations.push(`
          <div class="alert alert-info">
            💧 <strong>High Humidity Strategy:</strong> Current RH is ${roomRH}%. To reach an ideal ~40% RH, you must either:
            <ul style="margin-top: 0.5rem; padding-left: 1.2rem;">
              <li><strong>Option A (Heater):</strong> Raise the room temperature to at least <strong>${targetTemp}°C</strong> (which will naturally drop RH to ~${targetRH.toFixed(0)}%).</li>
              <li><strong>Option B (Dehumidifier):</strong> Run a dehumidifier to actively remove moisture from the air.</li>
              <li><strong>Option C (AC Dry Mode):</strong> Use an AC to condense moisture, then reheating the air. (Note: Cooling temporarily slows the drying rate).</li>
            </ul>
          </div>
        `);
      }

      recDiv.innerHTML = recommendations.join('');

    } catch (error) {
      console.error("Environment Calculation Error:", error);
      alert("Please check your environment inputs.");
    }
  });
}
