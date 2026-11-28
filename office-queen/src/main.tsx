import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, HashRouter, MemoryRouter } from "react-router-dom";
import App from "./App";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/home.css";
import "./styles/collection.css";
import "./styles/product.css";

// VITE_HASH_ROUTER=1 builds a version that works on static hosts without rewrites (previews).
// VITE_MEMORY_ROUTER=1 keeps routing inside the page (for embedded previews).
const Router = import.meta.env.VITE_MEMORY_ROUTER ? MemoryRouter : import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router basename={import.meta.env.VITE_HASH_ROUTER || import.meta.env.VITE_MEMORY_ROUTER ? undefined : import.meta.env.BASE_URL}>
      <App />
    </Router>
  </React.StrictMode>
);
