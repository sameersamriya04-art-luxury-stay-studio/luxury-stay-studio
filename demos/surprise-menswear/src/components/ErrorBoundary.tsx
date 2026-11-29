import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  fallback: ReactNode;
  children: ReactNode;
  /** Label used in the console message */
  name?: string;
}

/**
 * Contains a failure to one part of the page. Without this, an error such as a
 * graphics card refusing to start WebGL would unmount the whole site.
 */
export default class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn(`[${this.props.name ?? "section"}] fell back after an error:`, error.message, info.componentStack?.split("\n")[1]?.trim());
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
