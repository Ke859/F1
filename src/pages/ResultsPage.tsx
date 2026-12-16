import { MainLayout } from '../components/Layout/MainLayout';
import { RaceResults } from '../components/Results/RaceResults';

export function ResultsPage() {
  return (
    <MainLayout>
      <div className="max-w-full px-3 py-4">
        <RaceResults />
      </div>
    </MainLayout>
  );
}
