import { useMemo } from "react";
import { matchPath, Link, useLocation } from "react-router";
import { getBreedsUrl, getFavouritesUrl } from "~/utils";

export function NavigationMenu() {
  const location = useLocation();

  const menuItems = useMemo(
    () => [
      {
        to: "/",
        title: "Home",
        isActive: !!matchPath(location.pathname, "/"),
      },
      {
        to: getBreedsUrl(),
        title: "Breeds",
        isActive: !!matchPath(location.pathname, getBreedsUrl()),
      },
      {
        to: getFavouritesUrl(),
        title: "Favourites",
        isActive: !!matchPath(location.pathname, getFavouritesUrl()),
      },
    ],
    [location]
  );

  return (
    <nav>
      <menu className="inline-flex text-sm font-medium">
        {menuItems.map(({ to, title, isActive }, i) => (
          <li key={i}>
            <Link
              to={to}
              className={`inline-block px-4 py-2 rounded-md${
                isActive ? " bg-black" : ""
              }`}
            >
              {title}
            </Link>
          </li>
        ))}
      </menu>
    </nav>
  );
}
