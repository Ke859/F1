import { Dashboard } from '../components/Dashboard/Dashboard';

interface DashboardPageProps {
  navigate: (path: string) => void;
}

export function DashboardPage({ navigate }: DashboardPageProps) {
  return <Dashboard navigate={navigate} />;
}