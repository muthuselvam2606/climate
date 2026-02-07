import type { SensorData, Alert, User, Microgrid } from '@/lib/types';

// Helper to generate a random number within a range
const randomBetween = (min: number, max: number, decimals = 2) => {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
};

let lastData: SensorData | null = null;

export const generateSensorData = (): SensorData => {
  const base: SensorData = lastData || {
    timestamp: Date.now(),
    solarGeneration: 50, // kW
    windGeneration: 20, // kW
    batteryVoltage: 48.5, // V
    batteryCurrent: 10, // A
    batteryTemperature: 25, // C
    batterySoC: 75, // %
    loadConsumption: 60, // kW
  };

  const newData: SensorData = {
    timestamp: Date.now(),
    solarGeneration: Math.max(0, base.solarGeneration + randomBetween(-2, 2)),
    windGeneration: Math.max(0, base.windGeneration + randomBetween(-1, 1)),
    batteryVoltage: base.batteryVoltage + randomBetween(-0.1, 0.1),
    batteryCurrent: base.batteryCurrent + randomBetween(-0.5, 0.5),
    batteryTemperature: Math.min(60, Math.max(10, base.batteryTemperature + randomBetween(-0.2, 0.2))),
    batterySoC: Math.min(100, Math.max(0, base.batterySoC + randomBetween(-1, 1))),
    loadConsumption: Math.max(0, base.loadConsumption + randomBetween(-3, 3)),
  };

  lastData = newData;
  return newData;
};


export const generateMockAlerts = (): Alert[] => [
  {
    id: '1',
    timestamp: Date.now() - 3600000,
    severity: 'Critical',
    message: 'Battery SoC dropped to 19%.',
  },
  {
    id: '2',
    timestamp: Date.now() - 7200000,
    severity: 'Warning',
    message: 'Battery temperature reached 46°C.',
  },
  {
    id: '3',
    timestamp: Date.now() - 10800000,
    severity: 'Warning',
    message: 'Solar output is 75% of expected value.',
  },
];

export const mockUser: User = {
  name: 'Ravi Kumar',
  email: 'ravi.operator@microgrid.dev',
  avatarUrl: 'https://picsum.photos/seed/user/100/100',
  role: 'Operator',
};

export const mockMicrogrids: Microgrid[] = [
  {
    id: 'mg-01',
    name: 'Sunflower Farm',
    location: 'Jaipur, Rajasthan',
    status: 'Online',
    peakPower: 150,
    storageCapacity: 300,
  },
  {
    id: 'mg-02',
    name: 'Windy Valley',
    location: 'Kanyakumari, Tamil Nadu',
    status: 'Warning',
    peakPower: 250,
    storageCapacity: 500,
  },
  {
    id: 'mg-03',
    name: 'Mountain Hydro',
    location: 'Shimla, Himachal Pradesh',
    status: 'Online',
    peakPower: 500,
    storageCapacity: 1000,
  },
  {
    id: 'mg-04',
    name: 'Coastal Solar',
    location: 'Goa',
    status: 'Offline',
    peakPower: 100,
    storageCapacity: 200,
  },
    {
    id: 'mg-05',
    name: 'Riverbank Power',
    location: 'Kolkata, West Bengal',
    status: 'Online',
    peakPower: 300,
    storageCapacity: 600,
  },
];


// For the chart
export const generateEnergyHistory = (points = 30) => {
  const data = [];
  let lastSolar = 50;
  let lastWind = 20;
  for (let i = points - 1; i >= 0; i--) {
    const time = new Date();
    time.setMinutes(time.getMinutes() - i * 5);

    lastSolar = Math.max(0, lastSolar + randomBetween(-3, 3));
    lastWind = Math.max(0, lastWind + randomBetween(-2, 2));

    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      solar: lastSolar,
      wind: lastWind,
    });
  }
  return data;
};
