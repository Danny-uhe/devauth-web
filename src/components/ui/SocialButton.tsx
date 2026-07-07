import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface SocialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label?: string;
}

export default function SocialButton({ icon, label, className, ...props }: SocialButtonProps) {
  return (
    <button
      type='button'
      className={cn(
        'flex items-center justify-center gap-2 rounded-xl border border-slate-700',
        'bg-slate-900 px-4 py-2.5 text-sm text-slate-300',
        'transition hover:border-indigo-500/60 hover:bg-slate-800 hover:text-white',
        'focus:outline-none focus:ring-2 focus:ring-indigo-500/40',
        className,
      )}
      {...props}
    >
      {icon}
      {label && <span>{label}</span>}
    </button>
  );
}
