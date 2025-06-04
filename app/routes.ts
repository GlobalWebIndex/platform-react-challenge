import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("layouts/routes.layout.tsx", [
    index("routes/home.route.tsx"),
    route("breeds", "routes/breeds.route.tsx"),
    route("favourites", "routes/favourites.route.tsx"),
  ]),
] satisfies RouteConfig;
