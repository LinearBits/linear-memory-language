import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@linearbits/sdk/ui';

interface Props {
  readonly label: string;
  readonly children: ReactNode;
}

interface State {
  readonly failed: boolean;
}

export class MemoryRouteBoundary extends Component<Props, State> {
  override state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled via inline recovery UI below.
  }

  override render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div
        role="alert"
        className="mx-auto my-8 flex max-w-md flex-col items-start gap-3 rounded-lg border border-border-overlay bg-overlay p-5 text-sm text-text"
      >
        <p className="font-semibold">Could not load {this.props.label}.</p>
        <p className="text-foreground-light">
          A network error or recent update interrupted loading this page. Try again or reload.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => this.setState({ failed: false })}
          >
            Try again
          </Button>
          <Button variant="quiet" size="sm" onClick={() => window.location.reload()}>
            Reload page
          </Button>
        </div>
      </div>
    );
  }
}
