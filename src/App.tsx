import { JSX, lazy, useState } from "react";
import styles from "./App.module.scss";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useGetFavourites } from "./hooks/useGetFavourites";
import { Navbar } from "./components/Navbar";
import MyModal from "./components/MyModal";
import { NavbarMenu } from "./components/NavbarMenu";

const LandingPage = lazy(() => import("./pages/landing-page"));
const CatBreeds = lazy(() => import("./pages/cat-breeds"));
const Favourites = lazy(() => import("./pages/favourites"));

const App = (): JSX.Element => {
  const [openMenu, setOpenMenu] = useState(false);
  useGetFavourites();

  return (
    <>
      <BrowserRouter>
        <Navbar openMenu={() => setOpenMenu(true)} />
        <Routes>
          <Route path="/" element={<Navigate to="/cat-images" replace />} />
          <Route path="/cat-images/:id?" element={<LandingPage />} />
          <Route path="/cat-breeds/:id?" element={<CatBreeds />} />
          <Route path="/favourites/:id?" element={<Favourites />} />
          <Route
            path="*"
            element={<div className={styles.notFound}>Not Found</div>}
          />
        </Routes>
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
