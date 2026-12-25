// js/core/psychrometrics.js
// Pure math for environmental physics and psychrometrics.

const CP_AIR = 1.006; // kJ/(kg·K)
const CP_VAPOR = 1.86; // kJ/(kg·K)
const HG = 2501; // Latent heat of vaporization at 0°C (kJ/kg)

/**
 * Calculates atmospheric pressure based on altitude (FAO-56)
 */
export function getAtmosphericPressure(altitudeM) {
  return 101.325 * Math.pow((293 - 0.0065 * altitudeM) / 293, 5.256);
}

/**
 * Saturation Vapor Pressure (Tetens formula) in kPa
 */
export function getSaturationVaporPressure(tempC) {
  return 0.6108 * Math.exp((17.27 * tempC) / (tempC + 237.3));
}

/**
 * Actual Vapor Pressure in kPa
 */
export function getActualVaporPressure(tempC, relativeHumidityPercent) {
  return getSaturationVaporPressure(tempC) * (relativeHumidityPercent / 100);
}

/**
 * Dew Point Temperature (Magnus-Tetens) in °C
 */
export function getDewPoint(tempC, relativeHumidityPercent) {
  const ea = getActualVaporPressure(tempC, relativeHumidityPercent);
  const lnEa = Math.log(ea / 0.6108);
  return (237.3 * lnEa) / (17.27 - lnEa);
}

/**
 * Humidity Ratio (W) in kg water / kg dry air
 */
export function getHumidityRatio(tempC, relativeHumidityPercent, pressureKpa) {
  const ea = getActualVaporPressure(tempC, relativeHumidityPercent);
  return 0.622 * ea / (pressureKpa - ea);
}

/**
 * Moist Air Enthalpy (h) in kJ / kg dry air
 */
export function getEnthalpy(tempC, humidityRatio) {
  return CP_AIR * tempC + humidityRatio * (HG + CP_VAPOR * tempC);
}

/**
 * Vapor Pressure Deficit (VPD) in kPa
 */
export function getVPD(tempC, relativeHumidityPercent) {
  const es = getSaturationVaporPressure(tempC);
  const ea = getActualVaporPressure(tempC, relativeHumidityPercent);
  return es - ea;
}
