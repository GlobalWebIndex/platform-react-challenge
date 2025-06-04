interface LayoutHeaderProps {
  title: string;
}

export function LayoutHeader({ title }: LayoutHeaderProps) {
  return (
    <header className="px-6 py-8 border-b border-gray-300 bg-gray-200">
      <h1 className="text-2xl">{title}</h1>
    </header>
  );
}
