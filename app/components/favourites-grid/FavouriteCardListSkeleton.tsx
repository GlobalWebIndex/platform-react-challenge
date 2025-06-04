import { CardSkeleton } from "../ui";

export const FavouriteCardListSkeleton = ({ length }: { length?: number }) => (
  <>
    {new Array(length && 0 < length ? length : 10).fill(0).map((_, i) => (
      <CardSkeleton key={i}>
        <div className="aspect-16/9"></div>
        <div className="min-h-15 bg-white"></div>
      </CardSkeleton>
    ))}
  </>
);
