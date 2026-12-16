import { Outlet } from 'react-router-dom';
import { BottomNavigation } from './BottomNavigation';

export function MainLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="flex items-center justify-between w-full max-w-[600px] mx-auto">
          <div className="flex items-center gap-2">
            <svg className="w-7 h-7 svg-28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2" stroke="var(--accent-primary)" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="var(--accent-primary)" strokeWidth="3" />
            </svg>
            <span className="text-heading font-bold tracking-tight text-primary">F1 Widget</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-caption text-muted">
            <span>Temporada 2026</span>
          </div>
        </div>
      </header>

      <main className="app-main app-main--with-nav">
        {children || <Outlet />}
      </main>

      <BottomNavigation />
    </div>
  );
}