import { useState } from 'react';
import { useDriverStandings } from '../../hooks/useF1Data';

export function DriversTable() {
  const [season] = useState('2026');
  const { data: drivers = [], isLoading } = useDriverStandings(season);

  return (
    <div className="space-y-4">
      <h2 className="text-heading font-bold text-primary flex items-center gap-2 mb-4 animate-fade-in">
        <span className="material-symbols-outlined svg-20 text-podium-gold" aria-hidden="true">
          emoji_events
        </span>
        Campeonato de Pilotos 2026
      </h2>

      {isLoading ? (
        <div className="space-y-2 animate-fade-in">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="card animate-pulse h-16" />
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden animate-fade-in stagger-1">
          <div className="table table--compact">
            <thead>
              <tr>
                <th className="w-8">Pos</th>
                <th>Piloto</th>
                <th className="w-24 text-right">Pts</th>
              </tr>
            </thead>
            <tbody>
              {drivers.map((driver: any, index: number) => (
                <tr key={index}>
                  <td className="text-micro font-bold text-muted tabular-nums w-8">
                    {driver.position}
                  </td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="driver-avatar">
                        {driver.Driver.givenName[0]}{driver.Driver.familyName[0]}
                      </div>
                      <div className="flex flex-col">
                        <div className="text-body font-bold text-primary">
                          {driver.Driver.givenName} {driver.Driver.familyName}
                        </div>
                        <div className="text-micro text-muted">
                          {driver.Constructors[0]?.name || 'N/A'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="text-right">
                    <span className="badge tabular-nums font-bold" style={{ background: 'rgba(225, 6, 0, 0.15)', color: 'var(--accent-primary)', borderColor: 'rgba(225, 6, 0, 0.3)' }}>
                      {driver.points}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </div>
        </div>
      )}
    </div>
  );
}