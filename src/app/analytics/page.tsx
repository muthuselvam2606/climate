import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

export default function AnalyticsPage() {
  return (
    <AppLayout>
      <Card>
        <CardHeader>
          <CardTitle>Analytics</CardTitle>
          <CardDescription>
            Detailed analysis of your microgrid's performance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center h-64">
            <p className="text-muted-foreground">Analytics content will be displayed here.</p>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
