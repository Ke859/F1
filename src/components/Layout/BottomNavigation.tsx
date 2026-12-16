import { useState, useRef, useEffect } from 'react';

type PageType = 'dashboard' | 'schedule' | 'drivers' | 'constructors' | 'results' | 'live' | 'news' | 'settings';

const navigationItems = [
  { page: 'dashboard' as PageType, label: 'Inicio', icon: 'flag' },
  { page: 'schedule' as PageType, label: 'Calendario', icon: 'event' },
  { page: 'drivers' as PageType, label: 'Pilotos', icon: 'emoji_people' },
  { page: 'constructors' as PageType, label: 'Equipos', icon: 'groups' },
  { page: 'results' as PageType, label: 'Resultados', icon: 'leaderboard' },
];

const moreItems = [
  { page: 'live' as PageType, label: 'En Vivo', icon: 'timer' },
  { page: 'news' as PageType, label: 'Noticias', icon: 'newspaper' },
  { page: 'settings' as PageType, label: 'Ajustes', icon: 'settings' },
];

const pageToPath: Record<PageType, string> = {
  dashboard: '/',
  schedule: '/calendario',
  drivers: '/pilotos',
  constructors: '/constructores',
  results: '/resultados',
  live: '/en-vivo',
  news: '/noticias',
  settings: '/configuracion',
};

interface BottomNavigationProps {
  activePage: PageType;
  onNavigate: (path: string) => void;
}

export function BottomNavigation({ activePage, onNavigate }: BottomNavigationProps) {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        moreMenuRef.current &&
        !moreMenuRef.current.contains(event.target as Node) &&
        moreButtonRef.current &&
        !moreButtonRef.current.contains(event.target as Node)
      ) {
        setIsMoreOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (page: PageType) => {
    return activePage === page;
  };

  const handleNavigate = (path: string) => {
    onNavigate(path);
    setIsMoreOpen(false);
  };

  return (
    <>
      <nav className="bottom-nav" role="navigation" aria-label="Navegación principal">
        {navigationItems.map((item, index) => {
          const active = isActive(item.page);
          return (
            <button
              key={index}
              onClick={() => handleNavigate(pageToPath[item.page])}
              className={`nav-item ${active ? 'nav-item--active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <span className="material-symbols-outlined nav-item__icon svg-24" aria-hidden="true">
                {item.icon}
              </span>
              <span className="nav-item__label">{item.label}</span>
            </button>
          );
        })}

        <button
          ref={moreButtonRef}
          onClick={() => setIsMoreOpen(!isMoreOpen)}
          className={`nav-item ${isMoreOpen ? 'nav-item--active' : ''}`}
          aria-expanded={isMoreOpen}
          aria-haspopup="true"
          aria-label="Más opciones"
        >
          <span className="material-symbols-outlined nav-item__icon svg-24" aria-hidden="true">
            more_horiz
          </span>
          <span className="nav-item__label">Más</span>
        </button>
      </nav>

      <div
        ref={moreMenuRef}
        className={`more-menu ${isMoreOpen ? 'more-menu--open' : ''}`}
        role="menu"
        aria-label="Más opciones de navegación"
      >
        {moreItems.map((item, index) => {
          const active = isActive(item.page);
          return (
            <button
              key={index}
              onClick={() => handleNavigate(pageToPath[item.page])}
              className="more-menu__item"
              role="menuitem"
              aria-current={active ? 'page' : undefined}
            >
              <span className="material-symbols-outlined more-menu__icon svg-20" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
              {active && <span className="ml-auto w-2 h-2 rounded-full bg-accent-primary" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </>
  );
}