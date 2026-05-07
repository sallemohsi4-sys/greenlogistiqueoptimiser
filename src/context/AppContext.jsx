import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { getDataset, getDatasetStats } from '../data/dataset';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [dataset, setDataset] = useState(() => getDataset());
  const [simulationResults, setSimulationResults] = useState(null);
  const [selectedTrip, setSelectedTrip] = useState(null);

  // Stats computed from current dataset
  const stats = useMemo(() => getDatasetStats(dataset), [dataset]);

  // Get unoptimized trips
  const unoptimizedTrips = useMemo(() => dataset.filter(d => !d.optimized), [dataset]);
  const optimizedTrips = useMemo(() => dataset.filter(d => d.optimized), [dataset]);

  // Add records to dataset
  const addRecords = useCallback((records) => {
    setDataset(prev => [...prev, ...records]);
  }, []);

  // Replace entire dataset (for CSV import)
  const replaceDataset = useCallback((newData) => {
    setDataset(newData);
  }, []);

  // Reset to original
  const resetDataset = useCallback(() => {
    setDataset(getDataset());
    setSimulationResults(null);
    setSelectedTrip(null);
  }, []);

  // Mark trips as optimized after simulation
  const markAsOptimized = useCallback((tripIds, optimizedData) => {
    setDataset(prev => prev.map(d => {
      if (tripIds.includes(d.trip_id)) {
        const opt = optimizedData?.[d.trip_id];
        return {
          ...d,
          optimized: true,
          distance_km: opt?.distance ?? d.distance_km,
          fuel_consumed_liters: opt?.fuel ?? d.fuel_consumed_liters,
          co2_emissions_kg: opt?.co2 ?? d.co2_emissions_kg,
          delivery_time_hours: opt?.time ?? d.delivery_time_hours,
        };
      }
      return d;
    }));
  }, []);

  // Save simulation results so dashboard can use them
  const saveSimulationResults = useCallback((results) => {
    setSimulationResults(results);
  }, []);

  // Select a trip to send to simulation
  const sendToSimulation = useCallback((trip) => {
    setSelectedTrip(trip);
  }, []);

  const clearSelectedTrip = useCallback(() => {
    setSelectedTrip(null);
  }, []);

  return (
    <AppContext.Provider value={{
      dataset, stats, unoptimizedTrips, optimizedTrips,
      addRecords, replaceDataset, resetDataset, setDataset,
      markAsOptimized,
      simulationResults, saveSimulationResults,
      selectedTrip, sendToSimulation, clearSelectedTrip,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
