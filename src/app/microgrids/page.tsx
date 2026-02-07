'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { MicrogridsList } from '@/components/microgrids/microgrids-list';
import { mockMicrogrids } from '@/lib/data';
import type { Microgrid } from '@/lib/types';

export default function MicrogridsPage() {
  const [microgrids, setMicrogrids] = useState<Microgrid[]>([]);

  useEffect(() => {
    setMicrogrids(mockMicrogrids);
  }, []);

  return (
    <AppLayout>
      <MicrogridsList microgrids={microgrids} />
    </AppLayout>
  );
}
