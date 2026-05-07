// ==============================
// 🗺️ Sample Delivery Points (Casablanca, Morocco)
// ==============================

export const depotLocation = {
  id: 'depot',
  name: 'Port de Casablanca (Dépôt)',
  lat: 33.5731,
  lng: -7.5898,
  type: 'depot',
};

export const sampleDeliveryPoints = [
  {
    id: 'D1',
    name: 'Zone Industrielle Ain Sebaa',
    lat: 33.6068,
    lng: -7.5058,
    demand: 3.5,
    timeWindow: { start: '08:00', end: '10:00' },
  },
  {
    id: 'D2',
    name: 'Entrepôt Sidi Bernoussi',
    lat: 33.6295,
    lng: -7.5002,
    demand: 2.0,
    timeWindow: { start: '09:00', end: '11:00' },
  },
  {
    id: 'D3',
    name: 'Marché Derb Sultan',
    lat: 33.5764,
    lng: -7.6194,
    demand: 1.5,
    timeWindow: { start: '10:00', end: '12:00' },
  },
  {
    id: 'D4',
    name: 'Quartier Maarif Business',
    lat: 33.5894,
    lng: -7.6384,
    demand: 4.0,
    timeWindow: { start: '08:30', end: '11:30' },
  },
  {
    id: 'D5',
    name: 'Hub Logistique Hay Hassani',
    lat: 33.5524,
    lng: -7.6671,
    demand: 2.5,
    timeWindow: { start: '11:00', end: '14:00' },
  },
];

// Extended points for larger demos
export const extendedDeliveryPoints = [
  ...sampleDeliveryPoints,
  {
    id: 'D6',
    name: 'Ain Diab Corniche',
    lat: 33.5432,
    lng: -7.5723,
    demand: 1.8,
    timeWindow: { start: '09:00', end: '12:00' },
  },
  {
    id: 'D7',
    name: 'Centre Bourgogne',
    lat: 33.6100,
    lng: -7.6322,
    demand: 2.2,
    timeWindow: { start: '08:00', end: '10:30' },
  },
  {
    id: 'D8',
    name: 'Sidi Moumen',
    lat: 33.5950,
    lng: -7.5200,
    demand: 3.0,
    timeWindow: { start: '10:00', end: '13:00' },
  },
];

export const demoScenario = {
  name: 'Casablanca Express Delivery',
  description: 'Optimize 5 delivery stops across Casablanca starting from the port',
  truckType: 'diesel',
  loadWeight: 13.5, // total tonnes
  depot: depotLocation,
  deliveries: sampleDeliveryPoints,
};
