'use client';

import { useState, useEffect } from 'react';
import { Sun, Wind, Zap, BarChart } from 'lucide-react';
import { AppLayout } from '@/components/layout/app-layout';
import { EnergyChart } from '@/components/dashboard/energy-chart';
import { MetricCard } from '@/components/dashboard/metric-card';
import { BatteryStatusCard } from '@/components/dashboard/battery-status-card';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { generateSensorData, generateEnergyHistory } from '@/lib/data';
import type { SensorData } from '@/lib/types';
import { SystemStatus } from '@/components/dashboard/system-status';
import { Skeleton } from '@/components/ui/skeleton';

export default function AnalyticsPage() {
    const [sensorData, setSensorData] = useState<SensorData | null>(null);
    const [energyHistory, setEnergyHistory] = useState<any[]>([]);

    useEffect(() => {
        const data = generateSensorData();
        setSensorData(data);
        setEnergyHistory(generateEnergyHistory());
    }, []);

    if (!sensorData) {
        return (
            <AppLayout>
                <div className="flex flex-col gap-6">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-28 w-full" />
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <Skeleton className="h-32 w-full" />
                        <Skeleton className="h-32 w-full" />
                        <Skeleton className="h-32 w-full" />
                        <Skeleton className="h-32 w-full" />
                    </div>
                    <Skeleton className="h-96 w-full" />
                </div>
            </AppLayout>
        )
    }

  return (
    <AppLayout>
        <div className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart className="h-5 w-5" />
                    Performance Analytics
                </CardTitle>
                <CardDescription>
                    Detailed analysis of your microgrid's performance over time.
                </CardDescription>
                </CardHeader>
            </Card>

            <SystemStatus sensorData={sensorData} />
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                title="Avg. Solar Generation"
                value={sensorData.solarGeneration.toFixed(1)}
                unit="kW"
                icon={Sun}
                accentClassName="border-accent"
                />
                <MetricCard
                title="Avg. Wind Generation"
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
                title="Avg. Load Consumption"
                value={sensorData.loadConsumption.toFixed(1)}
                unit="kW"
                icon={Zap}
                accentClassName="border-warning"
                />
            </div>
            
            <EnergyChart data={energyHistory} />

        </div>
    </AppLayout>
  );
}
