interface LayoutMainProps {
  children: React.ReactNode;
}

export function LayoutMain({ children }: LayoutMainProps) {
  return <main className="p-6">{children}</main>;
}
