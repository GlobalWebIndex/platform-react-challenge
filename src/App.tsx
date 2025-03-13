import { JSX, lazy, Suspense, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useGetFavourites } from "./hooks/useGetFavourites";
import { Navbar } from "./components/Navbar";
import MyModal from "./components/MyModal";
import { NavbarMenu } from "./components/NavbarMenu";
import PageLoader from "./components/PageLoader";
import { ErrorFallback } from "./components/ErrorFallback";
import { ErrorBoundary } from "react-error-boundary";
import { useCheckEnvFile } from "./hooks/useCheckEnvFile";
import { hasRestrictionsInAPI } from "./utils/helpers";

const LandingPage = lazy(() => import("./pages/landing-page"));
const CatBreeds = lazy(() => import("./pages/cat-breeds"));
const Favourites = lazy(() => import("./pages/favourites"));
const NotFound = lazy(() => import("./components/NotFound"));

const App = (): JSX.Element => {
  const [openMenu, setOpenMenu] = useState(false);

  useGetFavourites();

  useCheckEnvFile();
  return (
    <>
      <BrowserRouter>
        <div className="AppContent" aria-hidden={openMenu}>
          <Navbar openMenu={() => setOpenMenu(true)} />
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route
                  path="/"
                  element={<Navigate to="/cat-images" replace />}
                />
                <Route path="/cat-images/:id?" element={<LandingPage />} />
                <Route path="/cat-breeds/:id?" element={<CatBreeds />} />
                {!hasRestrictionsInAPI() && (
                  <Route path="/favourites/:id?" element={<Favourites />} />
                )}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </div>
        {openMenu && (
          <MyModal closeModal={() => setOpenMenu(false)}>
            <NavbarMenu closeModal={() => setOpenMenu(false)} />
          </MyModal>
        )}
      </BrowserRouter>
    </>
  );
};

export default App;
