import { MainLayout } from '../components/Layout/MainLayout';
import { Dashboard } from '../components/Dashboard/Dashboard';

export function DashboardPage() {
  return (
    <MainLayout>
      <div className="max-w-full px-3 py-4">
        <Dashboard />
      </div>
    </MainLayout>
  );
}
