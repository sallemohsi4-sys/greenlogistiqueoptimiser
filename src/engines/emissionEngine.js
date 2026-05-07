// ==============================
// 🌍 CO₂ Emission Engine
// Formula-based emission calculations for trucks
// ==============================

import { truckProfiles } from '../data/truckProfiles';

/**
 * Calculate CO₂ emissions for a truck trip
 * @param {number} distanceKm - Distance in km
 * @param {string} truckType - 'diesel' | 'electric' | 'hybrid'
 * @param {number} loadTonnes - Cargo weight in tonnes
 * @param {number} trafficFactor - Multiplier for traffic (1.0 = normal, 1.5 = heavy)
 * @returns {object} Emission details
 */
export function calculateEmissions(distanceKm, truckType = 'diesel', loadTonnes = 2, trafficFactor = 1.0) {
  const profile = truckProfiles[truckType];
  if (!profile) throw new Error(`Unknown truck type: ${truckType}`);

  let fuelConsumed = 0; // liters (or kWh for electric)
  let co2Emissions = 0; // kg
  let energyUnit = 'L';

  const adjustedDistance = distanceKm * trafficFactor;

  if (truckType === 'diesel') {
    // Fuel consumption: base + load factor
    const fuelRate = profile.fuelConsumptionBase + profile.fuelConsumptionPerTonne * loadTonnes;
    fuelConsumed = adjustedDistance * fuelRate;
    co2Emissions = fuelConsumed * profile.co2PerLiter;
    energyUnit = 'L';
  } else if (truckType === 'electric') {
    // Energy consumption in kWh
    const energyRate = profile.energyConsumptionBase + profile.energyConsumptionPerTonne * loadTonnes;
    fuelConsumed = adjustedDistance * energyRate;
    co2Emissions = fuelConsumed * profile.co2PerKwh;
    energyUnit = 'kWh';
  } else if (truckType === 'hybrid') {
    // Combined: 60% diesel + 40% electric
    const dieselDist = adjustedDistance * (1 - profile.electricRatio);
    const electricDist = adjustedDistance * profile.electricRatio;

    const dieselRate = profile.fuelConsumptionBase + profile.fuelConsumptionPerTonne * loadTonnes;
    const dieselFuel = dieselDist * dieselRate;
    const dieselCO2 = dieselFuel * profile.co2PerLiter;

    const electricRate = 0.8 + 0.04 * loadTonnes;
    const electricEnergy = electricDist * electricRate;
    const electricCO2 = electricEnergy * 0.4;

    fuelConsumed = dieselFuel;
    co2Emissions = dieselCO2 + electricCO2;
    energyUnit = 'L (diesel portion)';
  }

  // Cost calculation
  const cost = distanceKm * profile.costPerKm;

  return {
    distanceKm,
    truckType,
    loadTonnes,
    trafficFactor,
    fuelConsumed: parseFloat(fuelConsumed.toFixed(2)),
    co2Emissions: parseFloat(co2Emissions.toFixed(2)),
    energyUnit,
    costUSD: parseFloat(cost.toFixed(2)),
    efficiency: profile.efficiency,
    co2PerKm: parseFloat((co2Emissions / distanceKm).toFixed(3)),
  };
}

/**
 * Compare emissions before and after optimization
 */
export function compareEmissions(beforeDistance, afterDistance, truckType, loadTonnes, trafficFactor = 1.2) {
  const before = calculateEmissions(beforeDistance, truckType, loadTonnes, trafficFactor);
  const after = calculateEmissions(afterDistance, truckType, loadTonnes, 1.0); // optimized = better traffic

  const co2Saved = before.co2Emissions - after.co2Emissions;
  const fuelSaved = before.fuelConsumed - after.fuelConsumed;
  const costSaved = before.costUSD - after.costUSD;

  return {
    before,
    after,
    savings: {
      co2Saved: parseFloat(co2Saved.toFixed(2)),
      co2ReductionPct: parseFloat(((co2Saved / before.co2Emissions) * 100).toFixed(1)),
      fuelSaved: parseFloat(fuelSaved.toFixed(2)),
      fuelReductionPct: parseFloat(((fuelSaved / before.fuelConsumed) * 100).toFixed(1)),
      costSaved: parseFloat(costSaved.toFixed(2)),
      costReductionPct: parseFloat(((costSaved / before.costUSD) * 100).toFixed(1)),
    },
  };
}

/**
 * Estimate yearly fleet savings
 */
export function yearlyFleetSavings(co2SavedPerTrip, tripsPerDay = 10, workingDays = 250) {
  const yearlyCO2 = co2SavedPerTrip * tripsPerDay * workingDays;
  const treesEquivalent = Math.round(yearlyCO2 / 21); // 1 tree absorbs ~21kg CO₂/year
  return {
    yearlyCO2Saved: parseFloat(yearlyCO2.toFixed(0)),
    treesEquivalent,
    yearlyTrips: tripsPerDay * workingDays,
  };
}
