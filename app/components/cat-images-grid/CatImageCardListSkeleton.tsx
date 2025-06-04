import { CardSkeleton } from "../ui";

export const CatImageCardListSkeleton = ({ length }: { length?: number }) => (
  <>
    {new Array(length && 0 < length ? length : 10).fill(0).map((_, i) => (
      <CardSkeleton key={i}>
        <div className="aspect-4/3"></div>
      </CardSkeleton>
    ))}
  </>
);
