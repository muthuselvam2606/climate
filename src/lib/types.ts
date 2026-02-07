export type SensorData = {
  timestamp: number;
  solarGeneration: number;
  windGeneration: number;
  batteryVoltage: number;
  batteryCurrent: number;
  batteryTemperature: number;
  batterySoC: number;
  loadConsumption: number;
};

export type Alert = {
  id: string;
  timestamp: number;
  severity: 'Warning' | 'Critical';
  message: string;
};

export type User = {
  name: string;
  email: string;
  avatarUrl: string;
  role: 'Admin' | 'Operator' | 'Viewer';
};

export type Microgrid = {
  id: string;
  name: string;
  location: string;
  status: 'Online' | 'Offline' | 'Warning';
  peakPower: number; // in kW
  storageCapacity: number; // in kWh
};
