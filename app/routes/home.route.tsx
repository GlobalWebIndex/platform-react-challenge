import { useNavigate, useSearchParams } from "react-router";
import { APP_TITLE } from "~/constants";
import { CatImagesGrid, CatImageModal, LayoutMain } from "~/components";
import type { Route } from "./+types/home.route";

export function meta({}: Route.MetaArgs) {
  return [{ title: APP_TITLE }];
}

export default function CatImagesRoute() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const imageId = searchParams.get("id");

  return (
    <>
      <LayoutMain>
        <CatImagesGrid />
      </LayoutMain>
      {imageId && (
        <CatImageModal
          imageId={imageId}
          onClose={() => navigate("/", { preventScrollReset: true })}
        />
      )}
    </>
  );
}
