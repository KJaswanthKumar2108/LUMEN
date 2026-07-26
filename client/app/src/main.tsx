import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";

import { AppProviders } from "@/providers/AppProviders";
import { AppRouter } from "@/router";
import "@/styles/global.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders>
      <HashRouter>
        <AppRouter />
      </HashRouter>
    </AppProviders>
  </StrictMode>,
);