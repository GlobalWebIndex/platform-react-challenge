interface IconButtonProps {
  icon: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
}

export const IconButton = ({
  icon,
  onClick,
  className = '',
}: IconButtonProps) => (
  <button
    onClick={onClick}
    className={`p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow ${className}`}
  >
    {icon}
  </button>
);
