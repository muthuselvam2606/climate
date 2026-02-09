'use client';

import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { User as UserIcon } from 'lucide-react';

export default function UsersPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <UserIcon className="h-5 w-5" />
                    Users
                </CardTitle>
                <CardDescription>
                    Manage users in your organization.
                </CardDescription>
            </CardHeader>
        </Card>
      </div>
    </AppLayout>
  );
}
