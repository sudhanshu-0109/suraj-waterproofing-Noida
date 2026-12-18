import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const rootEl = document.getElementById("root")!;
const hasPrerenderedMarkup =
  rootEl.hasChildNodes() && rootEl.innerHTML.trim() !== "<!--SSR_OUTLET-->";
const currentPath = typeof window !== "undefined" ? window.location.pathname : "/";

if (hasPrerenderedMarkup) {
  hydrateRoot(
    rootEl,
    <StrictMode>
      <App pathname={currentPath} />
    </StrictMode>
  );
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <App pathname={currentPath} />
    </StrictMode>
  );
}
