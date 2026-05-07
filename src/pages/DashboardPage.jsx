import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Cloud, Fuel, DollarSign, Leaf, TrendingDown, BarChart3,
  PieChart as PieIcon, Activity, Truck, Zap, Map
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
} from 'recharts';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { getDatasetStats } from '../data/dataset';
import { getModelInfo } from '../engines/mlPredictor';
import { useAppContext } from '../context/AppContext';

const COLORS = ['#00e676', '#00b0ff', '#ff5252', '#ffd740', '#7c4dff', '#00bfa5'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div style={{
      background: '#0d1117', border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 12, padding: '10px 14px', fontSize: '0.82rem',
    }}>
      <div style={{ fontWeight: 600, marginBottom: 4, color: '#e6edf3' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, display: 'flex', gap: 8 }}>
          <span>{p.name}:</span>
          <span style={{ fontWeight: 600 }}>{typeof p.value === 'number' ? p.value.toFixed(2) : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const { dataset, simulationResults } = useAppContext();
  const stats = useMemo(() => getDatasetStats(dataset), [dataset]);
  const models = useMemo(() => getModelInfo(), []);

  // Prepare chart data
  const emissionCompare = useMemo(() => {
    const opt = dataset.filter(d => d.optimized);
    const unopt = dataset.filter(d => !d.optimized);
    return [
      { name: 'Before Optimization', co2: parseFloat(stats.avgCO2Unopt), fill: '#ff5252' },
      { name: 'After Optimization', co2: parseFloat(stats.avgCO2Opt), fill: '#00e676' },
    ];
  }, [dataset, stats]);

  const truckTypeData = useMemo(() =>
    Object.entries(stats.byTruckType).map(([type, data]) => ({
      name: type.charAt(0).toUpperCase() + type.slice(1),
      co2: parseFloat((data.co2 / data.count).toFixed(1)),
      fuel: parseFloat((data.fuel / data.count).toFixed(1)),
      trips: data.count,
    })),
  [stats]);

  const pieCO2 = useMemo(() =>
    Object.entries(stats.byTruckType).map(([type, data]) => ({
      name: type.charAt(0).toUpperCase() + type.slice(1),
      value: parseFloat(data.co2.toFixed(1)),
    })),
  [stats]);

  const cumulativeSavings = useMemo(() => {
    let cumCO2 = 0;
    let cumFuel = 0;
    const opt = dataset.filter(d => d.optimized).sort((a, b) => a.trip_id.localeCompare(b.trip_id));
    return opt.map((d, i) => {
      cumCO2 += parseFloat(stats.avgCO2Unopt) - d.co2_emissions_kg;
      cumFuel += (parseFloat(stats.avgCO2Unopt) / 2.68) - d.fuel_consumed_liters;
      return {
        trip: `Trip ${i + 1}`,
        co2Saved: parseFloat(Math.max(0, cumCO2).toFixed(1)),
        fuelSaved: parseFloat(Math.max(0, cumFuel).toFixed(1)),
      };
    });
  }, [dataset, stats]);

  const radarData = useMemo(() => [
    { metric: 'Emissions', score: Math.min(100, parseFloat(stats.co2ReductionPct) * 2) },
    { metric: 'Fuel Efficiency', score: 75 },
    { metric: 'Route Optimization', score: 82 },
    { metric: 'Load Utilization', score: 68 },
    { metric: 'Fleet Mix', score: 55 },
    { metric: 'Cost Efficiency', score: 71 },
  ], [stats]);

  return (
    <div className="gradient-bg grid-bg" style={{ minHeight: '100vh', paddingTop: 80 }}>
      <div className="container-max" style={{ padding: '24px 24px 80px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 32 }}
        >
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>
            <span className="gradient-green">Analytics Dashboard</span> 📊
          </h1>
          <p style={{ color: '#8b949e', fontSize: '0.95rem' }}>
            Fleet performance metrics based on {stats.total} trips from the dataset
          </p>
        </motion.div>

        {/* KPI Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 32 }}>
          {[
            { icon: Cloud, color: '#00e676', label: 'Total CO₂ Emissions', value: stats.totalCO2, unit: 'kg', sub: `Avg: ${stats.avgCO2} kg/trip` },
            { icon: TrendingDown, color: '#69f0ae', label: 'CO₂ Reduction', value: stats.co2ReductionPct, unit: '%', sub: 'After optimization' },
            { icon: Fuel, color: '#00b0ff', label: 'Total Fuel Used', value: stats.totalFuel, unit: 'L', sub: `${stats.total} trips total` },
            { icon: DollarSign, color: '#ffd740', label: 'Est. Cost Savings', value: (parseFloat(stats.totalFuel) * 0.3).toFixed(0), unit: '$', sub: 'From fuel reduction' },
          ].map(({ icon: Icon, color, label, value, unit, sub }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="kpi-card"
              style={{ display: 'flex', gap: 16, alignItems: 'center' }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: `${color}12`, display: 'flex',
                alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icon size={24} color={color} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: '#8b949e', fontWeight: 500, marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color }}>
                  <AnimatedCounter end={parseFloat(value)} decimals={value.includes('.') ? 1 : 0} suffix={` ${unit}`} />
                </div>
                <div style={{ fontSize: '0.7rem', color: '#484f58' }}>{sub}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          {/* Before vs After */}
          <GlassCard>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <BarChart3 size={16} color="#00e676" /> Before vs After — Avg CO₂ per Trip
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={emissionCompare}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: '#8b949e', fontSize: 12 }} />
                <YAxis tick={{ fill: '#8b949e', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="co2" name="CO₂ (kg)" radius={[8, 8, 0, 0]}>
                  {emissionCompare.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Pie chart */}
          <GlassCard>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <PieIcon size={16} color="#00b0ff" /> CO₂ by Truck Type
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={pieCO2} cx="50%" cy="50%" outerRadius={90} innerRadius={45} dataKey="value" paddingAngle={3}>
                  {pieCO2.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(value) => <span style={{ color: '#8b949e', fontSize: '0.8rem' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>

        {/* Charts Row 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          {/* Cumulative savings */}
          <GlassCard>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Activity size={16} color="#69f0ae" /> Cumulative Savings Over Trips
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={cumulativeSavings}>
                <defs>
                  <linearGradient id="gradCO2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00e676" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#00e676" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="trip" tick={{ fill: '#8b949e', fontSize: 11 }} />
                <YAxis tick={{ fill: '#8b949e', fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="co2Saved" name="CO₂ Saved (kg)" stroke="#00e676" fill="url(#gradCO2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Truck type comparison */}
          <GlassCard>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Truck size={16} color="#00b0ff" /> Avg Metrics by Truck Type
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={truckTypeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: '#8b949e', fontSize: 12 }} />
                <YAxis tick={{ fill: '#8b949e', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="co2" name="Avg CO₂ (kg)" fill="#00e676" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fuel" name="Avg Fuel (L)" fill="#00b0ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>

        {/* Charts Row 3 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          {/* Radar */}
          <GlassCard>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Leaf size={16} color="#69f0ae" /> Sustainability Radar
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: '#8b949e', fontSize: 11 }} />
                <PolarRadiusAxis tick={{ fill: '#484f58', fontSize: 10 }} />
                <Radar name="Score" dataKey="score" stroke="#00e676" fill="#00e676" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* ML Model Performance */}
          <GlassCard>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Zap size={16} color="#ffd740" /> ML Model Performance
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {models.map((model) => (
                <div key={model.id} style={{
                  padding: '14px 16px', borderRadius: 12,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{model.name}</span>
                    <span className="badge badge-green">{model.type}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 16 }}>
                    <div>
                      <div style={{ fontSize: '0.68rem', color: '#484f58' }}>R² Score</div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: '#00e676' }}>{model.r2}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.68rem', color: '#484f58' }}>MAE</div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: '#00b0ff' }}>{model.mae}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.68rem', color: '#484f58' }}>RMSE</div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: '#ffd740' }}>{model.rmse}</div>
                    </div>
                  </div>
                  {/* Accuracy bar */}
                  <div style={{ marginTop: 8, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.05)' }}>
                    <div style={{
                      height: '100%', borderRadius: 2, width: `${model.r2 * 100}%`,
                      background: 'linear-gradient(90deg, #00e676, #00bfa5)',
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Last Simulation Results */}
        {simulationResults && (
          <GlassCard style={{ marginTop: 20, borderLeft: '3px solid #00e676' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Map size={16} color="#00e676" /> Dernière Simulation — {new Date(simulationResults.timestamp).toLocaleString()}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
              {[
                { label: 'Green Score', value: simulationResults.greenScore?.totalScore || 0, color: '#00e676', unit: '/100' },
                { label: 'CO₂ Saved', value: simulationResults.emissions?.savings?.co2Saved || 0, color: '#69f0ae', unit: ' kg' },
                { label: 'Distance Saved', value: simulationResults.route?.savings?.distanceSaved?.toFixed(1) || 0, color: '#00b0ff', unit: ' km' },
                { label: 'Fuel Saved', value: simulationResults.emissions?.savings?.fuelSaved || 0, color: '#ffd740', unit: ' L' },
              ].map(({ label, value, color, unit }, i) => (
                <div key={i} style={{ textAlign: 'center', padding: 12 }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color }}>{value}{unit}</div>
                  <div style={{ fontSize: '0.75rem', color: '#8b949e' }}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, textAlign: 'center' }}>
              <GlowButton variant="outline" onClick={() => navigate('/simulation')} style={{ fontSize: '0.82rem' }}>
                <Map size={14} /> Voir la Simulation
              </GlowButton>
            </div>
          </GlassCard>
        )}

        {/* Dataset Stats */}
        <GlassCard style={{ marginTop: 20 }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BarChart3 size={16} color="#00bfa5" /> Dataset Summary — {stats.total} Records
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
            {[
              { label: 'Total Trips', value: stats.total, color: '#e6edf3' },
              { label: 'Optimized Trips', value: stats.optimized, color: '#00e676' },
              { label: 'Unoptimized Trips', value: stats.unoptimized, color: '#ff5252' },
              { label: 'Total Distance', value: `${stats.totalDist} km`, color: '#00b0ff' },
              { label: 'Total CO₂', value: `${stats.totalCO2} kg`, color: '#ffd740' },
              { label: 'Total Fuel', value: `${stats.totalFuel} L`, color: '#7c4dff' },
            ].map(({ label, value, color }, i) => (
              <div key={i} style={{ textAlign: 'center', padding: 12 }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color }}>{value}</div>
                <div style={{ fontSize: '0.75rem', color: '#8b949e' }}>{label}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
