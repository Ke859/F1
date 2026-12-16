import { useState } from 'react';
import { useRaceResults } from '../../hooks/useF1Data';

export function RaceResults() {
  const [season] = useState('2026');
  const { data: raceResult = null, isError = false } = useRaceResults(season);
  const [round, setRound] = useState('last');

  return (
    <div className="space-y-4">
      <h2 className="text-heading font-bold text-primary flex items-center gap-2 mb-4 animate-fade-in">
        <span className="material-symbols-outlined svg-20 text-podium-gold" aria-hidden="true">
          emoji_events
        </span>
        Resultados
      </h2>

      {/* Selector de Ronda */}
      <div className="flex gap-2 mb-4 animate-fade-in">
        <button
          onClick={() => setRound('last')}
          className={`btn btn--sm ${round === 'last' ? 'btn--primary' : 'btn--ghost'}`}
        >
          Última Ronda
        </button>
        <button
          onClick={() => setRound('1')}
          className={`btn btn--sm ${round === '1' ? 'btn--primary' : 'btn--ghost'}`}
        >
          Ronda 1
        </button>
      </div>

      {isError || !raceResult ? (
        <div className="card animate-fade-in">
          <div className="card__body text-center py-8">
            <span className="material-symbols-outlined svg-28 text-muted mx-auto mb-3" aria-hidden="true">
              emoji_events
            </span>
            <p className="text-body-sm text-muted">Sin datos de resultados disponibles.</p>
          </div>
        </div>
      ) : (
        <>
          {/* Datos de la Ronda */}
          <div className="card animate-fade-in stagger-1">
            <div className="card__header flex items-center justify-between">
              <span className="text-caption text-muted">Ronda {raceResult.race.round}</span>
              <span className="text-micro text-muted">Posición Final</span>
            </div>

            <div className="card__body">
              <h3 className="text-subheading font-bold text-primary mb-2">
                {raceResult.race.raceName}
              </h3>

              {raceResult.race.Circuit && (
                <div className="text-micro text-muted flex items-center gap-1">
                  <span className="material-symbols-outlined svg-16" aria-hidden="true">
                    place
                  </span>
                  {raceResult.race.Circuit.circuitName} • {raceResult.race.Circuit.Location.country}
                </div>
              )}
            </div>
          </div>

          {/* Resultados de Carrera */}
          <div className="card animate-fade-in stagger-2 overflow-hidden">
            <div className="card__header">
              <h3 className="text-caption text-muted">Resultado Carrera</h3>
            </div>
            <div className="card__body p-0">
              <div className="table">
                <thead>
                  <tr>
                    <th className="w-8 text-center">Pos</th>
                    <th>Piloto</th>
                    <th className="w-32 text-center">Equipo</th>
                    <th className="w-32 text-center">Tiempo</th>
                    <th className="w-20 text-center">Vueltas</th>
                    <th className="w-16 text-right">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {raceResult.results.Results.slice(0, 15).map((res: any, idx: number) => {
                    const podiumClass = idx === 0 ? 'position-badge--1' : idx === 1 ? 'position-badge--2' : idx === 2 ? 'position-badge--3' : 'position-badge--other';
                    return (
                      <tr key={idx}>
                        <td className="text-center">
                          <span className={`position-badge ${podiumClass}`}>
                            {res.position}
                          </span>
                        </td>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="driver-avatar">
                              {res.Driver.givenName[0]}{res.Driver.familyName[0]}
                            </div>
                            <div className="text-body font-medium text-primary">
                              {res.Driver.givenName} {res.Driver.familyName}
                            </div>
                          </div>
                        </td>
                        <td className="text-center text-body-sm text-secondary">{res.Constructor.name}</td>
                        <td className="text-center text-body-sm text-secondary font-mono tabular-nums whitespace-nowrap">
                          {res.Time?.time || res.status}
                        </td>
                        <td className="text-center text-body-sm text-secondary tabular-nums">{res.laps}</td>
                        <td className="text-right">
                          <span className="badge tabular-nums font-bold" style={{ background: 'rgba(225, 6, 0, 0.15)', color: 'var(--accent-primary)', borderColor: 'rgba(225, 6, 0, 0.3)' }}>
                            {res.points}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}