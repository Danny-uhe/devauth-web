import { type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export default function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'w-full rounded-2xl border border-slate-800 bg-slate-900 shadow-xl',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
