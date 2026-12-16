import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { CalendarPage } from './pages/CalendarPage';
import { DriversPage } from './pages/DriversPage';
import { ConstructorsPage } from './pages/ConstructorsPage';
import { ResultsPage } from './pages/ResultsPage';
import { LiveTrackingPage } from './pages/LiveTrackingPage';
import { NewsPage } from './pages/NewsPage';
import { ConfiguracionPage } from './pages/ConfiguracionPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/calendario" element={<CalendarPage />} />
        <Route path="/pilotos" element={<DriversPage />} />
        <Route path="/constructores" element={<ConstructorsPage />} />
        <Route path="/resultados" element={<ResultsPage />} />
        <Route path="/en-vivo" element={<LiveTrackingPage />} />
        <Route path="/noticias" element={<NewsPage />} />
        <Route path="/configuracion" element={<ConfiguracionPage />} />
        <Route path="*" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}