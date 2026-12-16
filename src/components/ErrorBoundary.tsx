import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error to console (can also log to error reporting service)
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Fallback UI - show a nice error message instead of black screen
      return (
        <div className="app-shell">
          <header className="app-header">
            <div className="flex items-center justify-between w-full max-w-[600px] mx-auto">
              <div className="flex items-center gap-2">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2" stroke="var(--accent-primary)" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="var(--accent-primary)" strokeWidth="3" />
                </svg>
                <span className="text-heading font-bold text-primary">F1 Widget</span>
              </div>
            </div>
          </header>
          <main className="app-main app-main--with-nav flex items-center justify-center">
            <div className="card animate-fade-in" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
              <div className="card__body py-8">
                <div className="w-16 h-16 bg-tertiary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined svg-24 text-muted" aria-hidden="true">
                    error_outline
                  </span>
                </div>
                <h3 className="text-subheading font-bold text-primary mb-2">Error inesperado</h3>
                <p className="text-body-sm text-muted mb-4">
                  Ha ocurrido un error al cargar la aplicación.
                </p>
                <button
                  onClick={() => window.location.reload()}
                  className="btn btn--primary btn--sm"
                >
                  Recargar
                </button>
                {this.state.error && (
                  <details className="mt-4 text-left">
                    <summary className="text-caption text-muted cursor-pointer hover:text-primary">
                      Ver detalles
                    </summary>
                    <pre className="text-micro text-secondary mt-2 whitespace-pre-wrap">
                      {this.state.error.message}
                    </pre>
                  </details>
                )}
              </div>
            </div>
          </main>
        </div>
      );
    }

    return this.props.children;
  }
}