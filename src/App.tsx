import { JSX, lazy } from "react";
import styles from "./App.module.scss";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useGetFavourites } from "./hooks/useGetFavourites";

const LandingPage = lazy(() => import("./pages/landing-page"));
const CatBreeds = lazy(() => import("./pages/cat-breeds"));
const Favourites = lazy(() => import("./pages/favourites"));

const App = (): JSX.Element => {
  useGetFavourites();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/cat-images" replace />} />
        <Route path="/cat-images/:id?" element={<LandingPage />} />
        <Route path="/cat-breeds/:id?" element={<CatBreeds />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route
          path="*"
          element={<div className={styles.notFound}>Not Found</div>}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
