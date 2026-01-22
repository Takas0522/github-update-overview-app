import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className, onClick, ...props }: CardProps) {
  const baseClasses =
    'rounded-lg border border-gray-800 bg-gray-900 shadow-sm transition-shadow hover:shadow-md hover:shadow-black/50';
  const clickableClasses = onClick ? 'cursor-pointer' : '';

  return (
    <div className={cn(baseClasses, clickableClasses, className)} onClick={onClick} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('p-6 pb-3', className)}>{children}</div>;
}

export function CardContent({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('p-6 pt-0', className)}>{children}</div>;
}

export function CardFooter({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('p-6 pt-3', className)}>{children}</div>;
}
