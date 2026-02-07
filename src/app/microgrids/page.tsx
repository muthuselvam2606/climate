import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

export default function MicrogridsPage() {
  return (
    <AppLayout>
      <Card>
        <CardHeader>
          <CardTitle>Microgrids</CardTitle>
          <CardDescription>
            Manage and monitor your microgrids.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center h-64">
            <p className="text-muted-foreground">Microgrid management interface will be displayed here.</p>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
