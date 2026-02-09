'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { MicrogridsList } from '@/components/microgrids/microgrids-list';
import { mockMicrogrids } from '@/lib/data';
import type { Microgrid } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LayoutGrid } from 'lucide-react';

export default function MicrogridsPage() {
  const [microgrids, setMicrogrids] = useState<Microgrid[]>([]);

  useEffect(() => {
    setMicrogrids(mockMicrogrids);
  }, []);

  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <LayoutGrid className="h-5 w-5" />
                    Microgrids
                </CardTitle>
                <CardDescription>
                    An overview of all microgrids in your network.
                </CardDescription>
            </CardHeader>
        </Card>
        <MicrogridsList microgrids={microgrids} />
      </div>
    </AppLayout>
  );
}
