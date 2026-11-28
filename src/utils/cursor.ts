/**
 * 3D 悬停时的全局光标反馈。
 * 用 body class 控制，避免与按钮 / 链接自身的 cursor 样式冲突。
 */
export function setSceneHoverCursor(active: boolean): void {
  if (typeof document === 'undefined') return;
  document.body.classList.toggle('is-hovering-3d', active);
}
