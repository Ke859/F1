import { MainLayout } from '../components/Layout/MainLayout';
import { Newspaper } from 'lucide-react';

export function NewsPage() {
  return (
    <MainLayout>
      <div className="max-w-full px-3 py-4 text-center">
        <Newspaper className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <h2 className="text-white font-bold text-lg">Sección en Construcción</h2>
        <p className="text-slate-400 text-sm mt-2">Próximamente noticias de F1.</p>
      </div>
    </MainLayout>
  );
}
