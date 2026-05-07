import { useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database, Upload, Download, FileText, Search, Filter,
  Trash2, Plus, Eye, BarChart3, Truck, Leaf, X, Check, Edit2,
  Send, AlertTriangle, Map
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { getDataset, toCSV, getDatasetStats } from '../data/dataset';
import { useAppContext } from '../context/AppContext';

export default function DataPage() {
  const navigate = useNavigate();
  const { dataset: ctxData, replaceDataset, resetDataset, sendToSimulation } = useAppContext();
  const [data, setData] = useState(() => ctxData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterOptimized, setFilterOptimized] = useState('all');
  const [sortField, setSortField] = useState('trip_id');
  const [sortDir, setSortDir] = useState('asc');
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [notification, setNotification] = useState(null);
  const fileInputRef = useRef(null);

  // Sync to context when data changes
  const updateData = (newData) => {
    if (typeof newData === 'function') {
      setData(prev => { const nd = newData(prev); replaceDataset(nd); return nd; });
    } else {
      setData(newData);
      replaceDataset(newData);
    }
  };

  // Stats
  const stats = useMemo(() => getDatasetStats(data), [data]);
  const unoptCount = useMemo(() => data.filter(d => !d.optimized).length, [data]);

  // Filter & sort
  const filteredData = useMemo(() => {
    let result = [...data];

    // Search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(d =>
        d.trip_id.toLowerCase().includes(term) ||
        d.truck_id.toLowerCase().includes(term) ||
        d.origin_name.toLowerCase().includes(term) ||
        d.dest_name.toLowerCase().includes(term)
      );
    }

    // Truck type filter
    if (filterType !== 'all') {
      result = result.filter(d => d.truck_type === filterType);
    }

    // Optimized filter
    if (filterOptimized !== 'all') {
      result = result.filter(d => d.optimized === (filterOptimized === 'true'));
    }

    // Sort
    result.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      const dir = sortDir === 'asc' ? 1 : -1;
      if (typeof aVal === 'number') return (aVal - bVal) * dir;
      return String(aVal).localeCompare(String(bVal)) * dir;
    });

    return result;
  }, [data, searchTerm, filterType, filterOptimized, sortField, sortDir]);

  // Show notification
  const notify = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Export CSV
  const handleExport = () => {
    const csvContent = toCSV(data);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'green_logistics_dataset.csv';
    link.click();
    URL.revokeObjectURL(url);
    notify('✅ CSV exported successfully!');
  };

  // Import CSV
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target.result;
        const lines = text.trim().split('\n');
        const headers = lines[0].split(',').map(h => h.trim());

        const required = ['trip_id', 'truck_type', 'distance_km', 'co2_emissions_kg'];
        const hasRequired = required.every(r => headers.includes(r));

        if (!hasRequired) {
          notify('❌ CSV missing required columns: ' + required.join(', '), 'error');
          return;
        }

        const newData = lines.slice(1).filter(l => l.trim()).map(line => {
          const values = line.split(',');
          const obj = {};
          headers.forEach((header, i) => {
            const val = values[i]?.trim();
            if (['distance_km', 'load_weight_tonnes', 'fuel_consumed_liters', 'delivery_time_hours',
              'co2_emissions_kg', 'num_stops', 'traffic_factor', 'origin_lat', 'origin_lng',
              'dest_lat', 'dest_lng'].includes(header)) {
              obj[header] = parseFloat(val) || 0;
            } else if (header === 'optimized') {
              obj[header] = val === 'true';
            } else {
              obj[header] = val || '';
            }
          });
          return obj;
        });

        updateData(newData);
        notify(`✅ Imported ${newData.length} records from CSV!`);
      } catch (err) {
        notify('❌ Error parsing CSV file', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Delete selected
  const handleDeleteSelected = () => {
    if (selectedRows.size === 0) return;
    updateData(prev => prev.filter((_, i) => !selectedRows.has(i)));
    notify(`🗑️ Deleted ${selectedRows.size} records`);
    setSelectedRows(new Set());
  };

  // Add new record
  const handleAddRecord = (record) => {
    updateData(prev => [...prev, record]);
    setShowAddModal(false);
    notify('✅ New record added!');
  };

  // Reset to original
  const handleReset = () => {
    const orig = getDataset();
    setData(orig);
    resetDataset();
    setSelectedRows(new Set());
    notify('🔄 Dataset reset to original');
  };

  // Send unoptimized trips to simulation
  const handleSendToSimulation = () => {
    const unopt = data.filter(d => !d.optimized);
    if (unopt.length === 0) { notify('✅ All trips are already optimized!'); return; }
    sendToSimulation(unopt);
    navigate('/simulation');
  };

  // Toggle sort
  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  // Toggle row selection
  const toggleRow = (idx) => {
    setSelectedRows(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === filteredData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(filteredData.map((_, i) => i)));
    }
  };

  const columns = [
    { key: 'trip_id', label: 'Trip ID', width: 80 },
    { key: 'truck_id', label: 'Truck', width: 80 },
    { key: 'truck_type', label: 'Type', width: 70 },
    { key: 'origin_name', label: 'Origin', width: 140 },
    { key: 'dest_name', label: 'Destination', width: 140 },
    { key: 'distance_km', label: 'Dist (km)', width: 80 },
    { key: 'load_weight_tonnes', label: 'Load (t)', width: 70 },
    { key: 'fuel_consumed_liters', label: 'Fuel (L)', width: 70 },
    { key: 'co2_emissions_kg', label: 'CO₂ (kg)', width: 80 },
    { key: 'delivery_time_hours', label: 'Time (h)', width: 70 },
    { key: 'optimized', label: 'Optimized', width: 80 },
  ];

  return (
    <div className="gradient-bg grid-bg" style={{ minHeight: '100vh', paddingTop: 80 }}>
      <div className="container-max" style={{ padding: '24px 24px 80px' }}>
        {/* Notification */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{
                position: 'fixed', top: 80, left: '50%', transform: 'translateX(-50%)',
                padding: '12px 24px', borderRadius: 12, zIndex: 100,
                background: notification.type === 'error' ? 'rgba(255,82,82,0.15)' : 'rgba(0,230,118,0.15)',
                border: `1px solid ${notification.type === 'error' ? 'rgba(255,82,82,0.3)' : 'rgba(0,230,118,0.3)'}`,
                color: notification.type === 'error' ? '#ff5252' : '#00e676',
                fontWeight: 600, fontSize: '0.9rem',
                backdropFilter: 'blur(20px)',
              }}
            >
              {notification.msg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 24 }}
        >
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>
            <span className="gradient-green">Data Explorer</span> 📋
          </h1>
          <p style={{ color: '#8b949e', fontSize: '0.95rem' }}>
            Import, export, and manage your logistics CSV dataset
          </p>
        </motion.div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'Total Records', value: stats.total, icon: Database, color: '#e6edf3' },
            { label: 'Optimized', value: stats.optimized, icon: Check, color: '#00e676' },
            { label: 'Unoptimized', value: stats.unoptimized, icon: X, color: '#ff5252' },
            { label: 'Avg CO₂/Trip', value: `${stats.avgCO2}`, icon: Leaf, color: '#69f0ae' },
            { label: 'CO₂ Reduction', value: `${stats.co2ReductionPct}%`, icon: BarChart3, color: '#00b0ff' },
          ].map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="kpi-card"
              style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}
            >
              <Icon size={20} color={color} />
              <div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color }}>{value}</div>
                <div style={{ fontSize: '0.7rem', color: '#8b949e' }}>{label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Controls Bar */}
        <GlassCard style={{ marginBottom: 20, padding: 16 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Search */}
            <div style={{ position: 'relative', flex: '1 1 220px' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#484f58' }} />
              <input
                className="input-field"
                placeholder="Search trips, trucks, locations..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={{ paddingLeft: 38 }}
              />
            </div>

            {/* Truck type filter */}
            <select
              value={filterType}
              onChange={e => setFilterType(e.target.value)}
              className="input-field"
              style={{ width: 140 }}
            >
              <option value="all">All Types</option>
              <option value="diesel">🛢️ Diesel</option>
              <option value="electric">⚡ Electric</option>
              <option value="hybrid">🔋 Hybrid</option>
            </select>

            {/* Optimized filter */}
            <select
              value={filterOptimized}
              onChange={e => setFilterOptimized(e.target.value)}
              className="input-field"
              style={{ width: 140 }}
            >
              <option value="all">All Status</option>
              <option value="true">✅ Optimized</option>
              <option value="false">❌ Unoptimized</option>
            </select>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
              <GlowButton variant="ghost" onClick={() => fileInputRef.current?.click()} style={{ padding: '8px 16px', fontSize: '0.82rem' }}>
                <Upload size={14} /> Import CSV
              </GlowButton>
              <input ref={fileInputRef} type="file" accept=".csv" onChange={handleImport} style={{ display: 'none' }} />

              <GlowButton variant="ghost" onClick={handleExport} style={{ padding: '8px 16px', fontSize: '0.82rem' }}>
                <Download size={14} /> Export CSV
              </GlowButton>

              <GlowButton variant="ghost" onClick={() => setShowAddModal(true)} style={{ padding: '8px 16px', fontSize: '0.82rem' }}>
                <Plus size={14} /> Add Record
              </GlowButton>

              {selectedRows.size > 0 && (
                <GlowButton variant="danger" onClick={handleDeleteSelected} style={{ padding: '8px 16px', fontSize: '0.82rem' }}>
                  <Trash2 size={14} /> Delete ({selectedRows.size})
                </GlowButton>
              )}

              <GlowButton variant="ghost" onClick={handleReset} style={{ padding: '8px 16px', fontSize: '0.82rem' }}>
                Reset
              </GlowButton>

              {unoptCount > 0 && (
                <GlowButton onClick={handleSendToSimulation} style={{ padding: '8px 16px', fontSize: '0.82rem' }}>
                  <Send size={14} /> Optimize ({unoptCount})
                </GlowButton>
              )}
            </div>
          </div>
        </GlassCard>

        {/* Data Table */}
        <GlassCard style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto', maxHeight: 520, overflowY: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: 40 }}>
                    <input
                      type="checkbox"
                      checked={selectedRows.size === filteredData.length && filteredData.length > 0}
                      onChange={toggleAll}
                      style={{ accentColor: '#00e676' }}
                    />
                  </th>
                  {columns.map(col => (
                    <th
                      key={col.key}
                      onClick={() => toggleSort(col.key)}
                      style={{ cursor: 'pointer', minWidth: col.width, userSelect: 'none' }}
                    >
                      {col.label}
                      {sortField === col.key && (
                        <span style={{ marginLeft: 4, fontSize: '0.7rem' }}>
                          {sortDir === 'asc' ? '▲' : '▼'}
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row, idx) => (
                  <tr key={idx} style={{ background: selectedRows.has(idx) ? 'rgba(0,230,118,0.05)' : undefined }}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedRows.has(idx)}
                        onChange={() => toggleRow(idx)}
                        style={{ accentColor: '#00e676' }}
                      />
                    </td>
                    <td style={{ fontWeight: 600, color: '#00b0ff' }}>{row.trip_id}</td>
                    <td>{row.truck_id}</td>
                    <td>
                      <span className={`badge ${row.truck_type === 'electric' ? 'badge-green' : row.truck_type === 'hybrid' ? 'badge-green' : 'badge-red'}`}>
                        {row.truck_type === 'diesel' ? '🛢️' : row.truck_type === 'electric' ? '⚡' : '🔋'} {row.truck_type}
                      </span>
                    </td>
                    <td style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.origin_name}</td>
                    <td style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.dest_name}</td>
                    <td>{row.distance_km?.toFixed(1)}</td>
                    <td>{row.load_weight_tonnes?.toFixed(1)}</td>
                    <td>{row.fuel_consumed_liters?.toFixed(1)}</td>
                    <td style={{ fontWeight: 600, color: row.co2_emissions_kg > 15 ? '#ff5252' : '#00e676' }}>
                      {row.co2_emissions_kg?.toFixed(2)}
                    </td>
                    <td>{row.delivery_time_hours?.toFixed(2)}</td>
                    <td>
                      {row.optimized ? (
                        <span className="badge badge-green"><Check size={10} /> Yes</span>
                      ) : (
                        <span className="badge badge-red"><X size={10} /> No</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{
            padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#8b949e',
          }}>
            <span>Showing {filteredData.length} of {data.length} records</span>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              {unoptCount > 0 && (
                <span style={{ color: '#ffd740', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <AlertTriangle size={13} /> {unoptCount} need optimization
                </span>
              )}
              <span>{selectedRows.size} selected</span>
            </div>
          </div>
        </GlassCard>

        {/* Analysis Panel */}
        {unoptCount > 0 && (
          <GlassCard style={{ marginTop: 20, borderLeft: '3px solid #ffd740' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <AlertTriangle size={18} color="#ffd740" />
                  {unoptCount} trajets non optimisés détectés
                </div>
                <p style={{ color: '#8b949e', fontSize: '0.82rem', margin: 0 }}>
                  Ces trajets peuvent être optimisés pour réduire les émissions CO₂ et les coûts. Envoyez-les vers la simulation pour voir les améliorations possibles.
                </p>
              </div>
              <GlowButton onClick={handleSendToSimulation} style={{ flexShrink: 0 }}>
                <Map size={16} /> Lancer la Simulation →
              </GlowButton>
            </div>
          </GlassCard>
        )}

        {/* Raw CSV Preview */}
        <GlassCard style={{ marginTop: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileText size={16} color="#00bfa5" /> Raw CSV Preview
            </div>
            <GlowButton variant="ghost" onClick={handleExport} style={{ padding: '6px 14px', fontSize: '0.78rem' }}>
              <Download size={12} /> Download .csv
            </GlowButton>
          </div>
          <div style={{
            background: 'rgba(0,0,0,0.3)', borderRadius: 10, padding: 16,
            maxHeight: 200, overflowY: 'auto', fontFamily: 'monospace',
            fontSize: '0.72rem', color: '#8b949e', lineHeight: 1.6,
            whiteSpace: 'pre', overflowX: 'auto',
          }}>
            {toCSV(data.slice(0, 10))}
            {data.length > 10 && `\n... and ${data.length - 10} more rows`}
          </div>
        </GlassCard>
      </div>

      {/* Add Record Modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddRecordModal
            onClose={() => setShowAddModal(false)}
            onAdd={handleAddRecord}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Add Record Modal ---
function AddRecordModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    trip_id: `T${String(Math.floor(Math.random() * 900 + 100)).padStart(3, '0')}`,
    date: '2024-03-01',
    truck_id: 'TRK-001',
    truck_type: 'diesel',
    origin_lat: 33.5731, origin_lng: -7.5898, origin_name: 'Port Casablanca',
    dest_lat: 33.6068, dest_lng: -7.5058, dest_name: 'Ain Sebaa Industrial',
    distance_km: 14.2,
    load_weight_tonnes: 3.0,
    fuel_consumed_liters: 5.0,
    delivery_time_hours: 0.45,
    co2_emissions_kg: 13.4,
    num_stops: 1,
    traffic_factor: 1.2,
    weather: 'clear',
    optimized: false,
  });

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const fields = [
    { key: 'trip_id', label: 'Trip ID', type: 'text' },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'truck_id', label: 'Truck ID', type: 'text' },
    { key: 'truck_type', label: 'Truck Type', type: 'select', options: ['diesel', 'electric', 'hybrid'] },
    { key: 'origin_name', label: 'Origin', type: 'text' },
    { key: 'dest_name', label: 'Destination', type: 'text' },
    { key: 'distance_km', label: 'Distance (km)', type: 'number' },
    { key: 'load_weight_tonnes', label: 'Load (tonnes)', type: 'number' },
    { key: 'fuel_consumed_liters', label: 'Fuel (L)', type: 'number' },
    { key: 'co2_emissions_kg', label: 'CO₂ (kg)', type: 'number' },
    { key: 'delivery_time_hours', label: 'Time (hours)', type: 'number' },
    { key: 'num_stops', label: 'Stops', type: 'number' },
    { key: 'traffic_factor', label: 'Traffic Factor', type: 'number' },
    { key: 'weather', label: 'Weather', type: 'select', options: ['clear', 'cloudy', 'rain'] },
    { key: 'optimized', label: 'Optimized', type: 'checkbox' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 200, backdropFilter: 'blur(8px)',
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="glass-card"
        style={{
          width: 520, maxHeight: '80vh', overflowY: 'auto',
          padding: 28, background: 'rgba(13,17,23,0.95)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
            <Plus size={18} style={{ verticalAlign: 'middle' }} /> Add New Record
          </h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#8b949e', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {fields.map(({ key, label, type, options }) => (
            <div key={key} style={{ gridColumn: type === 'text' && key.includes('name') ? 'span 2' : undefined }}>
              <label style={{ fontSize: '0.75rem', color: '#8b949e', fontWeight: 500, marginBottom: 4, display: 'block' }}>
                {label}
              </label>
              {type === 'select' ? (
                <select
                  className="input-field"
                  value={form[key]}
                  onChange={e => handleChange(key, e.target.value)}
                >
                  {options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : type === 'checkbox' ? (
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: '#e6edf3' }}>
                  <input
                    type="checkbox"
                    checked={form[key]}
                    onChange={e => handleChange(key, e.target.checked)}
                    style={{ accentColor: '#00e676' }}
                  />
                  {form[key] ? 'Yes' : 'No'}
                </label>
              ) : (
                <input
                  className="input-field"
                  type={type}
                  value={form[key]}
                  onChange={e => handleChange(key, type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
                  step={type === 'number' ? '0.1' : undefined}
                />
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 20, justifyContent: 'flex-end' }}>
          <GlowButton variant="ghost" onClick={onClose}>Cancel</GlowButton>
          <GlowButton onClick={() => onAdd(form)}>
            <Check size={16} /> Add Record
          </GlowButton>
        </div>
      </motion.div>
    </motion.div>
  );
}
