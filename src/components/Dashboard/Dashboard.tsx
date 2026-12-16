import { useState, useEffect } from 'react';
import { useSeasonSchedule, useDriverStandings, useConstructorStandings, useLastRaceResult } from '../../hooks/useF1Data';
import { getNextSession, getCountdown, formatColombiaDateTime } from '../../utils/dateUtils';

interface DashboardProps {
  navigate: (path: string) => void;
}

export function Dashboard({ navigate }: DashboardProps) {
  const [countdown, setCountdown] = useState<string>('');

  const { data: schedule = [] } = useSeasonSchedule('2026');
  const { data: drivers = [] } = useDriverStandings('2026');
  const { data: constructors = [] } = useConstructorStandings('2026');
  const { data: lastRaceData } = useLastRaceResult('2026');

  const nextSession = getNextSession(schedule);

  useEffect(() => {
    if (!nextSession) return;

    const updateCountdown = () => {
      const dateStr = `${nextSession.session.date}T${nextSession.session.time}Z`;
      setCountdown(getCountdown(dateStr));
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [nextSession]);

  const leaderDriver = drivers.length > 0 ? drivers[0] : null;
  const leaderConstructor = constructors.length > 0 ? constructors[0] : null;

  return (
    <div className="space-y-4">
      {/* Tarjeta de Próxima Sesión / Cuenta Regresiva */}
      {nextSession ? (
        <div className="card card--elevated animate-fade-in stagger-1">
          <div className="card__header flex justify-between items-start">
            <span className="text-caption text-accent-primary flex items-center gap-1.5">
              <span className="material-symbols-outlined svg-20 text-accent-primary animate-pulse" aria-hidden="true">
                radio
              </span>
              Próximo Evento
            </span>
            <span className="text-micro text-muted bg-tertiary px-2 py-1 rounded-full border border-border-secondary">
              Ronda {nextSession.race.round}
            </span>
          </div>

          <h2 className="text-heading font-bold text-primary mb-1">
            {nextSession.race.raceName}
          </h2>
          <p className="text-body-sm text-muted mb-4">
            {nextSession.race.Circuit.circuitName} • {nextSession.race.Circuit.Location.locality}, {nextSession.race.Circuit.Location.country}
          </p>

          <div className="card__body p-0">
            <div className="bg-tertiary/50 border border-border-secondary rounded-xl p-4">
              <div className="text-caption text-muted mb-2 flex items-center gap-1.5">
                <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                  timer
                </span>
                {nextSession.sessionType} (Hora Col)
              </div>
              <div className="text-xl font-bold text-primary mb-3">
                {formatColombiaDateTime(`${nextSession.session.date}T${nextSession.session.time}Z`)}
              </div>

              <div className="bg-tertiary/50 rounded-lg p-3 flex items-center justify-between border border-border-secondary">
                <span className="text-caption text-muted">Comienza en:</span>
                <span className="tabular-nums font-bold text-accent-primary tracking-wider">
                  {countdown || 'Calculando...'}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/calendario')}
            className="btn btn--primary btn--full btn--lg mt-4"
          >
            Ver Horarios Completos
            <span className="material-symbols-outlined svg-20" aria-hidden="true">chevron_right</span>
          </button>
        </div>
      ) : (
        <div className="card animate-fade-in stagger-1">
          <div className="card__body text-center py-8">
            <span className="material-symbols-outlined svg-28 text-muted mx-auto mb-3" aria-hidden="true">
              event
            </span>
            <h3 className="text-subheading font-semibold text-primary">Temporada en Espera</h3>
            <p className="text-body-sm text-muted mt-1">No hay sesiones activas o programadas inmediatamente.</p>
          </div>
        </div>
      )}

      {/* Tarjeta de Líderes del Campeonato */}
      <div className="grid-2">
        {/* Líder Pilotos */}
        <div
          onClick={() => navigate('/pilotos')}
          className="card card--elevated animate-fade-in stagger-2 cursor-pointer hover:border-focus transition"
        >
          <div className="card__header flex items-center justify-between">
            <span className="text-caption text-muted">Líder Pilotos</span>
            <span className="material-symbols-outlined svg-20 text-podium-gold" aria-hidden="true">
              emoji_events
            </span>
          </div>
          {leaderDriver ? (
            <div className="card__body">
              <div className="text-subheading font-bold text-primary leading-tight mb-1">
                {leaderDriver.Driver.givenName} {leaderDriver.Driver.familyName}
              </div>
              <div className="text-body-sm text-accent-primary font-medium mb-2">
                {leaderDriver.Constructors[0]?.name}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-heading font-bold text-primary tabular-nums">{leaderDriver.points}</span>
                <span className="text-caption text-muted">pts</span>
              </div>
            </div>
          ) : (
            <div className="card__body text-center py-4">
              <p className="text-body-sm text-muted">Sin datos disponibles</p>
            </div>
          )}
        </div>

        {/* Líder Constructores */}
        <div
          onClick={() => navigate('/constructores')}
          className="card card--elevated animate-fade-in stagger-3 cursor-pointer hover:border-focus transition"
        >
          <div className="card__header flex items-center justify-between">
            <span className="text-caption text-muted">Líder Equipos</span>
            <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
              groups
            </span>
          </div>
          {leaderConstructor ? (
            <div className="card__body">
              <div className="text-subheading font-bold text-primary leading-tight mb-1">
                {leaderConstructor.Constructor.name}
              </div>
              <div className="text-body-sm text-muted font-medium mb-2">
                {leaderConstructor.wins} victorias
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-heading font-bold text-primary tabular-nums">{leaderConstructor.points}</span>
                <span className="text-caption text-muted">pts</span>
              </div>
            </div>
          ) : (
            <div className="card__body text-center py-4">
              <p className="text-body-sm text-muted">Sin datos disponibles</p>
            </div>
          )}
        </div>
      </div>

      {/* Último Resultado Registrado */}
      {lastRaceData && (
        <div className="card card--elevated animate-fade-in stagger-4">
          <div className="card__header flex items-center justify-between">
            <span className="text-caption text-muted flex items-center gap-1.5">
              <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                sports_motorsports
              </span>
              Último Resultado
            </span>
            <span className="text-micro text-muted">Ronda {lastRaceData.race.round}</span>
          </div>

          <h3 className="text-subheading font-bold text-primary mb-4 px-4">
            {lastRaceData.race.raceName}
          </h3>

          <div className="card__body p-0 space-y-2">
            {lastRaceData.results.Results.slice(0, 3).map((res: any, idx: number) => (
              <div key={idx} className="bg-tertiary/50 border border-border-secondary rounded-xl p-3 m-4 transition hover:border-focus">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`position-badge ${idx === 0 ? 'position-badge--1' : idx === 1 ? 'position-badge--2' : 'position-badge--3'}`}>
                      {res.position}
                    </span>
                    <div>
                      <div className="text-body font-bold text-primary">
                        {res.Driver.givenName} {res.Driver.familyName}
                      </div>
                      <div className="text-micro text-muted">
                        {res.Constructor.name}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-body-sm font-bold text-secondary">
                      +{res.points} pts
                    </div>
                    <div className="text-micro text-muted">
                      {res.Time ? res.Time.time : res.status}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card__footer">
            <button
              onClick={() => navigate('/resultados')}
              className="btn btn--secondary btn--full btn--sm"
            >
              Ver Resultados Completos
            </button>
          </div>
        </div>
      )}

      {/* Accesos Rápidos */}
      <div className="grid-2">
        <button
          onClick={() => navigate('/en-vivo')}
          className="card card--elevated animate-fade-in stagger-5 p-4 flex items-center gap-3 text-left hover:border-focus transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-accent-primary-dim flex items-center justify-center text-accent-primary">
            <span className="material-symbols-outlined svg-24" aria-hidden="true">
              timer
            </span>
          </div>
          <div>
            <div className="text-body-sm font-bold text-primary">Centro En Vivo</div>
            <div className="text-micro text-muted">Telemetría y Estado</div>
          </div>
        </button>

        <button
          onClick={() => navigate('/noticias')}
          className="card animate-fade-in stagger-5 p-4 flex items-center gap-3 text-left hover:border-focus transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-tertiary flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined svg-24" aria-hidden="true">
              newspaper
            </span>
          </div>
          <div>
            <div className="text-body-sm font-bold text-primary">Noticias F1</div>
            <div className="text-micro text-muted">Titulares Recientes</div>
          </div>
        </button>
      </div>
    </div>
  );
}