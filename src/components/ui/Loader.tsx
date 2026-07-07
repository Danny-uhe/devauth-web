import { cn } from '../../lib/utils';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: 'size-4 border-2',
  md: 'size-6 border-[3px]',
  lg: 'size-8 border-4',
};

export default function Loader({ size = 'md', className }: LoaderProps) {
  return (
    <div
      className={cn(
        'animate-spin rounded-full border-slate-700 border-t-indigo-500',
        sizes[size],
        className,
      )}
    />
  );
}