import { useState } from 'react';
import { useConstructorStandings } from '../../hooks/useF1Data';

export function ConstructorsTable() {
  const [season] = useState('2026');
  const { data: constructors = [], isLoading } = useConstructorStandings(season);

  return (
    <div className="space-y-4">
      <h2 className="text-heading font-bold text-primary flex items-center gap-2 mb-4 animate-fade-in">
        <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
          groups
        </span>
        Campeonato de Constructores 2026
      </h2>

      {isLoading ? (
        <div className="space-y-2 animate-fade-in">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card animate-pulse h-16" />
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden animate-fade-in stagger-1">
          <div className="table table--compact">
            <thead>
              <tr>
                <th className="w-8">Pos</th>
                <th>Equipo</th>
                <th className="w-40">Pilotos</th>
                <th className="w-24 text-right">Pts</th>
              </tr>
            </thead>
            <tbody>
              {constructors.map((constructor: any, index: number) => {
                const podiumClass = index === 0 ? 'badge--podium-1' : index === 1 ? 'badge--podium-2' : index === 2 ? 'badge--podium-3' : '';
                return (
                  <tr key={index}>
                    <td className="text-micro font-bold text-muted tabular-nums w-8">
                      {constructor.position}
                    </td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="team-dot" style={{ backgroundColor: getTeamColor(constructor.Constructor.name) }} aria-hidden="true" />
                        <div className="text-body font-bold text-primary">
                          {constructor.Constructor.name}
                        </div>
                      </div>
                    </td>
                    <td className="text-micro text-muted">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {constructor.Driver1?.name && (
                          <span className="bg-tertiary px-2 py-0.5 rounded text-micro border border-border-secondary">
                            {constructor.Driver1.name.split(' ').pop()}
                          </span>
                        )}
                        {constructor.Driver2?.name && (
                          <span className="bg-tertiary px-2 py-0.5 rounded text-micro border border-border-secondary">
                            {constructor.Driver2.name.split(' ').pop()}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="text-right">
                      <span className={`badge tabular-nums font-bold ${podiumClass}`}>
                        {constructor.points}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </div>
        </div>
      )}
    </div>
  );
}

function getTeamColor(teamName: string): string {
  const colors: Record<string, string> = {
    'Red Bull Racing': '#1E41FF',
    'Ferrari': '#DC0000',
    'Mercedes': '#00D2BE',
    'McLaren': '#FF8700',
    'Aston Martin': '#006F62',
    'Alpine': '#0090FF',
    'Williams': '#005AFF',
    'RB': '#6692FF',
    'Kick Sauber': '#900000',
    'Haas F1 Team': '#B6BABD',
  };
  return colors[teamName] || '#64748B';
}