import { NavigationMenu } from "../navigation-menu";

interface LayoutTopbarProps {
  className?: string;
}

export function LayoutTopbar({ className }: LayoutTopbarProps) {
  return (
    <div
      className={`flex items-center text-white bg-neutral-800 border-b border-neutral-900 ${
        className ?? ""
      }`}
    >
      <NavigationMenu />
    </div>
  );
}
