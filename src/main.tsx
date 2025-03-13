import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/global.scss";
import { FavouritesProvider } from "./contexts/FavouritesProvider";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallback } from "./components/ErrorFallback";
import { BrowserRouter } from "react-router-dom";

const app = document.getElementById("app");

if (!app) {
  console.error("No root element found with id 'app'");
} else {
  createRoot(app).render(
    <StrictMode>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <FavouritesProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </FavouritesProvider>
      </ErrorBoundary>
    </StrictMode>
  );
}
