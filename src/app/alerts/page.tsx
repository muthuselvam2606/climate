'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { AlertsList } from '@/components/dashboard/alerts-list';
import { generateMockAlerts } from '@/lib/data';
import type { Alert } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bell } from 'lucide-react';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    setAlerts(generateMockAlerts());
  }, []);

  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Alerts
                </CardTitle>
                <CardDescription>
                    A log of all critical and warning events from the microgrid network.
                </CardDescription>
            </CardHeader>
        </Card>
        <AlertsList alerts={alerts} />
      </div>
    </AppLayout>
  );
}
