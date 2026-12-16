import { MainLayout } from '../components/Layout/MainLayout';
import { useState } from 'react';

export function ConfiguracionPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState('es-CO');
  const [timezone, setTimezone] = useState('America/Bogota');

  return (
    <MainLayout>
      <div className="space-y-4 px-3 py-4">
        <h2 className="text-heading font-bold text-primary flex items-center gap-2 animate-fade-in">
          <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
            settings
          </span>
          Configuración
        </h2>

        {/* Apariencia */}
        <div className="card animate-fade-in stagger-1">
          <div className="card__header">
            <span className="text-caption text-muted">Apariencia</span>
          </div>
          <div className="card__body space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                  dark_mode
                </span>
                <div>
                  <div className="text-body font-medium text-primary">Modo Oscuro</div>
                  <div className="text-body-sm text-muted">Tema oscuro profesional F1</div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={darkMode}
                onClick={() => setDarkMode(!darkMode)}
                className={`relative w-11 h-6 rounded-full border-2 transition-colors ${
                  darkMode ? 'bg-accent-primary border-accent-primary' : 'bg-tertiary border-border-secondary'
                }`}
                aria-label="Cambiar modo oscuro"
              >
                <span
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform"
                  style={{ transform: darkMode ? 'translateX(26px)' : 'translateX(0)' }}
                />
              </button>
            </label>
          </div>
        </div>

        {/* Notificaciones */}
        <div className="card animate-fade-in stagger-2">
          <div className="card__header">
            <span className="text-caption text-muted">Notificaciones</span>
          </div>
          <div className="card__body space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                  notifications
                </span>
                <div>
                  <div className="text-body font-medium text-primary">Notificaciones Push</div>
                  <div className="text-body-sm text-muted">Alertas de carreras y resultados</div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={notifications}
                onClick={() => setNotifications(!notifications)}
                className={`relative w-11 h-6 rounded-full border-2 transition-colors ${
                  notifications ? 'bg-accent-primary border-accent-primary' : 'bg-tertiary border-border-secondary'
                }`}
                aria-label="Activar notificaciones"
              >
                <span
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform"
                  style={{ transform: notifications ? 'translateX(26px)' : 'translateX(0)' }}
                />
              </button>
            </label>
          </div>
        </div>

        {/* Regional */}
        <div className="card animate-fade-in stagger-3">
          <div className="card__header">
            <span className="text-caption text-muted">Regional</span>
          </div>
          <div className="card__body space-y-3">
            <div>
              <label className="block text-body-sm text-muted mb-1">Idioma</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-tertiary border border-border-primary text-primary text-body rounded-xl px-3 py-2 focus:outline-none focus:border-focus appearance-none"
              >
                <option value="es-CO">Español (Colombia)</option>
                <option value="es-ES">Español (España)</option>
                <option value="es-MX">Español (México)</option>
                <option value="en-US">English (US)</option>
              </select>
            </div>
            <div>
              <label className="block text-body-sm text-muted mb-1">Zona Horaria</label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full bg-tertiary border border-border-primary text-primary text-body rounded-xl px-3 py-2 focus:outline-none focus:border-focus appearance-none"
              >
                <option value="America/Bogota">Colombia (America/Bogota)</option>
                <option value="America/Mexico_City">México (America/Mexico_City)</option>
                <option value="Europe/Madrid">España (Europe/Madrid)</option>
                <option value="UTC">UTC</option>
              </select>
            </div>
          </div>
        </div>

        {/* Datos y Caché */}
        <div className="card animate-fade-in stagger-4">
          <div className="card__header">
            <span className="text-caption text-muted">Datos y Caché</span>
          </div>
          <div className="card__body space-y-3">
            <div className="flex items-center justify-between p-3 bg-tertiary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                  storage
                </span>
                <div>
                  <div className="text-body font-medium text-primary">Caché Offline</div>
                  <div className="text-body-sm text-muted">Datos disponibles sin conexión</div>
                </div>
              </div>
              <span className="badge badge--live">Activo</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-tertiary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                  sync
                </span>
                <div>
                  <div className="text-body font-medium text-primary">Actualización Automática</div>
                  <div className="text-body-sm text-muted">Sincronización en segundo plano</div>
                </div>
              </div>
              <span className="badge" style={{ background: 'rgba(225, 6, 0, 0.15)', color: 'var(--accent-primary)', borderColor: 'rgba(225, 6, 0, 0.3)' }}>
                Habilitado
              </span>
            </div>
          </div>
        </div>

        {/* Información de la App */}
        <div className="card animate-fade-in stagger-5">
          <div className="card__header">
            <span className="text-caption text-muted">Información</span>
          </div>
          <div className="card__body space-y-2 text-body-sm text-secondary">
            <div className="flex justify-between">
              <span className="text-muted">Versión</span>
              <span>1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">API Principal</span>
              <span>Jolpica F1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">API Tiempo Real</span>
              <span>OpenF1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">PWA</span>
              <span>Instalable</span>
            </div>
          </div>
        </div>

        <div className="card animate-fade-in stagger-6">
          <div className="card__body p-3">
            <div className="live-indicator">
              <span className="live-indicator__dot" aria-hidden="true" />
              Configuración guardada localmente
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}