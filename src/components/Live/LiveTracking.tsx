import { useState, useEffect } from 'react';
import { f1Api } from '../../api/f1Client';

interface Session {
  session_key: number;
  session_name: string;
  session_type: string;
  meeting_year: number;
  country_name: string;
}

interface Position {
  position: number;
  driver_name: string;
  driver_number: number;
  team_name: string;
  interval: string | null;
}

export function LiveTracking() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [intervals, setIntervals] = useState<any[]>([]);

  useEffect(() => {
    const loadSessions = async () => {
      try {
        const data = await f1Api.getLiveSessions();
        const sessionData = Array.isArray(data) ? data : [];
        setSessions(sessionData);
        if (sessionData.length > 0) {
          setSelectedSession(sessionData[0]);
          loadPositions(sessionData[0].session_key);
        }
      } catch (error) {
        console.error('Error loading sessions:', error);
      }
    };

    loadSessions();
  }, []);

  const loadPositions = async (sessionKey: number) => {
    setIsLoading(true);
    try {
      const sessionKeyStr = String(sessionKey);
      const [posData, intervalData] = await Promise.all([
        f1Api.getLivePositions(sessionKeyStr),
        f1Api.getLiveIntervals(sessionKeyStr)
      ]);
      setPositions(Array.isArray(posData) ? posData : []);
      setIntervals(Array.isArray(intervalData) ? intervalData : []);
    } catch (error) {
      console.error('Error loading positions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (sessions.length === 0 || !selectedSession) {
    return (
      <div className="card animate-fade-in">
        <div className="card__body text-center py-8">
          <div className="w-12 h-12 bg-tertiary rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined svg-24 text-muted" aria-hidden="true">
              timer
            </span>
          </div>
          <h3 className="text-subheading font-bold text-primary mb-1">No hay sesiones activas</h3>
          <p className="text-body-sm text-muted">
            No hay ninguna sesión de Fórmula 1 en vivo en este momento.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-heading font-bold text-primary flex items-center gap-2 animate-fade-in">
        <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
          timer
        </span>
        Seguimiento en Vivo
      </h2>

      {/* Selector de Sesión */}
      <div className="scroll-snap-x animate-fade-in stagger-1" role="tablist" aria-label="Sesiones disponibles">
        {sessions.map((session, idx) => (
          <button
            key={session.session_key}
            onClick={() => {
              setSelectedSession(session);
              loadPositions(session.session_key);
            }}
            className={`btn ${selectedSession.session_key === session.session_key ? 'btn--primary' : 'btn--secondary'} flex-shrink-0`}
            role="tab"
            aria-selected={selectedSession.session_key === session.session_key}
            aria-controls={`panel-${session.session_key}`}
          >
            {session.session_name || `Sesión ${idx + 1}`}
          </button>
        ))}
      </div>

      {/* Estadísticas de la Sesión */}
      <div className="grid-2 animate-fade-in stagger-2">
        <div className="card">
          <div className="card__header">
            <span className="text-caption text-muted">Estado</span>
          </div>
          <div className="card__body">
            <div className="flex items-center gap-2">
              <span className="badge badge--live">ACTIVO</span>
            </div>
            <div className="text-body-sm text-muted mt-2">
              {selectedSession.meeting_year || ''} •
              {selectedSession.country_name || 'N/A'}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card__header">
            <span className="text-caption text-muted">Sesión Actual</span>
          </div>
          <div className="card__body">
            <div className="text-body font-bold text-primary mb-1">
              {selectedSession.session_name || 'Sesión en vivo'}
            </div>
            <div className="text-body-sm text-secondary">
              {selectedSession.session_type || 'N/A'}
            </div>
          </div>
        </div>
      </div>

      {/* Tabla de Posiciones */}
      <div className="card animate-fade-in stagger-3 overflow-hidden">
        <div className="card__header">
          <span className="text-caption text-muted">Posiciones en Tiempo Real</span>
        </div>
        <div className="card__body p-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-8 text-muted">
              Cargando posiciones...
            </div>
          ) : positions.length === 0 ? (
            <div className="text-center py-8 text-muted">
              Sin datos de posición disponibles para esta sesión.
            </div>
          ) : (
            <div className="table">
              <thead>
                <tr>
                  <th className="w-8 text-center">Pos</th>
                  <th>Piloto</th>
                  <th className="w-32 text-center">Equipo</th>
                  <th className="w-32 text-center">Intervalo</th>
                </tr>
              </thead>
              <tbody>
                {positions.slice(0, 20).map((pos, idx) => {
                  const podiumClass = idx === 0 ? 'position-badge--1' : idx === 1 ? 'position-badge--2' : idx === 2 ? 'position-badge--3' : 'position-badge--other';
                  return (
                    <tr key={pos.position || idx}>
                      <td className="text-center">
                        <span className={`position-badge ${podiumClass}`}>
                          {pos.position || idx + 1}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="driver-avatar">
                            {pos.driver_number}
                          </div>
                          <div className="flex flex-col">
                            <div className="text-body font-bold text-primary">
                              {pos.driver_name || `Piloto ${idx + 1}`}
                            </div>
                            <div className="text-micro text-muted tabular-nums">
                              #{pos.driver_number}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="text-center text-body-sm text-secondary">{pos.team_name || '—'}</td>
                      <td className="text-center">
                        <span className="badge tabular-nums font-mono text-body-sm" style={{ background: 'rgba(225, 6, 0, 0.15)', color: 'var(--accent-primary)', borderColor: 'rgba(225, 6, 0, 0.3)' }}>
                          {pos.interval || (idx === 0 ? 'LÍDER' : '—')}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </div>
          )}
        </div>
      </div>

      {/* Información adicional */}
      <div className="grid-2 animate-fade-in stagger-4">
        <div className="card">
          <div className="card__header">
            <span className="text-caption text-muted">Intervalos</span>
          </div>
          <div className="card__body">
            <div className="text-body text-secondary">
              {intervals.length > 0 ? 'Datos en tiempo real' : 'Sin intervalos'}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card__header">
            <span className="text-caption text-muted">Última Actualización</span>
          </div>
          <div className="card__body">
            <div className="text-body text-secondary font-mono tabular-nums">
              {new Date().toLocaleTimeString('es-CO')}
            </div>
          </div>
        </div>
      </div>

      <div className="card animate-fade-in stagger-5">
        <div className="card__body p-3">
          <div className="live-indicator">
            <span className="live-indicator__dot" aria-hidden="true" />
            Datos en vivo de OpenF1 (cuando estén disponibles)
          </div>
        </div>
      </div>
    </div>
  );
}