'use client';

import React from 'react';

interface State {
  hasError: boolean;
}

/**
 * Keeps the configurator usable when WebGL is unavailable or a 3D asset fails to load:
 * only the preview area shows a message, the options panel and price keep working.
 */
export class SceneErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn('3D preview unavailable:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-[#1c1c22] p-6 text-center">
          <p className="max-w-xs text-sm text-neutral-300">
            The 3D preview could not be loaded in this browser. You can still configure your desk and
            see the price in the panel.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
