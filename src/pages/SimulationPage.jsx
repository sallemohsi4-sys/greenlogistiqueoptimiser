import { useState, useCallback, useEffect, useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Play, RotateCcw, Truck, Fuel, Cloud, Clock, ArrowDown,
  Zap, Leaf, AlertTriangle, ChevronRight, Navigation
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import { optimizeRoute } from '../engines/routeOptimizer';
import { compareEmissions } from '../engines/emissionEngine';
import { calculateGreenScore, generateRecommendations, getScoreLabel } from '../engines/ecoScorer';
import { predictTrip } from '../engines/mlPredictor';
import { depotLocation, sampleDeliveryPoints } from '../data/sampleDeliveries';
import { truckProfiles } from '../data/truckProfiles';

// Custom marker icons
const depotIcon = L.divIcon({
  html: '<div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#00e676,#00c853);display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:0 0 15px rgba(0,230,118,0.5);border:2px solid #fff">🏭</div>',
  className: '', iconSize: [32, 32], iconAnchor: [16, 16],
});

const deliveryIcon = (num) => L.divIcon({
  html: `<div style="width:28px;height:28px;border-radius:50%;background:#00b0ff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff;box-shadow:0 0 10px rgba(0,176,255,0.4);border:2px solid #fff">${num}</div>`,
  className: '', iconSize: [28, 28], iconAnchor: [14, 14],
});

const truckIcon = L.divIcon({
  html: '<div style="font-size:28px;filter:drop-shadow(0 0 8px rgba(0,230,118,0.6))">🚛</div>',
  className: '', iconSize: [28, 28], iconAnchor: [14, 14],
});

// Component to fit bounds
function FitBounds({ points }) {
  const map = useMap();
  useEffect(() => {
    if (points.length > 1) {
      const bounds = L.latLngBounds(points.map(p => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [points, map]);
  return null;
}

// Click handler to add points
function MapClickHandler({ onAdd, enabled }) {
  useMapEvents({
    click(e) {
      if (enabled) {
        onAdd({ lat: e.latlng.lat, lng: e.latlng.lng });
      }
    },
  });
  return null;
}

export default function SimulationPage() {
  const { selectedTrip, clearSelectedTrip, saveSimulationResults, markAsOptimized } = useAppContext();
  const [truckType, setTruckType] = useState('diesel');
  const [loadWeight, setLoadWeight] = useState(3);
  const [deliveries, setDeliveries] = useState([]);
  const [results, setResults] = useState(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [animatingTruck, setAnimatingTruck] = useState(null);
  const [clickMode, setClickMode] = useState(false);
  const [fromData, setFromData] = useState(false);
  const animRef = useRef(null);

  // Load trips from Data page context
  useEffect(() => {
    if (selectedTrip && selectedTrip.length > 0) {
      const trips = selectedTrip;
      const points = trips.filter(t => t.dest_lat && t.dest_lng).map((t, i) => ({
        id: t.trip_id || `D${i+1}`,
        name: t.dest_name || `Point ${i+1}`,
        lat: t.dest_lat, lng: t.dest_lng,
        demand: t.load_weight_tonnes || 2,
      }));
      // Deduplicate by coordinates
      const unique = points.filter((p, i, arr) =>
        arr.findIndex(x => Math.abs(x.lat - p.lat) < 0.001 && Math.abs(x.lng - p.lng) < 0.001) === i
      );
      if (unique.length > 0) {
        setDeliveries(unique.slice(0, 10));
        const totalLoad = trips.reduce((s, t) => s + (t.load_weight_tonnes || 0), 0);
        setLoadWeight(Math.min(totalLoad, 15));
        const types = trips.map(t => t.truck_type).filter(Boolean);
        if (types.length) setTruckType(types[0]);
        setFromData(true);
        setResults(null);
      }
      clearSelectedTrip();
    }
  }, [selectedTrip, clearSelectedTrip]);

  const handleAddPoint = useCallback((latlng) => {
    const id = `D${deliveries.length + 1}`;
    setDeliveries(prev => [...prev, {
      id, name: `Point ${prev.length + 1}`,
      lat: latlng.lat, lng: latlng.lng,
      demand: loadWeight / 5,
    }]);
  }, [deliveries.length, loadWeight]);

  const loadDemo = () => {
    setDeliveries(sampleDeliveryPoints);
    setTruckType('diesel');
    setLoadWeight(13.5);
    setResults(null);
    setAnimatingTruck(null);
  };

  const clearAll = () => {
    setDeliveries([]);
    setResults(null);
    setAnimatingTruck(null);
    if (animRef.current) clearInterval(animRef.current);
  };

  const runOptimization = () => {
    if (deliveries.length < 2) return;
    setIsOptimizing(true);
    setResults(null);

    // Simulate processing delay for visual effect
    setTimeout(() => {
      const routeResult = optimizeRoute(depotLocation, deliveries);
      const emissionResult = compareEmissions(
        routeResult.unoptimized.distance,
        routeResult.optimized.distance,
        truckType, loadWeight, 1.2
      );

      const profile = truckProfiles[truckType];
      const loadUtil = (loadWeight / profile.maxLoad) * 100;

      const greenResult = calculateGreenScore({
        co2ReductionPct: emissionResult.savings.co2ReductionPct,
        fuelReductionPct: emissionResult.savings.fuelReductionPct,
        routeEfficiencyPct: routeResult.savings.distanceReductionPct,
        truckType,
        loadUtilizationPct: loadUtil,
      });

      const recommendations = generateRecommendations({
        truckType,
        co2ReductionPct: emissionResult.savings.co2ReductionPct,
        loadUtilizationPct: loadUtil,
        numStops: deliveries.length,
        hasEmptyReturn: true,
        distanceKm: routeResult.optimized.distance,
      });

      const mlPrediction = predictTrip(
        routeResult.optimized.distance,
        deliveries.length,
        loadWeight,
        truckType,
        1.0
      );

      const fullResults = {
        route: routeResult,
        emissions: emissionResult,
        greenScore: greenResult,
        recommendations,
        mlPrediction,
        truckType,
        loadWeight,
        numStops: deliveries.length,
        timestamp: new Date().toISOString(),
      };
      setResults(fullResults);
      saveSimulationResults(fullResults);
      setIsOptimizing(false);

      // If from data page, mark trips as optimized
      if (fromData) {
        const tripIds = deliveries.map(d => d.id);
        const optData = {};
        tripIds.forEach(id => {
          optData[id] = {
            distance: routeResult.optimized.distance / deliveries.length,
            fuel: emissionResult.optimized.fuel / deliveries.length,
            co2: emissionResult.optimized.co2 / deliveries.length,
            time: routeResult.optimized.time / deliveries.length,
          };
        });
        markAsOptimized(tripIds, optData);
        setFromData(false);
      }

      // Animate truck along optimized route
      const optRoute = routeResult.optimized.route;
      let step = 0;
      setAnimatingTruck(optRoute[0]);
      if (animRef.current) clearInterval(animRef.current);
      animRef.current = setInterval(() => {
        step++;
        if (step >= optRoute.length) {
          clearInterval(animRef.current);
          return;
        }
        setAnimatingTruck(optRoute[step]);
      }, 800);
    }, 1500);
  };

  const allPoints = [depotLocation, ...deliveries];

  return (
    <div className="gradient-bg" style={{ minHeight: '100vh', paddingTop: 80 }}>
      <div className="container-max" style={{ padding: '24px 24px 80px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 24 }}
        >
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>
            <span className="gradient-green">Route Simulation</span> 🚛
          </h1>
          <p style={{ color: '#8b949e', fontSize: '0.95rem' }}>
            {fromData ? '📋 Données chargées depuis Data Explorer — Cliquez Optimize Route pour optimiser !' : 'Add delivery points on the map or load the demo scenario, then optimize the route.'}
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 360px', gap: 20, alignItems: 'start' }}>
          {/* LEFT PANEL - Controls */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            {/* Truck Type */}
            <GlassCard style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#8b949e', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Truck size={14} /> TRUCK TYPE
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {Object.values(truckProfiles).map(p => (
                  <button
                    key={p.id}
                    onClick={() => setTruckType(p.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '10px 14px', borderRadius: 10,
                      background: truckType === p.id ? 'rgba(0,230,118,0.1)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${truckType === p.id ? 'rgba(0,230,118,0.3)' : 'rgba(255,255,255,0.06)'}`,
                      color: truckType === p.id ? '#00e676' : '#8b949e',
                      cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500,
                      transition: 'all 0.3s',
                    }}
                  >
                    <span style={{ fontSize: '1.2rem' }}>{p.icon}</span>
                    <span>{p.name}</span>
                    <span style={{ marginLeft: 'auto', fontSize: '0.7rem', opacity: 0.6 }}>{p.fuelType}</span>
                  </button>
                ))}
              </div>
            </GlassCard>

            {/* Load Weight */}
            <GlassCard style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#8b949e', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                <ArrowDown size={14} /> LOAD WEIGHT
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <input
                  type="range"
                  min="0.5" max={truckProfiles[truckType].maxLoad} step="0.5"
                  value={loadWeight}
                  onChange={e => setLoadWeight(parseFloat(e.target.value))}
                  style={{ flex: 1, accentColor: '#00e676' }}
                />
                <span style={{ fontWeight: 700, color: '#00e676', minWidth: 50 }}>{loadWeight}t</span>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#484f58', marginTop: 4 }}>
                Max: {truckProfiles[truckType].maxLoad}t — Utilization: {((loadWeight / truckProfiles[truckType].maxLoad) * 100).toFixed(0)}%
              </div>
            </GlassCard>

            {/* Delivery Points */}
            <GlassCard style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#8b949e', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={14} /> DELIVERY POINTS ({deliveries.length})
              </div>
              <div style={{ maxHeight: 200, overflowY: 'auto', marginBottom: 12 }}>
                {deliveries.length === 0 ? (
                  <div style={{ color: '#484f58', fontSize: '0.82rem', textAlign: 'center', padding: 20 }}>
                    Click the map or load demo
                  </div>
                ) : deliveries.map((d, i) => (
                  <div key={d.id} style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '6px 8px', borderRadius: 8, marginBottom: 4,
                    background: 'rgba(255,255,255,0.02)', fontSize: '0.82rem',
                  }}>
                    <span style={{
                      width: 22, height: 22, borderRadius: '50%', background: '#00b0ff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.7rem', fontWeight: 700, color: '#fff', flexShrink: 0,
                    }}>{i + 1}</span>
                    <span style={{ color: '#e6edf3', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name}</span>
                    <span style={{ color: '#484f58', fontSize: '0.7rem' }}>{d.demand?.toFixed(1)}t</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <GlowButton
                  variant={clickMode ? 'primary' : 'ghost'}
                  onClick={() => setClickMode(!clickMode)}
                  style={{ flex: 1, padding: '8px 12px', fontSize: '0.8rem' }}
                >
                  <MapPin size={14} /> {clickMode ? 'Click Map...' : 'Add Points'}
                </GlowButton>
              </div>
            </GlassCard>

            {/* Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <GlowButton onClick={loadDemo} variant="outline" style={{ width: '100%', justifyContent: 'center' }}>
                <Play size={16} /> 🎬 Load Demo (5 points)
              </GlowButton>
              <GlowButton
                onClick={runOptimization}
                disabled={deliveries.length < 2 || isOptimizing}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {isOptimizing ? (
                  <><span className="shimmer" style={{ width: 18, height: 18, borderRadius: 4 }} /> Optimizing...</>
                ) : (
                  <><Navigation size={16} /> Optimize Route</>
                )}
              </GlowButton>
              <GlowButton onClick={clearAll} variant="ghost" style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>
                <RotateCcw size={14} /> Clear All
              </GlowButton>
            </div>
          </motion.div>

          {/* CENTER - Map */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="glass-card" style={{ padding: 4, overflow: 'hidden', height: 600 }}>
              <MapContainer
                center={[depotLocation.lat, depotLocation.lng]}
                zoom={12}
                style={{ height: '100%', width: '100%', borderRadius: 14 }}
                zoomControl={true}
              >
                <TileLayer
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  attribution='&copy; OpenStreetMap &copy; CARTO'
                />
                <MapClickHandler onAdd={handleAddPoint} enabled={clickMode} />
                <FitBounds points={allPoints} />

                {/* Depot */}
                <Marker position={[depotLocation.lat, depotLocation.lng]} icon={depotIcon}>
                  <Popup><strong>🏭 Depot:</strong> {depotLocation.name}</Popup>
                </Marker>

                {/* Delivery points */}
                {deliveries.map((d, i) => (
                  <Marker key={d.id} position={[d.lat, d.lng]} icon={deliveryIcon(i + 1)}>
                    <Popup><strong>📦 {d.name}</strong><br/>Demand: {d.demand?.toFixed(1)}t</Popup>
                  </Marker>
                ))}

                {/* Unoptimized route (red dashed) */}
                {results && (
                  <Polyline
                    positions={results.route.unoptimized.route.map(p => [p.lat, p.lng])}
                    pathOptions={{ color: '#ff5252', weight: 3, dashArray: '10 8', opacity: 0.6 }}
                  />
                )}

                {/* Optimized route (green glowing) */}
                {results && (
                  <>
                    <Polyline
                      positions={results.route.optimized.route.map(p => [p.lat, p.lng])}
                      pathOptions={{ color: '#00e676', weight: 5, opacity: 0.8 }}
                    />
                    <Polyline
                      positions={results.route.optimized.route.map(p => [p.lat, p.lng])}
                      pathOptions={{ color: '#00e676', weight: 12, opacity: 0.15 }}
                    />
                  </>
                )}

                {/* Animated truck */}
                {animatingTruck && (
                  <Marker position={[animatingTruck.lat, animatingTruck.lng]} icon={truckIcon} />
                )}
              </MapContainer>
            </div>

            {/* Route legend */}
            {results && (
              <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginTop: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem' }}>
                  <div style={{ width: 24, height: 3, background: '#ff5252', borderRadius: 2 }} />
                  <span style={{ color: '#8b949e' }}>Original Route ({results.route.unoptimized.distance.toFixed(1)} km)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem' }}>
                  <div style={{ width: 24, height: 4, background: '#00e676', borderRadius: 2, boxShadow: '0 0 8px rgba(0,230,118,0.5)' }} />
                  <span style={{ color: '#e6edf3' }}>Optimized Route ({results.route.optimized.distance.toFixed(1)} km)</span>
                </div>
              </div>
            )}
          </motion.div>

          {/* RIGHT PANEL - Results */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <AnimatePresence mode="wait">
              {isOptimizing ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <GlassCard style={{ textAlign: 'center', padding: 48 }}>
                    <div style={{ fontSize: '3rem', marginBottom: 16 }}>🚛</div>
                    <div className="shimmer" style={{ height: 4, borderRadius: 2, marginBottom: 16 }} />
                    <p style={{ color: '#00e676', fontWeight: 600 }}>Optimizing routes...</p>
                    <p style={{ color: '#484f58', fontSize: '0.8rem' }}>Running AI algorithms</p>
                  </GlassCard>
                </motion.div>
              ) : results ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  {/* Green Score */}
                  <GlassCard style={{
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, rgba(0,230,118,0.06), rgba(0,191,165,0.04))',
                  }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#8b949e', marginBottom: 8 }}>GREEN SCORE</div>
                    <div style={{
                      width: 90, height: 90, borderRadius: '50%', margin: '0 auto 12px',
                      background: `conic-gradient(${getScoreLabel(results.greenScore.totalScore).color} ${results.greenScore.totalScore * 3.6}deg, rgba(255,255,255,0.05) 0deg)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <div style={{
                        width: 72, height: 72, borderRadius: '50%',
                        background: '#0d1117', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        flexDirection: 'column',
                      }}>
                        <span style={{ fontSize: '1.5rem', fontWeight: 900, color: getScoreLabel(results.greenScore.totalScore).color }}>
                          {results.greenScore.totalScore}
                        </span>
                      </div>
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: getScoreLabel(results.greenScore.totalScore).color }}>
                      {getScoreLabel(results.greenScore.totalScore).emoji} {getScoreLabel(results.greenScore.totalScore).label}
                    </div>
                  </GlassCard>

                  {/* Savings KPIs */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    {[
                      { label: 'CO₂ Saved', value: `${results.emissions.savings.co2Saved} kg`, pct: `${results.emissions.savings.co2ReductionPct}%`, icon: Cloud, color: '#00e676' },
                      { label: 'Fuel Saved', value: `${results.emissions.savings.fuelSaved} L`, pct: `${results.emissions.savings.fuelReductionPct}%`, icon: Fuel, color: '#00b0ff' },
                      { label: 'Distance', value: `${results.route.savings.distanceSaved.toFixed(1)} km`, pct: `${results.route.savings.distanceReductionPct.toFixed(1)}%`, icon: Navigation, color: '#69f0ae' },
                      { label: 'Time Saved', value: `${(results.route.savings.timeSaved * 60).toFixed(0)} min`, pct: `${results.route.savings.timeReductionPct.toFixed(1)}%`, icon: Clock, color: '#00bfa5' },
                    ].map(({ label, value, pct, icon: Icon, color }, i) => (
                      <div key={i} className="kpi-card" style={{ padding: 14, textAlign: 'center' }}>
                        <Icon size={18} color={color} style={{ marginBottom: 4 }} />
                        <div style={{ fontSize: '1.1rem', fontWeight: 800, color }}>{value}</div>
                        <div style={{ fontSize: '0.7rem', color: '#8b949e' }}>{label}</div>
                        <div className="badge badge-green" style={{ marginTop: 6, fontSize: '0.65rem' }}>↓ {pct}</div>
                      </div>
                    ))}
                  </div>

                  {/* ML Predictions */}
                  <GlassCard>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#8b949e', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Zap size={12} /> AI PREDICTIONS
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                        <span style={{ color: '#8b949e' }}>Est. Delivery Time</span>
                        <span style={{ fontWeight: 600, color: '#00e676' }}>{(results.mlPrediction.time * 60).toFixed(0)} min</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                        <span style={{ color: '#8b949e' }}>Predicted Fuel</span>
                        <span style={{ fontWeight: 600, color: '#00b0ff' }}>{results.mlPrediction.fuel.toFixed(1)} L</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                        <span style={{ color: '#8b949e' }}>Predicted CO₂</span>
                        <span style={{ fontWeight: 600, color: '#69f0ae' }}>{results.mlPrediction.co2.toFixed(1)} kg</span>
                      </div>
                    </div>
                  </GlassCard>

                  {/* Recommendations */}
                  <GlassCard>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#8b949e', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Leaf size={12} /> ECO RECOMMENDATIONS
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {results.recommendations.slice(0, 4).map(rec => (
                        <div key={rec.id} style={{
                          display: 'flex', gap: 10, padding: '8px 10px', borderRadius: 10,
                          background: 'rgba(255,255,255,0.02)', alignItems: 'flex-start',
                        }}>
                          <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{rec.icon}</span>
                          <div>
                            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#e6edf3', marginBottom: 2 }}>{rec.title}</div>
                            <div style={{ fontSize: '0.72rem', color: '#8b949e', lineHeight: 1.4 }}>
                              {rec.description.substring(0, 100)}...
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <GlassCard style={{ textAlign: 'center', padding: 48 }}>
                    <div style={{ fontSize: '3rem', marginBottom: 16 }}>📍</div>
                    <h3 style={{ fontWeight: 700, marginBottom: 8 }}>No Results Yet</h3>
                    <p style={{ color: '#8b949e', fontSize: '0.85rem', lineHeight: 1.6 }}>
                      Add at least 2 delivery points and click <strong style={{ color: '#00e676' }}>Optimize Route</strong> to see results.
                    </p>
                    <div style={{ marginTop: 16 }}>
                      <GlowButton variant="outline" onClick={loadDemo} style={{ fontSize: '0.85rem' }}>
                        <Play size={14} /> Quick Demo
                      </GlowButton>
                    </div>
                  </GlassCard>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
