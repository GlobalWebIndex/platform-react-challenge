import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/global.scss";
import { FavouritesProvider } from "./contexts/FavouritesProvider";

createRoot(document.getElementById("app")!).render(
  // <StrictMode>
  <FavouritesProvider>
    <App />
  </FavouritesProvider>
  // </StrictMode>
);
