import { Card } from "./Card";

interface CardSkeletonProps {
  children: React.ReactNode;
}

export const CardSkeleton = ({ children }: CardSkeletonProps) => (
  <Card className="flex flex-col animate-pulse bg-gray-200">{children}</Card>
);
