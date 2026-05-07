// ==============================
// 🚛 Sample CSV Dataset for Green Logistics
// This data is used for ML predictions, demo scenarios, and CSV export
// ==============================

export const deliveryDatasetCSV = `trip_id,date,truck_id,truck_type,origin_lat,origin_lng,origin_name,dest_lat,dest_lng,dest_name,distance_km,load_weight_tonnes,fuel_consumed_liters,delivery_time_hours,co2_emissions_kg,num_stops,traffic_factor,weather,optimized
T001,2024-01-15,TRK-001,diesel,33.5731,-7.5898,Port Casablanca,33.6068,-7.5058,Ain Sebaa Industrial,14.2,3.5,5.8,0.45,15.54,1,1.2,clear,false
T002,2024-01-15,TRK-002,diesel,33.5731,-7.5898,Port Casablanca,33.6295,-7.5002,Sidi Bernoussi,18.5,2.0,7.2,0.55,19.30,1,1.3,clear,false
T003,2024-01-15,TRK-003,electric,33.5731,-7.5898,Port Casablanca,33.5764,-7.6194,Derb Sultan,5.8,1.5,0.0,0.20,1.16,1,1.1,clear,false
T004,2024-01-15,TRK-004,diesel,33.5731,-7.5898,Port Casablanca,33.5894,-7.6384,Maarif,8.3,4.0,3.8,0.30,10.18,1,1.4,rain,false
T005,2024-01-15,TRK-005,hybrid,33.5731,-7.5898,Port Casablanca,33.5524,-7.6671,Hay Hassani,12.1,2.5,3.2,0.40,6.91,1,1.2,clear,false
T006,2024-01-16,TRK-001,diesel,33.5731,-7.5898,Port Casablanca,33.6068,-7.5058,Ain Sebaa Industrial,12.8,3.5,4.9,0.38,13.13,1,1.0,clear,true
T007,2024-01-16,TRK-002,diesel,33.6068,-7.5058,Ain Sebaa Industrial,33.6295,-7.5002,Sidi Bernoussi,5.2,2.0,2.1,0.15,5.63,1,1.0,clear,true
T008,2024-01-16,TRK-003,electric,33.6295,-7.5002,Sidi Bernoussi,33.5764,-7.6194,Derb Sultan,15.4,1.5,0.0,0.50,3.08,1,1.1,clear,true
T009,2024-01-16,TRK-004,diesel,33.5764,-7.6194,Derb Sultan,33.5894,-7.6384,Maarif,3.1,4.0,1.5,0.12,4.02,1,1.0,clear,true
T010,2024-01-16,TRK-005,hybrid,33.5894,-7.6384,Maarif,33.5524,-7.6671,Hay Hassani,4.8,2.5,1.3,0.15,2.80,1,1.0,clear,true
T011,2024-01-17,TRK-006,diesel,33.5731,-7.5898,Port Casablanca,33.5432,-7.5723,Ain Diab,6.5,5.0,3.2,0.25,8.58,2,1.3,cloudy,false
T012,2024-01-17,TRK-007,electric,33.5731,-7.5898,Port Casablanca,33.6100,-7.6322,Bourgogne,7.2,1.0,0.0,0.28,1.44,1,1.1,clear,false
T013,2024-01-17,TRK-008,diesel,33.5731,-7.5898,Port Casablanca,33.5950,-7.5200,Sidi Moumen,16.8,6.0,8.4,0.65,22.51,3,1.5,rain,false
T014,2024-01-17,TRK-009,hybrid,33.5731,-7.5898,Port Casablanca,33.5600,-7.6500,Oulfa,10.5,3.0,3.0,0.38,6.45,2,1.2,clear,false
T015,2024-01-17,TRK-010,diesel,33.5731,-7.5898,Port Casablanca,33.6400,-7.4800,Tit Mellil,22.3,4.5,10.2,0.85,27.34,2,1.4,clear,false
T016,2024-01-18,TRK-006,diesel,33.5731,-7.5898,Port Casablanca,33.5432,-7.5723,Ain Diab,5.8,5.0,2.6,0.20,6.97,2,1.0,clear,true
T017,2024-01-18,TRK-007,electric,33.5432,-7.5723,Ain Diab,33.6100,-7.6322,Bourgogne,9.1,1.0,0.0,0.32,1.82,1,1.0,clear,true
T018,2024-01-18,TRK-008,diesel,33.6100,-7.6322,Bourgogne,33.5950,-7.5200,Sidi Moumen,14.2,6.0,6.5,0.50,17.42,3,1.1,clear,true
T019,2024-01-18,TRK-009,hybrid,33.5950,-7.5200,Sidi Moumen,33.5600,-7.6500,Oulfa,16.5,3.0,4.2,0.52,9.03,2,1.1,clear,true
T020,2024-01-18,TRK-010,diesel,33.5600,-7.6500,Oulfa,33.6400,-7.4800,Tit Mellil,20.8,4.5,8.8,0.72,23.58,2,1.2,clear,true
T021,2024-01-19,TRK-001,diesel,33.5731,-7.5898,Port Casablanca,33.5894,-7.6384,Maarif,8.3,7.0,4.8,0.35,12.86,1,1.3,rain,false
T022,2024-01-19,TRK-002,electric,33.5731,-7.5898,Port Casablanca,33.6068,-7.5058,Ain Sebaa Industrial,14.2,2.0,0.0,0.48,2.84,1,1.2,rain,false
T023,2024-01-19,TRK-003,diesel,33.5731,-7.5898,Port Casablanca,33.5524,-7.6671,Hay Hassani,12.1,3.0,5.5,0.42,14.74,2,1.4,rain,false
T024,2024-01-19,TRK-004,hybrid,33.5731,-7.5898,Port Casablanca,33.6295,-7.5002,Sidi Bernoussi,18.5,4.5,5.8,0.62,12.47,1,1.3,rain,false
T025,2024-01-19,TRK-005,diesel,33.5731,-7.5898,Port Casablanca,33.5764,-7.6194,Derb Sultan,5.8,1.5,2.4,0.18,6.43,1,1.1,clear,false
T026,2024-01-20,TRK-001,diesel,33.5731,-7.5898,Port Casablanca,33.5894,-7.6384,Maarif,7.2,7.0,3.6,0.28,9.65,1,1.0,clear,true
T027,2024-01-20,TRK-002,electric,33.5894,-7.6384,Maarif,33.6068,-7.5058,Ain Sebaa Industrial,16.8,2.0,0.0,0.52,3.36,1,1.0,clear,true
T028,2024-01-20,TRK-003,diesel,33.6068,-7.5058,Ain Sebaa Industrial,33.5524,-7.6671,Hay Hassani,20.3,3.0,8.2,0.68,21.98,2,1.1,clear,true
T029,2024-01-20,TRK-004,hybrid,33.5524,-7.6671,Hay Hassani,33.6295,-7.5002,Sidi Bernoussi,22.1,4.5,6.4,0.75,13.76,1,1.1,clear,true
T030,2024-01-20,TRK-005,diesel,33.6295,-7.5002,Sidi Bernoussi,33.5764,-7.6194,Derb Sultan,15.4,1.5,5.8,0.48,15.54,1,1.0,clear,true
T031,2024-02-01,TRK-011,diesel,33.5731,-7.5898,Port Casablanca,33.5350,-7.6450,Lissasfa,11.2,8.0,6.2,0.48,16.62,3,1.3,clear,false
T032,2024-02-01,TRK-012,electric,33.5731,-7.5898,Port Casablanca,33.5680,-7.6120,Centre Ville,3.2,0.8,0.0,0.12,0.64,1,1.1,clear,false
T033,2024-02-01,TRK-013,diesel,33.5731,-7.5898,Port Casablanca,33.6050,-7.4900,Moulay Rachid,15.6,5.5,7.8,0.58,20.90,2,1.4,cloudy,false
T034,2024-02-01,TRK-014,hybrid,33.5731,-7.5898,Port Casablanca,33.5480,-7.7020,Bouskoura,15.8,3.5,4.5,0.52,9.68,2,1.2,clear,false
T035,2024-02-01,TRK-015,diesel,33.5731,-7.5898,Port Casablanca,33.6580,-7.3830,Mediouna,25.4,6.0,12.8,1.05,34.30,3,1.5,rain,false
T036,2024-02-02,TRK-011,diesel,33.5731,-7.5898,Port Casablanca,33.5350,-7.6450,Lissasfa,9.8,8.0,4.8,0.38,12.86,3,1.0,clear,true
T037,2024-02-02,TRK-012,electric,33.5350,-7.6450,Lissasfa,33.5680,-7.6120,Centre Ville,5.4,0.8,0.0,0.18,1.08,1,1.0,clear,true
T038,2024-02-02,TRK-013,diesel,33.5680,-7.6120,Centre Ville,33.6050,-7.4900,Moulay Rachid,14.2,5.5,6.2,0.48,16.62,2,1.1,clear,true
T039,2024-02-02,TRK-014,hybrid,33.6050,-7.4900,Moulay Rachid,33.5480,-7.7020,Bouskoura,24.8,3.5,6.8,0.78,14.62,2,1.1,clear,true
T040,2024-02-02,TRK-015,diesel,33.5480,-7.7020,Bouskoura,33.6580,-7.3830,Mediouna,38.2,6.0,16.2,1.45,43.42,3,1.2,clear,true
T041,2024-02-10,TRK-001,diesel,33.5731,-7.5898,Port Casablanca,33.5950,-7.5200,Sidi Moumen,16.8,4.0,7.5,0.62,20.10,2,1.4,clear,false
T042,2024-02-10,TRK-003,electric,33.5731,-7.5898,Port Casablanca,33.6100,-7.6322,Bourgogne,7.2,2.0,0.0,0.28,1.44,1,1.1,cloudy,false
T043,2024-02-10,TRK-005,hybrid,33.5731,-7.5898,Port Casablanca,33.5432,-7.5723,Ain Diab,6.5,3.5,2.0,0.22,4.30,1,1.2,clear,false
T044,2024-02-10,TRK-007,diesel,33.5731,-7.5898,Port Casablanca,33.6400,-7.4800,Tit Mellil,22.3,5.0,11.0,0.90,29.48,3,1.5,rain,false
T045,2024-02-10,TRK-009,diesel,33.5731,-7.5898,Port Casablanca,33.5600,-7.6500,Oulfa,10.5,2.5,4.5,0.38,12.06,1,1.2,clear,false
T046,2024-02-11,TRK-001,diesel,33.5731,-7.5898,Port Casablanca,33.5600,-7.6500,Oulfa,9.2,4.0,3.6,0.30,9.65,2,1.0,clear,true
T047,2024-02-11,TRK-003,electric,33.5600,-7.6500,Oulfa,33.6100,-7.6322,Bourgogne,5.8,2.0,0.0,0.20,1.16,1,1.0,clear,true
T048,2024-02-11,TRK-005,hybrid,33.6100,-7.6322,Bourgogne,33.5432,-7.5723,Ain Diab,5.1,3.5,1.5,0.18,3.23,1,1.0,clear,true
T049,2024-02-11,TRK-007,diesel,33.5432,-7.5723,Ain Diab,33.5950,-7.5200,Sidi Moumen,10.8,5.0,4.8,0.40,12.86,2,1.1,clear,true
T050,2024-02-11,TRK-009,diesel,33.5950,-7.5200,Sidi Moumen,33.6400,-7.4800,Tit Mellil,8.5,2.5,3.4,0.28,9.11,1,1.0,clear,true`;

