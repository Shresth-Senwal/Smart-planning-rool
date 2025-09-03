/*
  ErrorBoundary Component
  Purpose: Catches and displays errors in the React component tree.
*/
import React from "react";

/**
 * ErrorBoundary component for catching errors in the React tree.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // TODO: Log error to monitoring service
    // console.error(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
          <h1 className="text-4xl font-bold mb-4">Something went wrong.</h1>
          <a href="/" className="text-blue-600 underline">Return to Dashboard</a>
        </main>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
