import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("NEON NIGHTS crashed:", error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="min-h-svh flex items-center justify-center bg-void px-4">
        <div className="max-w-sm text-center space-y-4">
          <h1 className="font-display uppercase tracking-wide text-3xl text-bone">Something Broke</h1>
          <p className="text-smoke text-sm leading-relaxed">
            NEON NIGHTS hit an unexpected error. This is usually temporary — try reloading. If it keeps
            happening, the show data feed may be down.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-md bg-crimson px-5 py-2 font-display uppercase tracking-wide text-bone hover:bg-crimson/85 cursor-pointer"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }
}
