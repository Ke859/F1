import { MainLayout } from '../components/Layout/MainLayout';

export function NewsPage() {
  return (
    <MainLayout>
      <div className="space-y-4 px-3 py-4">
        <h2 className="text-heading font-bold text-primary flex items-center gap-2 animate-fade-in">
          <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
            newspaper
          </span>
          Noticias F1
        </h2>

        <div className="card animate-fade-in stagger-1">
          <div className="card__body text-center py-8">
            <div className="w-12 h-12 bg-tertiary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined svg-24 text-muted" aria-hidden="true">
                newspaper
              </span>
            </div>
            <h3 className="text-subheading font-bold text-primary mb-1">Sección en Construcción</h3>
            <p className="text-body-sm text-muted">
              Próximamente noticias de Fórmula 1 con fuentes oficiales.
            </p>
          </div>
        </div>

        <div className="card animate-fade-in stagger-2">
          <div className="card__header">
            <span className="text-caption text-muted">Fuentes Planificadas</span>
          </div>
          <div className="card__body space-y-3">
            <div className="flex items-center gap-3 p-3 bg-tertiary/50 rounded-lg">
              <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                rss_feed
              </span>
              <div className="flex-1 text-left">
                <div className="text-body font-medium text-primary">Formula1.com</div>
                <div className="text-body-sm text-muted">Noticias oficiales y comunicados</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-tertiary/50 rounded-lg">
              <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                gavel
              </span>
              <div className="flex-1 text-left">
                <div className="text-body font-medium text-primary">FIA</div>
                <div className="text-body-sm text-muted">Reglamentos y decisiones oficiales</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-tertiary/50 rounded-lg">
              <span className="material-symbols-outlined svg-20 text-accent-primary" aria-hidden="true">
                sports_motorsports
              </span>
              <div className="flex-1 text-left">
                <div className="text-body font-medium text-primary">Equipos F1</div>
                <div className="text-body-sm text-muted">Anuncios de equipos y pilotos</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card animate-fade-in stagger-3">
          <div className="card__body p-3">
            <div className="live-indicator">
              <span className="live-indicator__dot" aria-hidden="true" />
              Sección disponible próximamente
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}