import { Button as RadixButton } from "@radix-ui/themes";

type ButtonProps = React.ComponentPropsWithoutRef<typeof RadixButton> & {
  icon?: React.ReactNode;
  children?: React.ReactNode;
};

export const Button: React.FC<ButtonProps> = ({ icon, children, ...props }) => (
  <RadixButton {...props}>
    {icon && (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          marginRight: children ? 8 : 0,
        }}
      >
        {icon}
      </span>
    )}
    {children}
  </RadixButton>
);
