import { MainLayout } from '../components/Layout/MainLayout';
import { Schedule } from '../components/Schedule/Schedule';

export function CalendarPage() {
  return (
    <MainLayout>
      <div className="max-w-full px-3 py-4">
        <Schedule />
      </div>
    </MainLayout>
  );
}
