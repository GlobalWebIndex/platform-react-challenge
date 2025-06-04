import { FavouritesGrid, LayoutHeader, LayoutMain } from "~/components";
import { APP_TITLE } from "~/constants";
import type { Route } from "./+types/favourites.route";
import { useFavouritesContext } from "~/contexts";

export function meta({}: Route.MetaArgs) {
  return [{ title: `${APP_TITLE} - Favourites` }];
}

export default function FavouritesRoute() {
  const { total } = useFavouritesContext();

  return (
    <>
      <LayoutHeader
        title={`Favourites${undefined === total ? "" : ` (${total})`}`}
      />
      <LayoutMain>
        <FavouritesGrid />
      </LayoutMain>
    </>
  );
}
