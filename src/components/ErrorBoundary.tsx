import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="desk-backdrop min-h-screen flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl bg-[#FFFDF5] border border-[#7DD3FC] p-6 shadow-lg space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">Something went wrong</h2>
            <p className="text-xs font-mono-stamp text-[#334155] break-words bg-[#FEF9C3] p-3 rounded-lg border border-[#7DD3FC]/60">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl bg-[#0284C7] text-white text-sm font-semibold cursor-pointer hover:bg-[#0369A1]"
            >
              Reload Notebook
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
