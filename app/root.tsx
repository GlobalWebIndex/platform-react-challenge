import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Link,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { ToastContainer } from "react-toastify";
import type { Route } from "./+types/root";
import {
  BreedsContextProvider,
  FavouritesContextProvider,
  RandomImagesContextProvider,
} from "./components/providers";
import { LayoutTopbar } from "./components";
import { APP_DESCRIPTION } from "./constants";
import { isDataWithResponseInit } from "./utils";

import("./app.css");

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://api.thecatapi.com" },
  { rel: "preconnect", href: "https://cdn2.thecatapi.com" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={APP_DESCRIPTION} />
        <Meta />
        <Links />
      </head>
      <body className="bg-gray-100">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (isDataWithResponseInit(error)) {
    message = error.init?.status ? `${error.init.status}` : "Error";
    details = error.data;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <>
      <LayoutTopbar className="z-1 fixed top-0 left-0 right-0 h-16 px-6" />
      <div className="px-6 py-16 min-h-svh flex justify-center items-center">
        <div className="max-w-120 flex flex-col gap-4 text-lg text-center text-gray-600">
          <p className="text-5xl text-gray-300 font-semibold">{message}</p>
          <p>{details}</p>
          <p>
            Return to{" "}
            <Link
              to="/"
              className="underline text-amber-500 hover:text-amber-600"
            >
              home
            </Link>{" "}
            page
          </p>
        </div>
      </div>
    </>
  );
}

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <FavouritesContextProvider>
        <RandomImagesContextProvider>
          <BreedsContextProvider>
            <Outlet />
            <ToastContainer />
          </BreedsContextProvider>
        </RandomImagesContextProvider>
      </FavouritesContextProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
