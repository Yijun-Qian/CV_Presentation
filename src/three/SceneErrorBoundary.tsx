/**
 * 3D 场景错误边界
 * ------------------------------------------------------------
 * 当 WebGL / 后期处理初始化失败时，降级为纯 CSS 背景，
 * 保证 2D 内容与交互仍然可用。
 */
import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface SceneErrorBoundaryProps {
  children: ReactNode;
}

interface SceneErrorBoundaryState {
  hasError: boolean;
}

export class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  state: SceneErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.warn('[3D] 场景初始化失败，已降级为 CSS 背景：', error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return <div className="scene-fallback" aria-hidden="true" />;
    }
    return this.props.children;
  }
}
