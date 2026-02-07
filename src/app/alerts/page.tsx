'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { AlertsList } from '@/components/dashboard/alerts-list';
import { generateMockAlerts } from '@/lib/data';
import type { Alert } from '@/lib/types';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    setAlerts(generateMockAlerts());
  }, []);

  return (
    <AppLayout>
      <AlertsList alerts={alerts} />
    </AppLayout>
  );
}
