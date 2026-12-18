/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { LANDING_PAGES } from "./data/landingPages";
import { buildAbsoluteUrl, getPageMeta } from "./data/seo";
import { SITE } from "./data/site";

export function render(pathname = "/", siteUrl = ""): string {
  return renderToString(
    <StrictMode>
      <App pathname={pathname} siteUrl={siteUrl} />
    </StrictMode>
  );
}

export { buildAbsoluteUrl, getPageMeta, LANDING_PAGES, SITE };
