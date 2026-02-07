import { BatteryCharging, Thermometer, Zap, Gauge } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface BatteryStatusCardProps {
  soc: number;
  temperature: number;
  voltage: number;
  current: number;
}

export function BatteryStatusCard({ soc, temperature, voltage, current }: BatteryStatusCardProps) {
  const getProgressColor = () => {
    if (soc < 20) return 'bg-destructive';
    if (soc < 50) return 'bg-warning';
    return 'bg-primary';
  };

  const getBorderColor = () => {
    if (soc < 20) return 'border-destructive';
    if (soc < 50) return 'border-warning';
    return 'border-primary';
  };

  return (
    <Card className={cn('border-t-4', getBorderColor())}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Battery Status</CardTitle>
        <BatteryCharging className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">{soc.toFixed(1)}%</div>
        <p className="text-xs text-muted-foreground">State of Charge</p>
        <Progress value={soc} className="mt-2 h-2" indicatorClassName={getProgressColor()} />
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1"><Thermometer className="h-3 w-3" /> {temperature.toFixed(1)} °C</div>
            <div className="flex items-center gap-1"><Zap className="h-3 w-3" /> {voltage.toFixed(1)} V</div>
            <div className="flex items-center gap-1 col-span-2"><Gauge className="h-3 w-3" /> {current.toFixed(1)} A</div>
        </div>
      </CardContent>
    </Card>
  );
}
