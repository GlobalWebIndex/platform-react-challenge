import { Button } from "./Button";
import { SpinnerIcon } from "./icons";

interface LoadMoreButtonProps {
  isDisabled?: boolean;
  isLoading?: boolean;
  onClick?: () => void;
}

export function LoadMoreButton({
  isDisabled,
  isLoading,
  onClick,
}: LoadMoreButtonProps) {
  return (
    <Button
      isDisabled={isDisabled}
      onClick={onClick ? () => onClick() : undefined}
      className="self-center inline-flex justify-center items-center min-w-28 min-h-11 px-5 py-3 text-sm rounded-md bg-amber-300 hover:bg-amber-400"
    >
      {isLoading ? (
        <SpinnerIcon className="size-5 animate-spin" />
      ) : (
        <>Load more</>
      )}
    </Button>
  );
}
