import { MainLayout } from '../components/Layout/MainLayout';
import { DriversTable } from '../components/Standings/DriversTable';

export function DriversPage() {
  return (
    <MainLayout>
      <div className="max-w-full px-3 py-4">
        <DriversTable />
      </div>
    </MainLayout>
  );
}
