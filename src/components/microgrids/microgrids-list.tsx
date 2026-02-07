'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Microgrid } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';

interface MicrogridsListProps {
  microgrids: Microgrid[];
}

export function MicrogridsList({ microgrids }: MicrogridsListProps) {
  const getStatusColor = (status: Microgrid['status']): string => {
    switch (status) {
      case 'Online':
        return 'bg-chart-4';
      case 'Offline':
        return 'bg-destructive';
      case 'Warning':
        return 'bg-warning';
      default:
        return 'bg-muted';
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            All Microgrids
        </CardTitle>
        <CardDescription>
          A list of all microgrids in the network.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[120px]">Status</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Peak Power (kW)</TableHead>
              <TableHead className="text-right">Storage (kWh)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {microgrids.map((grid) => (
              <TableRow key={grid.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className={cn("h-2.5 w-2.5 rounded-full", getStatusColor(grid.status))} />
                    {grid.status}
                  </div>
                </TableCell>
                <TableCell className="font-medium">{grid.name}</TableCell>
                <TableCell className="text-muted-foreground">{grid.location}</TableCell>
                <TableCell className="text-right font-mono">{grid.peakPower.toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono">{grid.storageCapacity.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
