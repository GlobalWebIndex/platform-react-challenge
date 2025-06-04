interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  isDisabled?: boolean;
  onClick?: (ev: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  title?: string;
}

export const Button = ({
  children,
  className,
  isDisabled,
  onClick,
  title,
}: ButtonProps) => (
  <button
    aria-disabled={!!isDisabled}
    disabled={!!isDisabled}
    className={className}
    title={title}
    onClick={onClick}
  >
    {children}
  </button>
);
