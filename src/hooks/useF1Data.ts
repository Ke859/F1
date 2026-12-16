import { useQuery } from '@tanstack/react-query';
import { f1Api } from '../api/f1Client';

// Hook para obtener el calendario de la temporada
export function useSeasonSchedule(season: string = '2026') {
  return useQuery({
    queryKey: ['seasonSchedule', season],
    queryFn: () => f1Api.getSeasonSchedule(season),
    staleTime: 1000 * 60 * 30, // 30 minutos
    gcTime: 1000 * 60 * 60, // 1 hora
  });
}

// Hook para obtener la clasificación de pilotos
export function useDriverStandings(season: string = '2026') {
  return useQuery({
    queryKey: ['driverStandings', season],
    queryFn: () => f1Api.getDriverStandings(season),
    staleTime: 1000 * 60 * 30,
    gcTime: 1000 * 60 * 60,
  });
}

// Hook para obtener la clasificación de constructores
export function useConstructorStandings(season: string = '2026') {
  return useQuery({
    queryKey: ['constructorStandings', season],
    queryFn: () => f1Api.getConstructorStandings(season),
    staleTime: 1000 * 60 * 30,
    gcTime: 1000 * 60 * 60,
  });
}

// Hook para obtener resultados de una carrera
export function useRaceResults(season: string = '2026', round: string = 'last') {
  return useQuery({
    queryKey: ['raceResults', season, round],
    queryFn: () => f1Api.getRaceResults(season, round),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });
}

// Hook para obtener resultados de clasificación
export function useQualifyingResults(season: string = '2026', round: string = 'last') {
  return useQuery({
    queryKey: ['qualifyingResults', season, round],
    queryFn: () => f1Api.getQualifyingResults(season, round),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });
}

// Hook para obtener el último resultado disponible
export function useLastRaceResult(season: string = '2026') {
  return useQuery({
    queryKey: ['lastRaceResult', season],
    queryFn: async () => {
      const schedule = await f1Api.getSeasonSchedule(season);
      // Buscar la última carrera con resultados
      for (let i = schedule.length - 1; i >= 0; i--) {
        const results = await f1Api.getRaceResults(season, String(schedule[i].round));
        if (results && results.Results && results.Results.length > 0) {
          return { race: schedule[i], results };
        }
      }
      return null;
    },
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });
}
