import { MainLayout } from '../components/Layout/MainLayout';
import { LiveTracking } from '../components/Live/LiveTracking';

export function LiveTrackingPage() {
  return (
    <MainLayout>
      <div className="max-w-full px-3 py-4">
        <LiveTracking />
      </div>
    </MainLayout>
  );
}
