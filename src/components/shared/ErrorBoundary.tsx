import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
          <div className="max-w-md w-full text-center space-y-6 p-8 bg-white shadow-sm border border-slate-100">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-slate-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                Oups ! Quelque chose s'est mal passé
              </h1>
              <p className="text-slate-600">
                Nous sommes désolés pour ce désagrément. Une erreur inattendue est survenue.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => window.location.reload()}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-sm hover:bg-slate-800 transition-all text-sm font-medium"
              >
                <RotateCcw className="w-4 h-4" />
                Réessayer
              </button>
              <a
                href="/"
                className="flex-1 flex items-center justify-center gap-2 bg-white text-slate-900 border border-slate-200 px-6 py-3 rounded-sm hover:bg-slate-50 transition-all text-sm font-medium"
              >
                <Home className="w-4 h-4" />
                Accueil
              </a>
            </div>

            {import.meta.env.DEV && (
              <div className="mt-8 text-left">
                <p className="text-xs font-mono text-red-500 bg-red-50 p-4 rounded overflow-auto max-h-40">
                  {this.state.error?.toString()}
                </p>
              </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
