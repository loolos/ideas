import type { ButtonHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from 'react';
import './ui.css';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

interface AppShellProps {
  title: ReactNode;
  /** Buttons shown at the right of the title bar. */
  actions?: ReactNode;
  /** Hide the back link (the hub uses this). */
  hideBack?: boolean;
  children: ReactNode;
}

/** Page frame with a title bar and a link back to the hub. */
export function AppShell({ title, actions, hideBack, children }: AppShellProps) {
  return (
    <div className="ui-shell">
      <header className="ui-shell__bar">
        {!hideBack && (
          <a className="ui-shell__back" href={import.meta.env.BASE_URL} aria-label="Back to all ideas">
            ←
          </a>
        )}
        <h1 className="ui-shell__title">{title}</h1>
        {actions && <div className="ui-shell__actions">{actions}</div>}
      </header>
      <main className="ui-shell__main">{children}</main>
    </div>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'ghost' | 'danger';
}

export function Button({ variant = 'default', className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={cx('ui-btn', variant !== 'default' && `ui-btn--${variant}`, className)} {...rest} />;
}

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('ui-card', className)} {...rest} />;
}

interface StackProps extends HTMLAttributes<HTMLDivElement> {
  row?: boolean;
  gap?: number;
}

export function Stack({ row, gap = 12, className, style, ...rest }: StackProps) {
  const merged: CSSProperties = { gap, ...style };
  return <div className={cx('ui-stack', row && 'ui-stack--row', className)} style={merged} {...rest} />;
}
