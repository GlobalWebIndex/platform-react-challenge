import { JSX } from "react";
import styles from "./App.module.scss";
import LandingPage from "./pages/landing-page";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import CatBreeds from "./pages/cat-breeds";
import Favourites from "./pages/favourites";
import { FavouritesProvider } from "./contexts/FavouritesProvider";

const App = (): JSX.Element => {
  return (
    <FavouritesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/cat-images" replace />} />
          <Route path="/cat-images/:id?" element={<LandingPage />} />
          <Route path="/cat-breeds" element={<CatBreeds />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route
            path="*"
            element={<div className={styles.notFound}>Not Found</div>}
          />
        </Routes>
      </BrowserRouter>
    </FavouritesProvider>
  );
};

export default App;
