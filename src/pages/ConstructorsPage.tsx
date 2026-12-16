import { MainLayout } from '../components/Layout/MainLayout';
import { ConstructorsTable } from '../components/Standings/ConstructorsTable';

export function ConstructorsPage() {
  return (
    <MainLayout>
      <div className="max-w-full px-3 py-4">
        <ConstructorsTable />
      </div>
    </MainLayout>
  );
}
