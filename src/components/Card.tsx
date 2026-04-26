import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padded?: boolean;
}

export function Card({ children, padded = true, className = '', ...rest }: CardProps) {
  return (
    <div
      {...rest}
      className={`bg-white border border-ink-200 rounded-xl shadow-soft ${padded ? 'p-5' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
