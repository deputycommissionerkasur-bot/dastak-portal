import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { ComplaintProvider } from "./contexts/ComplaintContext";
import { LanguageProvider } from "./contexts/LanguageContext";

import AppRouter from "./router";

import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
).render(
  <React.StrictMode>
    <LanguageProvider>
      <ComplaintProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </ComplaintProvider>
    </LanguageProvider>
  </React.StrictMode>
);