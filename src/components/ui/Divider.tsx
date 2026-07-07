import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface DividerProps {
  children?: ReactNode;
  text?: string;
  className?: string;
}

export default function Divider({ children, text, className }: DividerProps) {
  const label = children ?? text ?? 'or';
  return (
    <div className={cn('flex items-center gap-4', className)}>
      <div className='h-px flex-1 bg-slate-700' />
      <span className='text-xs text-slate-400'>{label}</span>
      <div className='h-px flex-1 bg-slate-700' />
    </div>
  );
}
