import axios from 'axios';

const JOLPICA_BASE_URL = 'https://api.jolpi.ca/ergast/f1';
const OPENF1_BASE_URL = 'https://api.openf1.org/v1';

export const f1Api = {
  // Obtener calendario de una temporada
  async getSeasonSchedule(season: string = '2026') {
    try {
      const response = await axios.get(`${JOLPICA_BASE_URL}/${season}.json`);
      return response.data.MRData?.RaceTable?.Races || [];
    } catch (error) {
      console.error('Error fetching season schedule:', error);
      return [];
    }
  },

  // Obtener clasificación de pilotos (con respaldo a 2026 si current está vacío)
  async getDriverStandings(season: string = 'current'): Promise<any[]> {
    try {
      // Intentar con la temporada actual
      let response = await axios.get(`${JOLPICA_BASE_URL}/${season}/driverstandings.json`);
      let lists = response.data.MRData?.StandingsTable?.StandingsLists;

      // Si viene vacío, usar 2026 como respaldo
      if (!lists || lists.length === 0 || !lists[0]?.DriverStandings) {
        const fallbackResponse = await axios.get(`${JOLPICA_BASE_URL}/2026/driverstandings.json`);
        lists = fallbackResponse.data.MRData?.StandingsTable?.StandingsLists;
      }

      return lists && lists.length > 0 ? lists[0].DriverStandings || [] : [];
    } catch (error) {
      console.error('Error fetching driver standings:', error);
      // Último recurso: intentar con 2026
      try {
        const fallbackResponse = await axios.get(`${JOLPICA_BASE_URL}/2026/driverstandings.json`);
        const lists = fallbackResponse.data.MRData?.StandingsTable?.StandingsLists;
        return lists && lists.length > 0 ? lists[0].DriverStandings || [] : [];
      } catch {
        return [];
      }
    }
  },

  // Obtener clasificación de constructores (con respaldo a 2026 si current está vacío)
  async getConstructorStandings(season: string = 'current'): Promise<any[]> {
    try {
      // Intentar con la temporada actual
      let response = await axios.get(`${JOLPICA_BASE_URL}/${season}/constructorstandings.json`);
      let lists = response.data.MRData?.StandingsTable?.StandingsLists;

      // Si viene vacío, usar 2026 como respaldo
      if (!lists || lists.length === 0 || !lists[0]?.ConstructorStandings) {
        const fallbackResponse = await axios.get(`${JOLPICA_BASE_URL}/2026/constructorstandings.json`);
        lists = fallbackResponse.data.MRData?.StandingsTable?.StandingsLists;
      }

      return lists && lists.length > 0 ? lists[0].ConstructorStandings || [] : [];
    } catch (error) {
      console.error('Error fetching constructor standings:', error);
      // Último recurso: intentar con 2026
      try {
        const fallbackResponse = await axios.get(`${JOLPICA_BASE_URL}/2026/constructorstandings.json`);
        const lists = fallbackResponse.data.MRData?.StandingsTable?.StandingsLists;
        return lists && lists.length > 0 ? lists[0].ConstructorStandings || [] : [];
      } catch {
        return [];
      }
    }
  },

  // Obtener resultados de una carrera o clasificación específica
  async getRaceResults(season: string = '2026', round: string = 'last') {
    try {
      const response = await axios.get(`${JOLPICA_BASE_URL}/${season}/${round}/results.json`);
      const races = response.data.MRData?.RaceTable?.Races;
      return races && races.length > 0 ? races[0] : null;
    } catch (error) {
      console.error('Error fetching race results:', error);
      return null;
    }
  },

  // Obtener resultados de clasificación
  async getQualifyingResults(season: string = '2026', round: string = 'last') {
    try {
      const response = await axios.get(`${JOLPICA_BASE_URL}/${season}/${round}/qualifying.json`);
      const races = response.data.MRData?.RaceTable?.Races;
      return races && races.length > 0 ? races[0] : null;
    } catch (error) {
      console.error('Error fetching qualifying results:', error);
      return null;
    }
  },

  // Obtener sesiones en vivo desde OpenF1 (si están disponibles)
  async getLiveSessions() {
    try {
      const response = await axios.get(`${OPENF1_BASE_URL}/sessions?session_key=latest`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching OpenF1 live sessions:', error);
      return [];
    }
  },

  // Obtener posiciones en vivo (OpenF1)
  async getLivePositions(sessionKey: string) {
    try {
      const response = await axios.get(`${OPENF1_BASE_URL}/position?session_key=${sessionKey}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching live positions:', error);
      return [];
    }
  },

  // Obtener intervalos en vivo (OpenF1)
  async getLiveIntervals(sessionKey: string) {
    try {
      const response = await axios.get(`${OPENF1_BASE_URL}/intervals?session_key=${sessionKey}`);
      return response.data || [];
    } catch (error) {
      console.error('Error fetching live intervals:', error);
      return [];
    }
  }
};
