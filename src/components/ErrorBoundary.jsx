import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('QUARDS runtime error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          role="alert"
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '32px',
            background: 'var(--carbon, #08080a)',
            color: 'var(--bone, #f2f1ed)',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '460px' }}>
            <p className="label" style={{ marginBottom: 12 }}>
              QUARDS // RECOVERY
            </p>
            <h1 style={{ margin: '0 0 12px', fontSize: '1.75rem', fontWeight: 500 }}>
              Something went wrong.
            </h1>
            <p style={{ margin: '0 0 24px', color: 'var(--titanium, #8b8983)' }}>
              An unexpected rendering error occurred. Reload the page to restore the application.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
