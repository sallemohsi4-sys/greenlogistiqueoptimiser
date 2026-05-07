// ==============================
// 🚛 Truck Fleet Profiles
// ==============================

export const truckProfiles = {
  diesel: {
    id: 'diesel',
    name: 'Diesel Truck',
    icon: '🛢️',
    fuelType: 'Diesel',
    maxLoad: 10, // tonnes
    fuelConsumptionBase: 0.35, // L/km base (empty)
    fuelConsumptionPerTonne: 0.025, // additional L/km per tonne
    co2PerLiter: 2.68, // kg CO₂ per liter of diesel
    costPerKm: 1.20, // $ per km
    avgSpeed: 60, // km/h
    color: '#ff5252',
    efficiency: 0.65,
  },
  electric: {
    id: 'electric',
    name: 'Electric Truck',
    icon: '⚡',
    fuelType: 'Electricity',
    maxLoad: 8, // tonnes
    energyConsumptionBase: 0.8, // kWh/km base
    energyConsumptionPerTonne: 0.04, // additional kWh/km per tonne
    co2PerKwh: 0.4, // kg CO₂ per kWh (grid average)
    costPerKm: 0.45, // $ per km
    avgSpeed: 55, // km/h
    color: '#00e676',
    efficiency: 0.92,
  },
  hybrid: {
    id: 'hybrid',
    name: 'Hybrid Truck',
    icon: '🔋',
    fuelType: 'Diesel + Electric',
    maxLoad: 9, // tonnes
    fuelConsumptionBase: 0.22, // L/km base
    fuelConsumptionPerTonne: 0.018, // additional L/km per tonne
    co2PerLiter: 2.68,
    electricRatio: 0.4, // 40% electric usage
    costPerKm: 0.85, // $ per km
    avgSpeed: 58, // km/h
    color: '#00b0ff',
    efficiency: 0.80,
  },
};

export const truckList = [
  { id: 'TRK-001', type: 'diesel', name: 'Atlas Hauler', plate: 'A-1234-MA' },
  { id: 'TRK-002', type: 'diesel', name: 'Sahara Runner', plate: 'B-5678-MA' },
  { id: 'TRK-003', type: 'electric', name: 'Green Flash', plate: 'C-9012-MA' },
  { id: 'TRK-004', type: 'diesel', name: 'Iron Horse', plate: 'D-3456-MA' },
  { id: 'TRK-005', type: 'hybrid', name: 'Eco Voyager', plate: 'E-7890-MA' },
  { id: 'TRK-006', type: 'diesel', name: 'Mountain King', plate: 'F-1122-MA' },
  { id: 'TRK-007', type: 'electric', name: 'Silent Storm', plate: 'G-3344-MA' },
  { id: 'TRK-008', type: 'diesel', name: 'Road Titan', plate: 'H-5566-MA' },
  { id: 'TRK-009', type: 'hybrid', name: 'Dual Force', plate: 'I-7788-MA' },
  { id: 'TRK-010', type: 'diesel', name: 'Desert Eagle', plate: 'J-9900-MA' },
];
