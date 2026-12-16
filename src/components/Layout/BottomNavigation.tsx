import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import {
  Flag,
  Calendar,
  Trophy,
  MapPin,
  BarChart3,
  Timer,
  Newspaper,
  Settings,
  MoreHorizontal,
  ChevronDown,
} from 'lucide-react';

const navigationItems = [
  { path: '/', label: 'Inicio', icon: Flag, exact: true },
  { path: '/calendario', label: 'Calendario', icon: Calendar },
  { path: '/pilotos', label: 'Pilotos', icon: Trophy },
  { path: '/constructores', label: 'Equipos', icon: MapPin },
  { path: '/resultados', label: 'Resultados', icon: BarChart3 },
];

const moreItems = [
  { path: '/en-vivo', label: 'En Vivo', icon: Timer },
  { path: '/noticias', label: 'Noticias', icon: Newspaper },
  { path: '/configuracion', label: 'Ajustes', icon: Settings },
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
        <div className="flex items-center justify-around w-full max-w-[600px] mx-auto gap-1">
          {navigationItems.map((item, index) => {
            const Icon = item.icon;
            const active = isActive(item.path, item.exact);
            return (
              <button
                key={index}
                onClick={() => handleNavigate(item.path)}
                className={`nav-item ${active ? 'nav-item--active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="nav-item__icon svg-24" aria-hidden="true" />
                <span className="nav-item__label">{item.label}</span>
                <span className="nav-item__indicator" aria-hidden="true" />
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
            <MoreHorizontal className="nav-item__icon svg-24" aria-hidden="true" />
            <span className="nav-item__label">Más</span>
            <ChevronDown className="nav-item__icon svg-20 transition-transform duration-200" style={{ transform: isMoreOpen ? 'rotate(180deg)' : 'rotate(0)' }} aria-hidden="true" />
          </button>
        </div>
      </nav>

      <div
        ref={moreMenuRef}
        className={`more-menu ${isMoreOpen ? 'more-menu--open' : ''}`}
        role="menu"
        aria-label="Más opciones de navegación"
      >
        {moreItems.map((item, index) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <button
              key={index}
              onClick={() => handleNavigate(item.path)}
              className="more-menu__item"
              role="menuitem"
              aria-current={active ? 'page' : undefined}
            >
              <Icon className="more-menu__icon svg-20" aria-hidden="true" />
              <span>{item.label}</span>
              {active && <span className="ml-auto w-2 h-2 rounded-full bg-accent-primary" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </>
  );
}