import { ReactNode } from 'react';

interface InfoItemProps {
  label: string;
  value: ReactNode;
}

export const InfoItem = ({ label, value }: InfoItemProps) => {
  return (
    <div>
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="mt-1 text-gray-900">{value}</dd>
    </div>
  );
};
