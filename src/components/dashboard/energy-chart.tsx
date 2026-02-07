'use client';

import { BarChart2 } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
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
    color: 'hsl(var(--chart-4))',
  },
} satisfies ChartConfig;

export function EnergyChart({ data }: EnergyChartProps) {
  return (
    <Card className="border-t-4 border-primary">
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
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              content={(props) => <ChartTooltipContent {...props} indicator="dot" />}
            />
            <defs>
              <linearGradient id="fillSolar" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-solar)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-solar)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillWind" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-wind)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-wind)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="solar"
              stroke="var(--color-solar)"
              strokeWidth={2}
              fill="url(#fillSolar)"
            />
            <Area
              type="monotone"
              dataKey="wind"
              stroke="var(--color-wind)"
              strokeWidth={2}
              fill="url(#fillWind)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
