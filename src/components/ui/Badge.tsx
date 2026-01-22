import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'sky' | 'emerald' | 'violet' | 'rose';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variantClasses = {
    default: 'bg-gray-100 text-gray-800 border-gray-300',
    sky: 'bg-sky-100 text-sky-800 border-sky-300',
    emerald: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    violet: 'bg-violet-100 text-violet-800 border-violet-300',
    rose: 'bg-rose-100 text-rose-800 border-rose-300',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
