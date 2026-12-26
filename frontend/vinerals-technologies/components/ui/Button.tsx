import React from 'react';
import Link from 'next/link';
import NewTabNote from '@/components/shared/NewTabNote';
import { cn } from '@/lib/utils';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      children,
      href,
      onClick,
      disabled = false,
      loading = false,
      icon,
      iconPosition = 'right',
      className,
      type = 'button',
    },
    ref
  ) => {
    const variants = {
      // Forest block, the main action.
      primary:
        'bg-primary-700 text-[var(--cream)] border border-primary-800 ' +
        'hover:bg-primary-800',
      // Hairline outline, the second action.
      secondary:
        'bg-transparent text-primary-700 border border-primary-700 ' +
        'hover:bg-primary-700 hover:text-[var(--cream)]',
      // Pure text — the "read more" link button.
      ghost:
        'bg-transparent text-primary-700 border border-transparent ' +
        'hover:text-secondary-600',
      // Ochre block — high-attention accent (rare use).
      accent:
        'bg-accent-400 text-primary-900 border border-accent-500 ' +
        'hover:bg-accent-300',
    };

    const sizes = {
      sm: 'px-4 py-2 text-[0.95rem]',
      md: 'px-6 py-3 text-base',
      lg: 'px-6 py-3.5 text-lg sm:px-8',
    };

    const baseStyles =
      'inline-flex items-center justify-center gap-2.5 rounded-none ' +
      'font-body font-medium leading-tight ' +
      'transition-colors duration-200 ' +
      'disabled:opacity-50 disabled:cursor-not-allowed';

    const buttonClasses = cn(
      baseStyles,
      variants[variant],
      sizes[size],
      className
    );

    const content = (
      <>
        {icon && iconPosition === 'left' && <span className="inline-flex">{icon}</span>}
        {loading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            En cours…
          </span>
        ) : (
          children
        )}
        {icon && iconPosition === 'right' && !loading && (
          <span className="inline-flex">
            {icon}
          </span>
        )}
      </>
    );

    if (href && !disabled && /^https?:/.test(href)) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          className={cn('group', buttonClasses)}
          ref={ref as never}
        >
          {content}
          <NewTabNote />
        </a>
      );
    }

    if (href && !disabled) {
      return (
        <Link href={href} onClick={onClick} className={cn('group', buttonClasses)} ref={ref as never}>
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref as never}
        type={type}
        onClick={onClick}
        disabled={disabled || loading}
        className={cn('group', buttonClasses)}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
