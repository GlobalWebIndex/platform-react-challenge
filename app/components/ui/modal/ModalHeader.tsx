interface ModalHeaderProps {
  title: string;
}

export const ModalHeader = ({ title }: ModalHeaderProps) => (
  <div className="flex flex-wrap items-center min-h-18 pr-16 pl-6 py-6 border-b border-gray-300 bg-gray-200">
    {title}
  </div>
);
