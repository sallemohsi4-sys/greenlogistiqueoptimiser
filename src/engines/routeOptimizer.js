// ==============================
// 🚀 Route Optimizer Engine
// Nearest-Neighbor + 2-Opt Improvement for TSP
// ==============================

// Haversine distance in km between two lat/lng points
export function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

// Build distance matrix for all points (depot + deliveries)
export function buildDistanceMatrix(points) {
  const n = points.length;
  const matrix = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const d = haversineDistance(points[i].lat, points[i].lng, points[j].lat, points[j].lng);
      matrix[i][j] = d;
      matrix[j][i] = d;
    }
  }
  return matrix;
}

// Nearest-Neighbor heuristic starting from depot (index 0)
function nearestNeighborTour(distMatrix) {
  const n = distMatrix.length;
  const visited = new Set([0]);
  const tour = [0];
  let current = 0;

  while (visited.size < n) {
    let nearest = -1;
    let nearestDist = Infinity;
    for (let i = 0; i < n; i++) {
      if (!visited.has(i) && distMatrix[current][i] < nearestDist) {
        nearestDist = distMatrix[current][i];
        nearest = i;
      }
    }
    if (nearest === -1) break;
    visited.add(nearest);
    tour.push(nearest);
    current = nearest;
  }
  tour.push(0); // Return to depot
  return tour;
}

// Calculate total tour distance
function tourDistance(tour, distMatrix) {
  let total = 0;
  for (let i = 0; i < tour.length - 1; i++) {
    total += distMatrix[tour[i]][tour[i + 1]];
  }
  return total;
}

// 2-Opt improvement: try swapping segments to reduce distance
function twoOpt(tour, distMatrix) {
  const n = tour.length;
  let improved = true;
  let best = [...tour];
  let bestDist = tourDistance(best, distMatrix);

  while (improved) {
    improved = false;
    for (let i = 1; i < n - 2; i++) {
      for (let j = i + 1; j < n - 1; j++) {
        const newTour = [...best.slice(0, i), ...best.slice(i, j + 1).reverse(), ...best.slice(j + 1)];
        const newDist = tourDistance(newTour, distMatrix);
        if (newDist < bestDist - 0.001) {
          best = newTour;
          bestDist = newDist;
          improved = true;
        }
      }
    }
  }
  return best;
}

// Sequential (unoptimized) route: depot → 1 → 2 → 3 → ... → depot
function sequentialTour(n) {
  // Simple sequential: 0, 1, 2, 3, ..., n-1, 0
  const tour = [];
  for (let i = 0; i < n; i++) tour.push(i);
  tour.push(0); // Return to depot
  return tour;
}

// Main optimization function
export function optimizeRoute(depot, deliveries) {
  // Build points array: depot first, then deliveries
  const points = [depot, ...deliveries];
  const distMatrix = buildDistanceMatrix(points);

  // Unoptimized: visit in order
  const unoptimizedTour = sequentialTour(points.length);
  const unoptimizedDistance = tourDistance(unoptimizedTour, distMatrix);

  // Optimized: nearest neighbor + 2-opt
  const nnTour = nearestNeighborTour(distMatrix);
  const optimizedTour = twoOpt(nnTour, distMatrix);
  const optimizedDistance = tourDistance(optimizedTour, distMatrix);

  // Build route coordinate arrays
  const unoptimizedRoute = unoptimizedTour.map(i => points[i]);
  const optimizedRoute = optimizedTour.map(i => points[i]);

  // Estimate time (assuming avg 40 km/h in city with stops)
  const avgSpeed = 40;
  const stopTime = 0.15; // hours per stop
  const unoptTime = unoptimizedDistance / avgSpeed + deliveries.length * stopTime;
  const optTime = optimizedDistance / avgSpeed + deliveries.length * stopTime;

  return {
    unoptimized: {
      tour: unoptimizedTour,
      route: unoptimizedRoute,
      distance: unoptimizedDistance,
      time: unoptTime,
    },
    optimized: {
      tour: optimizedTour,
      route: optimizedRoute,
      distance: optimizedDistance,
      time: optTime,
    },
    savings: {
      distanceSaved: unoptimizedDistance - optimizedDistance,
      distanceReductionPct: ((unoptimizedDistance - optimizedDistance) / unoptimizedDistance * 100),
      timeSaved: unoptTime - optTime,
      timeReductionPct: ((unoptTime - optTime) / unoptTime * 100),
    },
    distanceMatrix: distMatrix,
    points,
  };
}
