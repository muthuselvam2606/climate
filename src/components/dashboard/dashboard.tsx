'use client';

import { useState, useEffect } from 'react';
import { Sun, Wind, Zap } from 'lucide-react';
import { generateSensorData, generateEnergyHistory, generateMockAlerts } from '@/lib/data';
import type { SensorData, Alert } from '@/lib/types';
import { SystemStatus } from '@/components/dashboard/system-status';
import { MetricCard } from '@/components/dashboard/metric-card';
import { BatteryStatusCard } from '@/components/dashboard/battery-status-card';
import { EnergyChart } from '@/components/dashboard/energy-chart';
import { AlertsList } from '@/components/dashboard/alerts-list';
import { Skeleton } from '@/components/ui/skeleton';

export function Dashboard() {
  const [sensorData, setSensorData] = useState<SensorData | null>(null);
  const [energyHistory, setEnergyHistory] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  
  useEffect(() => {
    setSensorData(generateSensorData());
    setEnergyHistory(generateEnergyHistory());
    setAlerts(generateMockAlerts());

    const interval = setInterval(() => {
      setSensorData(generateSensorData());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!sensorData) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="flex flex-col gap-6">
      <SystemStatus sensorData={sensorData} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Solar Generation"
          value={sensorData.solarGeneration.toFixed(1)}
          unit="kW"
          icon={Sun}
          accentClassName="border-accent"
        />
        <MetricCard
          title="Wind Generation"
          value={sensorData.windGeneration.toFixed(1)}
          unit="kW"
          icon={Wind}
          accentClassName="border-chart-4"
        />
        <BatteryStatusCard
          soc={sensorData.batterySoC}
          temperature={sensorData.batteryTemperature}
          voltage={sensorData.batteryVoltage}
          current={sensorData.batteryCurrent}
        />
        <MetricCard
          title="Load Consumption"
          value={sensorData.loadConsumption.toFixed(1)}
          unit="kW"
          icon={Zap}
          accentClassName="border-warning"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <EnergyChart data={energyHistory} />
        </div>
        <div className="xl:col-span-2">
          <AlertsList alerts={alerts} />
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
    return (
        <div className="flex flex-col gap-6">
            <Skeleton className="h-28 w-full rounded-lg" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-32 w-full rounded-lg" />
                <Skeleton className="h-32 w-full rounded-lg" />
                <Skeleton className="h-32 w-full rounded-lg" />
                <Skeleton className="h-32 w-full rounded-lg" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                <Skeleton className="h-80 w-full rounded-lg xl:col-span-3" />
                <Skeleton className="h-80 w-full rounded-lg xl:col-span-2" />
            </div>
        </div>
    )
}
