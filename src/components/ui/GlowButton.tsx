import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cx } from '@/utils/format';

interface GlowButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  className?: string;
  icon?: ReactNode;
  /** 站内路由（react-router Link） */
  to?: string;
  /** 外部链接 / mailto / 文件链接 */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  disabled?: boolean;
}

/** 蓝色辉光按钮：站内跳转、外链、普通按钮三种形态 */
export function GlowButton({
  children,
  variant = 'primary',
  className,
  icon,
  to,
  href,
  onClick,
  disabled = false,
}: GlowButtonProps): ReactNode {
  const classes = cx('glow-button', `glow-button--${variant}`, className);
  const content = (
    <>
      <span className="glow-button__label">{children}</span>
      {icon ? <span className="glow-button__icon">{icon}</span> : null}
    </>
  );

  if (to) {
    return (
      <Link className={classes} to={to} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href !== undefined) {
    const isExternal = href.startsWith('http');
    return (
      <a
        className={classes}
        href={href}
        onClick={onClick}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noreferrer noopener' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
}