// Parse CSV string into array of objects
export function parseCSV(csvString) {
  const lines = csvString.trim().split('\n');
  const headers = lines[0].split(',');
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const obj = {};
    headers.forEach((header, i) => {
      const val = values[i];
      // Auto-convert numeric fields
      if (['distance_km','load_weight_tonnes','fuel_consumed_liters','delivery_time_hours',
           'co2_emissions_kg','num_stops','traffic_factor','origin_lat','origin_lng',
           'dest_lat','dest_lng'].includes(header)) {
        obj[header] = parseFloat(val);
      } else if (header === 'optimized') {
        obj[header] = val === 'true';
      } else {
        obj[header] = val;
      }
    });
    return obj;
  });
}

// Get parsed dataset
export function getDataset() {
  return parseCSV(deliveryDatasetCSV);
}

// Convert dataset array back to CSV string
export function toCSV(data) {
  if (!data.length) return '';
  const headers = Object.keys(data[0]);
  const rows = data.map(row => headers.map(h => row[h]).join(','));
  return [headers.join(','), ...rows].join('\n');
}

// Summary statistics
export function getDatasetStats(data) {
  const total = data.length;
  const optimized = data.filter(d => d.optimized).length;
  const unoptimized = total - optimized;
  const totalCO2 = data.reduce((s, d) => s + d.co2_emissions_kg, 0);
  const totalFuel = data.reduce((s, d) => s + d.fuel_consumed_liters, 0);
  const totalDist = data.reduce((s, d) => s + d.distance_km, 0);
  const avgCO2 = totalCO2 / total;

  const optData = data.filter(d => d.optimized);
  const unoptData = data.filter(d => !d.optimized);
  const avgCO2Opt = optData.length ? optData.reduce((s,d) => s + d.co2_emissions_kg, 0) / optData.length : 0;
  const avgCO2Unopt = unoptData.length ? unoptData.reduce((s,d) => s + d.co2_emissions_kg, 0) / unoptData.length : 0;

  const byTruckType = {};
  data.forEach(d => {
    if (!byTruckType[d.truck_type]) byTruckType[d.truck_type] = { count: 0, co2: 0, fuel: 0, dist: 0 };
    byTruckType[d.truck_type].count++;
    byTruckType[d.truck_type].co2 += d.co2_emissions_kg;
    byTruckType[d.truck_type].fuel += d.fuel_consumed_liters;
    byTruckType[d.truck_type].dist += d.distance_km;
  });

  return {
    total, optimized, unoptimized,
    totalCO2: totalCO2.toFixed(2),
    totalFuel: totalFuel.toFixed(2),
    totalDist: totalDist.toFixed(2),
    avgCO2: avgCO2.toFixed(2),
    avgCO2Opt: avgCO2Opt.toFixed(2),
    avgCO2Unopt: avgCO2Unopt.toFixed(2),
    co2ReductionPct: avgCO2Unopt > 0 ? (((avgCO2Unopt - avgCO2Opt) / avgCO2Unopt) * 100).toFixed(1) : '0',
    byTruckType,
  };
}
