'use client';

import { BarChart2 } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';

interface EnergyChartProps {
  data: any[];
}

const chartConfig = {
  solar: {
    label: 'Solar',
    color: 'hsl(var(--chart-2))',
  },
  wind: {
    label: 'Wind',
    color: 'hsl(var(--accent))',
  },
} satisfies ChartConfig;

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
        <ChartContainer config={chartConfig} className="h-80 w-full">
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
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <YAxis
              unit="kW"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <ChartTooltip
              cursor={{ strokeDasharray: '3 3' }}
              content={(props) => <ChartTooltipContent {...props} indicator="dot" />}
            />
            <Area
              type="monotone"
              dataKey="solar"
              stroke="var(--color-solar)"
              fillOpacity={0.4}
              fill="var(--color-solar)"
              strokeWidth={2}
              name="Solar"
            />
            <Area
              type="monotone"
              dataKey="wind"
              stroke="var(--color-wind)"
              fillOpacity={0.4}
              fill="var(--color-wind)"
              strokeWidth={2}
              name="Wind"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
