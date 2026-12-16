import { MainLayout } from '../components/Layout/MainLayout';
import { Settings } from 'lucide-react';

export function ConfiguracionPage() {
  return (
    <MainLayout>
      <div className="max-w-full px-3 py-4 text-center">
        <div className="bg-[#18181f] border border-slate-800 rounded-2xl p-6 text-center">
          <Settings className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-3">Ajustes</h2>
          <p className="text-slate-400 text-sm">
            Configuración de la aplicación
          </p>
        </div>
      </div>
    </MainLayout>
  );
}