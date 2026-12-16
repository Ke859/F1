import { parseISO, isBefore, isAfter, differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';

const COLOMBIA_TIMEZONE = 'America/Bogota';

/**
 * Convierte una fecha UTC a zona horaria de Colombia
 */
export function toColombiaTime(utcDateString: string): Date {
  const date = parseISO(utcDateString);
  // Usar Intl para manejar la conversión de zona horaria
  const colombiaTime = new Date(date.toLocaleString('en-US', { timeZone: COLOMBIA_TIMEZONE }));
  return colombiaTime;
}

/**
 * Formatea fecha y hora para Colombia
 */
export function formatColombiaDateTime(utcDateString: string): string {
  try {
    const date = parseISO(utcDateString);
    return new Intl.DateTimeFormat('es-CO', {
      timeZone: COLOMBIA_TIMEZONE,
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(date);
  } catch {
    return utcDateString;
  }
}

/**
 * Formatea solo la hora para Colombia
 */
export function formatColombiaTime(utcDateString: string): string {
  try {
    const date = parseISO(utcDateString);
    return new Intl.DateTimeFormat('es-CO', {
      timeZone: COLOMBIA_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(date);
  } catch {
    return utcDateString;
  }
}

/**
 * Formatea solo la fecha para Colombia
 */
export function formatColombiaDate(utcDateString: string): string {
  try {
    const date = parseISO(utcDateString);
    return new Intl.DateTimeFormat('es-CO', {
      timeZone: COLOMBIA_TIMEZONE,
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }).format(date);
  } catch {
    return utcDateString;
  }
}

/**
 * Obtiene cuenta regresiva formateada
 */
export function getCountdown(utcDateString: string): string {
  const targetDate = parseISO(utcDateString);
  const now = new Date();

  if (isBefore(targetDate, now)) {
    return 'En vivo';
  }

  const days = differenceInDays(targetDate, now);
  const hours = differenceInHours(targetDate, now) % 24;
  const minutes = differenceInMinutes(targetDate, now) % 60;
  const seconds = differenceInSeconds(targetDate, now) % 60;

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  }
  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}

/**
 * Verifica si una sesión está en vivo
 */
export function isSessionLive(utcDateString: string): boolean {
  const targetDate = parseISO(utcDateString);
  return isBefore(targetDate, new Date());
}

/**
 * Obtiene la próxima sesión del calendario
 */
export function getNextSession(races: any[]): { race: any; session: any; sessionType: string } | null {
  const now = new Date();

  for (const race of races) {
    const sessions = [
      { type: 'Práctica 1', date: race.FirstPractice },
      { type: 'Práctica 2', date: race.SecondPractice },
      { type: 'Práctica 3', date: race.ThirdPractice },
      { type: 'Clasificación', date: race.Qualifying },
      { type: 'Carrera Sprint', date: race.Sprint },
      { type: 'Carrera', date: { date: race.date, time: race.time } }
    ].filter(s => s.date);

    for (const session of sessions) {
      const sessionDate = parseISO(`${session.date.date}T${session.date.time}Z`);
      if (isAfter(sessionDate, now)) {
        return { race, session: session.date, sessionType: session.type };
      }
    }
  }

  return null;
}

/**
 * Formatea la fecha de una carrera para visualización
 */
export function formatRaceDate(race: any): string {
  try {
    const date = parseISO(`${race.date}T${race.time}Z`);
    return new Intl.DateTimeFormat('es-CO', {
      timeZone: COLOMBIA_TIMEZONE,
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(date);
  } catch {
    return race.date;
  }
}

export function getSessionStatus(utcDateString: string): 'upcoming' | 'live' | 'finished' {
  const targetDate = parseISO(utcDateString);
  const now = new Date();

  if (isBefore(targetDate, now)) {
    // Verificar si terminó (aproximadamente 3 horas después)
    const endDate = new Date(targetDate.getTime() + 3 * 60 * 60 * 1000);
    if (isBefore(endDate, now)) {
      return 'finished';
    }
    return 'live';
  }
  return 'upcoming';
}
