// ==============================
// 🌱 Eco Score & Suggestion Engine
// Green Score (0-100) + AI Recommendations
// ==============================

/**
 * Calculate the Green Score (0 → 100)
 * Higher = greener/more sustainable
 */
export function calculateGreenScore({
  co2ReductionPct = 0,
  fuelReductionPct = 0,
  routeEfficiencyPct = 0,
  truckType = 'diesel',
  loadUtilizationPct = 50,
}) {
  // Weights for each factor
  const weights = {
    emissions: 0.30,
    fuel: 0.20,
    route: 0.20,
    truckType: 0.15,
    loadUtil: 0.15,
  };

  // Truck type bonus
  const truckBonus = {
    diesel: 20,
    hybrid: 60,
    electric: 95,
  };

  // Normalize each component to 0-100
  const emissionScore = Math.min(100, co2ReductionPct * 2.5);
  const fuelScore = Math.min(100, fuelReductionPct * 2.5);
  const routeScore = Math.min(100, routeEfficiencyPct * 3);
  const truckScore = truckBonus[truckType] || 20;
  const loadScore = Math.min(100, loadUtilizationPct * 1.25);

  // Weighted composite
  const score =
    emissionScore * weights.emissions +
    fuelScore * weights.fuel +
    routeScore * weights.route +
    truckScore * weights.truckType +
    loadScore * weights.loadUtil;

  return {
    totalScore: Math.round(Math.min(100, Math.max(0, score))),
    breakdown: {
      emissions: { score: Math.round(emissionScore), weight: weights.emissions },
      fuel: { score: Math.round(fuelScore), weight: weights.fuel },
      route: { score: Math.round(routeScore), weight: weights.route },
      truckType: { score: Math.round(truckScore), weight: weights.truckType },
      loadUtilization: { score: Math.round(loadScore), weight: weights.loadUtil },
    },
  };
}

/**
 * Generate eco recommendations based on current trip data
 */
export function generateRecommendations({
  truckType = 'diesel',
  co2ReductionPct = 0,
  loadUtilizationPct = 50,
  numStops = 3,
  hasEmptyReturn = false,
  distanceKm = 0,
}) {
  const recommendations = [];

  // Truck type recommendations
  if (truckType === 'diesel') {
    recommendations.push({
      id: 'switch-electric',
      priority: 'high',
      icon: '⚡',
      title: 'Switch to Electric Trucks',
      description: `Electric trucks emit up to 85% less CO₂. For ${distanceKm.toFixed(0)}km routes, an electric truck would save ~${(distanceKm * 0.8).toFixed(0)}kg of CO₂.`,
      impact: 'high',
      savingsPct: 85,
    });
    recommendations.push({
      id: 'switch-hybrid',
      priority: 'medium',
      icon: '🔋',
      title: 'Consider Hybrid Trucks',
      description: 'Hybrid trucks reduce emissions by 40-50% while maintaining diesel-range flexibility.',
      impact: 'medium',
      savingsPct: 45,
    });
  } else if (truckType === 'hybrid') {
    recommendations.push({
      id: 'upgrade-electric',
      priority: 'medium',
      icon: '⚡',
      title: 'Upgrade to Full Electric',
      description: 'Your hybrid is good! Going full electric could save an additional 40% emissions.',
      impact: 'medium',
      savingsPct: 40,
    });
  }

  // Load utilization
  if (loadUtilizationPct < 60) {
    recommendations.push({
      id: 'merge-deliveries',
      priority: 'high',
      icon: '📦',
      title: 'Merge Deliveries',
      description: `Current load utilization is only ${loadUtilizationPct.toFixed(0)}%. Combine deliveries to maximize truck capacity and reduce trips.`,
      impact: 'high',
      savingsPct: Math.round((100 - loadUtilizationPct) * 0.4),
    });
  }

  // Stops optimization
  if (numStops > 4) {
    recommendations.push({
      id: 'optimize-schedule',
      priority: 'medium',
      icon: '📅',
      title: 'Optimize Delivery Schedule',
      description: `${numStops} stops detected. Consider splitting into 2 optimized routes for better efficiency.`,
      impact: 'medium',
      savingsPct: 15,
    });
  }

  // Empty returns
  if (hasEmptyReturn) {
    recommendations.push({
      id: 'reduce-empty',
      priority: 'high',
      icon: '🔄',
      title: 'Reduce Empty Return Trips',
      description: 'Plan backhaul pickups on return to depot. This can reduce fleet-wide emissions by 20-30%.',
      impact: 'high',
      savingsPct: 25,
    });
  }

  // Route optimization acknowledgement
  if (co2ReductionPct > 15) {
    recommendations.push({
      id: 'great-optimization',
      priority: 'info',
      icon: '🎯',
      title: 'Excellent Route Optimization!',
      description: `Your optimized route reduces CO₂ by ${co2ReductionPct.toFixed(1)}%. Keep using the optimizer for every trip.`,
      impact: 'positive',
      savingsPct: 0,
    });
  }

  // General always-applicable tips
  recommendations.push({
    id: 'eco-driving',
    priority: 'low',
    icon: '🌿',
    title: 'Enable Eco-Driving Mode',
    description: 'Train drivers to use eco-driving techniques: steady speed, gradual braking, optimal gear shifting.',
    impact: 'low',
    savingsPct: 10,
  });

  return recommendations.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, info: 2, low: 3 };
    return (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3);
  });
}

/**
 * Get the Green Score label and color
 */
export function getScoreLabel(score) {
  if (score >= 80) return { label: 'Excellent', color: '#00e676', emoji: '🌟' };
  if (score >= 60) return { label: 'Good', color: '#69f0ae', emoji: '👍' };
  if (score >= 40) return { label: 'Average', color: '#ffd740', emoji: '⚠️' };
  if (score >= 20) return { label: 'Poor', color: '#ff9100', emoji: '🔶' };
  return { label: 'Critical', color: '#ff5252', emoji: '🔴' };
}
