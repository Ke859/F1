import { useState, useMemo } from 'react';
import { useSeasonSchedule } from '../../hooks/useF1Data';
import { formatColombiaDateTime } from '../../utils/dateUtils';

type FilterType = 'all' | 'sprint' | 'tests';

export function Schedule() {
  const [selectedSeason, setSelectedSeason] = useState('2026');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [expandedRound, setExpandedRound] = useState<string | null>(null);

  const { data: schedule = [], isLoading, isError } = useSeasonSchedule(selectedSeason);

  const toggleRound = (round: string) => {
    setExpandedRound(expandedRound === round ? null : round);
  };

  // Encontrar la próxima carrera
  const nextRace = useMemo(() => {
    const now = new Date();
    return schedule.find((race: any) => {
      const raceDate = new Date(`${race.date}T${race.time}Z`);
      return raceDate > now;
    });
  }, [schedule]);

  // Filtrar carreras según el filtro activo
  const filteredSchedule = useMemo(() => {
    if (activeFilter === 'tests') {
      return schedule.filter((race: any) => race.isTest === true);
    }
    if (activeFilter === 'sprint') {
      return schedule.filter((race: any) => race.Sprint || race.SprintQualifying);
    }
    return schedule.filter((race: any) => !race.isTest);
  }, [schedule, activeFilter]);

  // Determinar si una carrera es sprint
  const isSprintRace = (race: any) => race.Sprint || race.SprintQualifying;

  return (
    <div className="space-y-4">
      {/* Selector de Temporada */}
      <div className="flex items-center justify-between animate-fade-in">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-accent-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined svg-24 text-white" aria-hidden="true">
              event
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <h2 className="text-heading font-bold text-primary">Calendario {selectedSeason}</h2>
            <span className="text-micro text-muted">24 GPs</span>
          </div>
        </div>
        <select
          value={selectedSeason}
          onChange={(e) => setSelectedSeason(e.target.value)}
          className="bg-tertiary border border-border-primary text-primary text-body-sm rounded-xl px-3 py-2 focus:outline-none focus:border-focus appearance-none shrink-0"
        >
          <option value="2026">2026</option>
          <option value="2025">2025</option>
          <option value="2024">2024</option>
        </select>
      </div>

      {/* Filtros de calendario */}
      <div role="tablist" aria-label="Filtrar carreras" className="grid grid-cols-3 gap-2 bg-tertiary border border-border-primary rounded-xl p-1 animate-fade-in stagger-1">
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === 'all'}
          onClick={() => setActiveFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-label font-medium transition-colors ${
            activeFilter === 'all'
              ? 'bg-accent-primary text-white'
              : 'text-muted hover:text-primary'
          }`}
        >
          Próximas
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === 'sprint'}
          onClick={() => setActiveFilter('sprint')}
          className={`px-3 py-1.5 rounded-lg text-label font-medium transition-colors ${
            activeFilter === 'sprint'
              ? 'bg-accent-primary text-white'
              : 'text-muted hover:text-primary'
          }`}
        >
          Sprint
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === 'tests'}
          onClick={() => setActiveFilter('tests')}
          className={`px-3 py-1.5 rounded-lg text-label font-medium transition-colors ${
            activeFilter === 'tests'
              ? 'bg-accent-primary text-white'
              : 'text-muted hover:text-primary'
          }`}
        >
          Pretemporada
        </button>
      </div>

      {/* Tarjeta destacada: Próxima cita */}
      {nextRace && activeFilter !== 'tests' && (
        <div className="card card--elevated animate-fade-in stagger-2" data-component-id="card-action">
          <div className="card__header flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1.5 min-w-0">
              <div className="flex items-center gap-2">
                <span className="badge px-2 py-0.5 rounded text-label-sm font-bold uppercase bg-tertiary border border-border-secondary text-secondary">
                  RONDA {nextRace.round?.toString().padStart(2, '0')}
                </span>
                <span className="text-body-sm text-muted">Inicio de temporada</span>
              </div>
              <h3 className="text-subheading font-bold text-primary leading-tight">{nextRace.raceName}</h3>
              <p className="text-body-sm text-muted">
                {nextRace.Circuit?.circuitName} · {formatColombiaDateTime(`${nextRace.date}T${nextRace.time}Z`).split(',')[0]}
              </p>
            </div>
            <span className="material-symbols-outlined svg-20 text-accent-primary shrink-0" aria-hidden="true">
              flag
            </span>
          </div>

          {/* Horarios clave */}
          <div className="card__body pt-0 grid grid-cols-3 gap-2">
            <div className="bg-tertiary/50 rounded-lg p-3 flex flex-col gap-1">
              <span className="text-caption text-muted uppercase">Libres 1</span>
              <span className="text-mono text-body font-bold tabular-nums text-primary">
                {nextRace.FirstPractice ? formatColombiaTime(`${nextRace.FirstPractice.date}T${nextRace.FirstPractice.time}Z`) : '—'}
              </span>
              <span className="text-micro text-muted">{nextRace.FirstPractice ? formatColombiaDateOnly(`${nextRace.FirstPractice.date}T${nextRace.FirstPractice.time}Z`) : '—'}</span>
            </div>
            <div className="bg-tertiary/50 rounded-lg p-3 flex flex-col gap-1">
              <span className="text-caption text-muted uppercase">Qualy</span>
              <span className="text-mono text-body font-bold tabular-nums text-primary">
                {nextRace.Qualifying ? formatColombiaTime(`${nextRace.Qualifying.date}T${nextRace.Qualifying.time}Z`) : '—'}
              </span>
              <span className="text-micro text-muted">{nextRace.Qualifying ? formatColombiaDateOnly(`${nextRace.Qualifying.date}T${nextRace.Qualifying.time}Z`) : '—'}</span>
            </div>
            <div className="bg-tertiary/50 rounded-lg p-3 flex flex-col gap-1">
              <span className="text-caption text-muted uppercase">Carrera</span>
              <span className="text-mono text-body font-bold tabular-nums text-primary">
                {formatColombiaTime(`${nextRace.date}T${nextRace.time}Z`)}
              </span>
              <span className="text-micro text-muted">{formatColombiaDateOnly(`${nextRace.date}T${nextRace.time}Z`)}</span>
            </div>
          </div>

          <div className="card__footer">
            <button className="btn btn--primary btn--full btn--lg">
              Recordar Horarios
            </button>
          </div>
        </div>
      )}

      {/* Lista de Grandes Premios */}
      <section aria-labelledby="rondas-heading" className="animate-fade-in stagger-3">
        <div className="flex items-center justify-between mb-3">
          <h2 id="rondas-heading" className="text-heading font-bold text-primary">Siguientes Rondas</h2>
          <span className="text-micro text-muted">Hora local (Colombia)</span>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 card animate-pulse" />
            ))}
          </div>
        ) : isError || filteredSchedule.length === 0 ? (
          <div className="card animate-fade-in">
            <div className="card__body text-center py-8">
              <span className="material-symbols-outlined svg-28 text-muted mx-auto mb-3" aria-hidden="true">
                event
              </span>
              <p className="text-body-sm text-muted">
                {activeFilter === 'sprint' ? 'No hay carreras Sprint en esta temporada' :
                 activeFilter === 'tests' ? 'No hay sesiones de pretemporada programadas' :
                 'No se encontraron carreras para esta temporada'}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3" id="calendar-list">
            {filteredSchedule.map((race: any) => {
              const isExpanded = expandedRound === race.round;
              const mainRaceDateTime = `${race.date}T${race.time}Z`;
              const sprint = isSprintRace(race);

              return (
                <div
                  key={race.round}
                  className="card overflow-hidden transition hover:border-focus"
                  data-race-type={sprint ? 'sprint' : 'standard'}
                >
                  {/* Cabecera de Carrera */}
                  <div
                    onClick={() => toggleRound(race.round)}
                    className="card__header cursor-pointer hover:bg-tertiary/50 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-tertiary border border-border-secondary flex flex-col items-center justify-center shrink-0">
                        <span className="text-label-sm font-bold text-muted leading-none">R{race.round?.toString().padStart(2, '0')}</span>
                      </div>
                      <div className="flex flex-col gap-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-title font-bold text-primary">{race.raceName}</h3>
                          {sprint && (
                            <span className="px-2 py-0.5 rounded-full bg-tertiary border border-border-secondary text-label-sm text-muted font-medium">
                              Sprint
                            </span>
                          )}
                        </div>
                        <p className="text-body-sm text-muted">{race.Circuit?.circuitName}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-right shrink-0">
                      <div>
                        <p className="text-mono text-mono-stat text-primary tabular-nums">
                          {formatColombiaDate(mainRaceDateTime)}
                        </p>
                        <p className="text-micro text-muted tabular-nums">
                          {formatColombiaTime(mainRaceDateTime)}
                        </p>
                      </div>
                      {isExpanded ? (
                        <span className="material-symbols-outlined svg-20 text-muted" aria-hidden="true">
                          expand_less
                        </span>
                      ) : (
                        <span className="material-symbols-outlined svg-20 text-muted" aria-hidden="true">
                          expand_more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Lista Desplegable de Sesiones */}
                  {isExpanded && (
                    <div className="card__body pt-0 space-y-2">
                      <div className="text-caption text-muted mb-2">Horarios Oficiales (Colombia)</div>

                      {[
                        { name: 'Práctica Libre 1', session: race.FirstPractice },
                        { name: 'Práctica Libre 2', session: race.SecondPractice },
                        { name: 'Práctica Libre 3', session: race.ThirdPractice },
                        { name: 'Clasificación Sprint', session: race.SprintQualifying },
                        { name: 'Sprint', session: race.Sprint },
                        { name: 'Clasificación', session: race.Qualifying },
                        { name: 'Carrera', session: { date: race.date, time: race.time } }
                      ]
                        .filter((s) => s.session)
                        .map((s, idx) => {
                          const sessionUtc = `${s.session.date}T${s.session.time}Z`;
                          return (
                            <div
                              key={idx}
                              className="flex items-center justify-between text-body-sm py-2 border-b border-border-secondary last:border-0 hover:bg-tertiary/50 rounded-lg px-2 transition"
                            >
                              <span className="text-secondary font-medium">{s.name}</span>
                              <div className="flex items-center gap-1.5 text-micro text-muted font-mono tabular-nums">
                                <span className="material-symbols-outlined svg-16 text-accent-primary/70" aria-hidden="true">
                                  access_time
                                </span>
                                {formatColombiaDateTime(sessionUtc)}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

// Helper functions para formato de fecha
function formatColombiaTime(utcDateString: string): string {
  try {
    const date = new Date(utcDateString);
    return new Intl.DateTimeFormat('es-CO', {
      timeZone: 'America/Bogota',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(date);
  } catch {
    return '—';
  }
}

function formatColombiaDateOnly(utcDateString: string): string {
  try {
    const date = new Date(utcDateString);
    return new Intl.DateTimeFormat('es-CO', {
      timeZone: 'America/Bogota',
      weekday: 'short',
      day: '2-digit',
      month: 'short'
    }).format(date);
  } catch {
    return '—';
  }
}

function formatColombiaDate(utcDateString: string): string {
  try {
    const date = new Date(utcDateString);
    return new Intl.DateTimeFormat('es-CO', {
      timeZone: 'America/Bogota',
      day: '2-digit',
      month: 'short'
    }).format(date);
  } catch {
    return '—';
  }
}