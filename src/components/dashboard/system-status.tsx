'use client';

import { useState, useEffect, useTransition, useCallback } from 'react';
import { AlertTriangle, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getSystemStatusPrediction } from '@/lib/actions';
import { cn } from '@/lib/utils';
import type { SensorData } from '@/lib/types';
import type { PredictSystemStatusOutput } from '@/ai/flows/predict-system-status';

interface SystemStatusProps {
  sensorData: SensorData;
}

const statusConfig = {
  Normal: {
    icon: CheckCircle,
    color: 'bg-primary/10 dark:bg-primary/20',
    textColor: 'text-primary',
    borderColor: 'border-primary/30',
    title: 'System Normal'
  },
  Warning: {
    icon: AlertTriangle,
    color: 'bg-warning/10 dark:bg-warning/20',
    textColor: 'text-warning',
    borderColor: 'border-warning/30',
    title: 'System Warning'
  },
  Critical: {
    icon: XCircle,
    color: 'bg-destructive/10 dark:bg-destructive/20',
    textColor: 'text-destructive',
    borderColor: 'border-destructive/30',
    title: 'System Critical'
  },
};

export function SystemStatus({ sensorData }: SystemStatusProps) {
  const [prediction, setPrediction] = useState<PredictSystemStatusOutput | null>(null);
  const [isPending, startTransition] = useTransition();

  const fetchPrediction = useCallback(() => {
    startTransition(async () => {
      const result = await getSystemStatusPrediction(sensorData);
      setPrediction(result);
    });
  }, [sensorData, startTransition]);

  useEffect(() => {
    fetchPrediction();
  }, [fetchPrediction]);

  const status = prediction?.status || 'Warning';
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card className={cn('shadow-md transition-colors', config.color, config.borderColor)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className={cn('text-2xl font-bold font-headline', config.textColor)}>
          {config.title}
        </CardTitle>
        <Button
          variant="ghost"
          size="icon"
          onClick={fetchPrediction}
          disabled={isPending}
          className={cn('h-8 w-8', config.textColor, `hover:${config.textColor}`)}
        >
          <RefreshCw className={cn('h-5 w-5', isPending && 'animate-spin')} />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
            <Icon className={cn('h-10 w-10', config.textColor)} />
            <p className={cn('text-base', config.textColor)}>
                {isPending && !prediction ? 'Fetching system status analysis...' : prediction?.reason}
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
