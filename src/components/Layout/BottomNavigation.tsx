import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';

const navigationItems = [
  { path: '/', label: 'Inicio', icon: 'flag', exact: true },
  { path: '/calendario', label: 'Calendario', icon: 'event' },
  { path: '/pilotos', label: 'Pilotos', icon: 'emoji_people' },
  { path: '/constructores', label: 'Equipos', icon: 'groups' },
  { path: '/resultados', label: 'Resultados', icon: 'leaderboard' },
];

const moreItems = [
  { path: '/en-vivo', label: 'En Vivo', icon: 'timer' },
  { path: '/noticias', label: 'Noticias', icon: 'newspaper' },
  { path: '/configuracion', label: 'Ajustes', icon: 'settings' },
];

export function BottomNavigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (path: string, exact: boolean = false) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path) && path !== '/';
  };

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

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsMoreOpen(false);
  };

  return (
    <>
      <nav className="bottom-nav" role="navigation" aria-label="Navegación principal">
        {navigationItems.map((item, index) => {
          const active = isActive(item.path, item.exact);
          return (
            <button
              key={index}
              onClick={() => handleNavigate(item.path)}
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
          const active = isActive(item.path);
          return (
            <button
              key={index}
              onClick={() => handleNavigate(item.path)}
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