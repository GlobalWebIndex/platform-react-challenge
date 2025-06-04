interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => (
  <div
    className={`relative rounded-md overflow-hidden shadow-sm ${
      className ?? ""
    }`}
  >
    {children}
  </div>
);
