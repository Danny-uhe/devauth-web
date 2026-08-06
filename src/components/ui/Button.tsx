import { type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';
import Loader from './Loader';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'btn-shimmer text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:brightness-110',
  outline:
    'border border-slate-700 bg-transparent text-slate-300 hover:border-indigo-500/60 hover:bg-indigo-500/8 hover:text-white',
  ghost:
    'bg-transparent text-slate-400 hover:bg-slate-800/60 hover:text-white',
  danger:
    'bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-500/20',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9  px-3.5 text-[13px] rounded-lg',
  md: 'h-11 px-5   text-sm     rounded-xl',
  lg: 'h-12 px-6   text-sm     rounded-xl',
};

export default function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  loadingText = 'Loading...',
  disabled = false,
  fullWidth = false,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={loading || disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:ring-offset-1 focus:ring-offset-transparent',
        'active:scale-[0.97]',
        'disabled:cursor-not-allowed disabled:opacity-55',
        variantStyles[variant],
        sizeStyles[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <>
          <Loader size='sm' />
          <span>{loadingText}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
