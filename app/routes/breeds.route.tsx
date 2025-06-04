import { useSearchParams } from "react-router";
import { APP_TITLE } from "~/constants";
import { BreedModal, BreedsGrid, LayoutHeader, LayoutMain } from "~/components";
import type { Route } from "./+types/breeds.route";

export function meta({}: Route.MetaArgs) {
  return [{ title: `${APP_TITLE} - Breeds` }];
}

export default function CatBreedsRoute() {
  const [searchParams] = useSearchParams();
  const breedId = searchParams.get("id");

  return (
    <>
      <LayoutHeader title="Breeds" />
      <LayoutMain>
        <BreedsGrid />
      </LayoutMain>
      {breedId && <BreedModal breedId={breedId} />}
    </>
  );
}
