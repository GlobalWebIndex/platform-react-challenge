import { data as reactRouterData, useNavigate } from "react-router";
import { APP_TITLE } from "~/constants";
import { useCatBreed } from "~/hooks";
import { getBreedsUrl } from "~/utils";
import { BreedImagesGrid } from "../breed-images-grid";
import { Modal } from "../ui";
import { useEffect } from "react";

interface BreedModalProps {
  breedId: string;
}

export function BreedModal({ breedId }: BreedModalProps) {
  const navigate = useNavigate();

  const { data, error } = useCatBreed(breedId);

  useEffect(() => {
    if (!error) {
      return;
    }

    if (500 <= error.status) {
      throw reactRouterData(
        error.statusText ||
          "An error occurred while processing the request. Please try again later.",
        { status: error.status }
      );
    }

    if (400 <= error.status) {
      throw reactRouterData(
        error.statusText || "The requested breed could not be found.",
        { status: error.status }
      );
    }

    throw reactRouterData(error.statusText, { status: error.status });
  }, [error]);

  return (
    data && (
      <>
        <title>{`${APP_TITLE} - Breeds - ${data.name}`}</title>

        <Modal
          size="lg"
          title={data?.name ?? ""} // @note: Keep the title blank for placeholding purposes.
          onClose={() => navigate(getBreedsUrl(), { preventScrollReset: true })}
        >
          <BreedImagesGrid breedId={breedId} />
        </Modal>
      </>
    )
  );
}
