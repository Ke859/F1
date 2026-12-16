import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard/Dashboard';
import { Schedule } from './components/Schedule/Schedule';
import { DriversTable } from './components/Standings/DriversTable';
import { ConstructorsTable } from './components/Standings/ConstructorsTable';
import { RaceResults } from './components/Results/RaceResults';
import { LiveTracking } from './components/Live/LiveTracking';
import { ConfiguracionPage } from './pages/ConfiguracionPage';
import { BottomNavigation } from './components/Layout/BottomNavigation';
import { ErrorBoundary } from './components/ErrorBoundary';

type PageType = 'dashboard' | 'schedule' | 'drivers' | 'constructors' | 'results' | 'live' | 'news' | 'settings';

// Mapeo de rutas a tipos de página
const routeToPage: Record<string, PageType> = {
  '/': 'dashboard',
  '/calendario': 'schedule',
  '/pilotos': 'drivers',
  '/constructores': 'constructors',
  '/resultados': 'results',
  '/en-vivo': 'live',
  '/noticias': 'news',
  '/configuracion': 'settings',
};

// Todas las rutas válidas
const ALL_PAGES: PageType[] = ['dashboard', 'schedule', 'drivers', 'constructors', 'results', 'live', 'news', 'settings'];

// Helper seguro para leer de localStorage
function safeGetLocalStorage(key: string): string | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const value = localStorage.getItem(key);
    return value;
  } catch {
    return null;
  }
}

// Helper seguro para escribir en localStorage
function safeSetLocalStorage(key: string, value: string): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, value);
  } catch {
    // Silently ignore localStorage errors (private mode, quota exceeded, etc.)
  }
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [isReady, setIsReady] = useState(false);

  // Leer la página inicial desde localStorage o hash URL
  useEffect(() => {
    // Verificar si estamos en un entorno del navegador
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      setIsReady(true);
      return;
    }

    try {
      // Primero verificar hash URL
      const hash = window.location.hash.replace(/^#\/?/, '') || '';
      const hashPage = hash ? routeToPage[`/${hash}`] : null;

      // Si el hash coincide con una ruta válida, usarlo
      if (hashPage) {
        setCurrentPage(hashPage);
      } else {
        // Leer desde localStorage como respaldo (con manejo seguro)
        const storedPage = safeGetLocalStorage('f1-current-page');
        if (storedPage && ALL_PAGES.includes(storedPage as PageType)) {
          setCurrentPage(storedPage as PageType);
        } else {
          setCurrentPage('dashboard');
        }
      }
      setIsReady(true);
    } catch (error) {
      // En caso de cualquier error, usar valor por defecto
      console.error('Error initializing page state:', error);
      setCurrentPage('dashboard');
      setIsReady(true);
    }
  }, []);

  // Navegar a una página (llamado por BottomNavigation)
  const navigate = (path: string) => {
    if (typeof window === 'undefined') return;

    try {
      const page = routeToPage[path] || 'dashboard';

      // Actualizar hash URL
      const hashPath = path === '/' ? '' : path.substring(1);
      window.history.pushState(null, '', `#/${hashPath}`);

      // Guardar en localStorage para persistencia
      safeSetLocalStorage('f1-current-page', page);

      setCurrentPage(page);
    } catch (error) {
      console.error('Error navigating:', error);
      // Aún así cambiar el estado local
      setCurrentPage(routeToPage[path] || 'dashboard');
    }
  };

  // Fallback: mostrar pantalla de carga mientras se inicializa
  if (!isReady) {
    return (
      <div className="app-shell">
        <header className="app-header">
          <div className="flex items-center justify-between w-full max-w-[600px] mx-auto">
            <div className="flex items-center gap-2">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2" stroke="var(--accent-primary)" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="var(--accent-primary)" strokeWidth="3" />
              </svg>
              <span className="text-heading font-bold text-primary">F1 Widget</span>
            </div>
          </div>
        </header>
        <main className="app-main app-main--with-nav flex items-center justify-center">
          <div className="text-center text-secondary">Cargando...</div>
        </main>
        <BottomNavigation activePage={currentPage} onNavigate={navigate} />
      </div>
    );
  }

  // Renderizar componentes según la página actual (siempre devuelve algo válido)
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard navigate={navigate} />;
      case 'schedule':
        return <Schedule />;
      case 'drivers':
        return <DriversTable />;
      case 'constructors':
        return <ConstructorsTable />;
      case 'results':
        return <RaceResults />;
      case 'live':
        return <LiveTracking />;
      case 'news':
        return (
          <div className="space-y-4">
            <h2 className="text-heading font-bold text-primary flex items-center gap-2 animate-fade-in">
              <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                newspaper
              </span>
              Noticias F1
            </h2>
            <NewsPageContent />
          </div>
        );
      case 'settings':
        return <ConfiguracionPage />;
      default:
        // Fallback ultra-seguro: siempre renderiza Dashboard
        return <Dashboard navigate={navigate} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="app-shell">
        <header className="app-header">
          <div className="flex items-center justify-between w-full max-w-[600px] mx-auto">
            <div className="flex items-center gap-2">
              <svg className="w-7 h-7 svg-28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2" stroke="var(--accent-primary)" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="var(--accent-primary)" strokeWidth="3" />
              </svg>
              <span className="text-heading font-bold text-primary">F1 Widget</span>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-caption text-muted">
              <span>Temporada 2026</span>
            </div>
          </div>
        </header>

        <main className="app-main app-main--with-nav">
          {renderCurrentPage()}
        </main>

        <BottomNavigation activePage={currentPage} onNavigate={navigate} />
      </div>
    </ErrorBoundary>
  );
}

// Componente de contenido de noticias (sección en construcción)
function NewsPageContent() {
  return (
    <>
      <div className="card animate-fade-in">
        <div className="card__body text-center py-8">
          <div className="w-12 h-12 bg-tertiary rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined svg-24 text-muted" aria-hidden="true">
              newspaper
            </span>
          </div>
          <h3 className="text-subheading font-bold text-primary mb-1">Sección en Construcción</h3>
          <p className="text-body-sm text-muted">
            Próximamente noticias de Fórmula 1 con fuentes oficiales.
          </p>
        </div>
      </div>
    </>
  );
}