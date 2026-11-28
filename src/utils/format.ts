/** 轻量 className 组合工具，避免额外依赖 */
export function cx(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(' ');
}

/** 数字补零：6 -> "06" */
export function pad(value: number, length = 2): string {
  return String(value).padStart(length, '0');
}

/** 限制在区间内 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
