import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card = ({ children, className = '', onClick }: CardProps) => {
  return (
    <div
      className={`bg-white rounded-lg p-4 shadow-sm border ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
