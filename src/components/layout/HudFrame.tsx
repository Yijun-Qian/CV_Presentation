import type { ReactNode } from 'react';

/** 屏幕四角的 HUD 装饰，纯视觉层，不拦截指针事件 */
export function HudFrame(): ReactNode {
  return (
    <div className="hud" aria-hidden="true">
      <span className="hud__corner hud__corner--tl" />
      <span className="hud__corner hud__corner--tr" />
      <span className="hud__corner hud__corner--bl" />
      <span className="hud__corner hud__corner--br" />

      <div className="hud__side hud__side--left">
        <span className="hud__tick" />
        <span>BLUE PROTOCOL</span>
        <span className="hud__sep" />
        <span>NEURAL FIELD ACTIVE</span>
      </div>
    </div>
  );
}
