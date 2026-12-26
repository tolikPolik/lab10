import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import App from "./App";
import "./styles/variables.css";
// The same React app also works as a standalone offline HTML file.
const Router =
  window.location.protocol === "file:" || window.__FLOWER_OFFLINE__
    ? HashRouter
    : BrowserRouter;
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <CartProvider>
        <App />
      </CartProvider>
    </Router>
  </React.StrictMode>,
);
