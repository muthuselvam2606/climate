'use client';

import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Settings
                </CardTitle>
                <CardDescription>
                    Manage your account and application settings.
                </CardDescription>
            </CardHeader>
        </Card>
      </div>
    </AppLayout>
  );
}
