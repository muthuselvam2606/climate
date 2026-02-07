'use client';

import { BarChart2 } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartTooltipContent } from '@/components/ui/chart';

interface EnergyChartProps {
  data: any[];
}

export function EnergyChart({ data }: EnergyChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart2 className="h-5 w-5" />
          Energy Generation
        </CardTitle>
        <CardDescription>Live solar and wind power generation trends.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart
                data={data}
                margin={{
                top: 5,
                right: 10,
                left: -20,
                bottom: 0,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                <YAxis unit="kW" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                <Tooltip
                    cursor={{ strokeDasharray: '3 3' }}
                    content={<ChartTooltipContent indicator="dot" />}
                />
                <defs>
                  <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorWind" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.7}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <Area
                    type="monotone"
                    dataKey="solar"
                    stroke="hsl(var(--chart-2))"
                    fill="url(#colorSolar)"
                    strokeWidth={2}
                    name="Solar"
                />
                <Area
                    type="monotone"
                    dataKey="wind"
                    stroke="hsl(var(--accent))"
                    fill="url(#colorWind)"
                    strokeWidth={2}
                    name="Wind"
                />
            </AreaChart>
            </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
