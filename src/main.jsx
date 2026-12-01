import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/sections.css";
import App from "./App";

const container = document.getElementById("root");
// Production HTML is prerendered (see scripts/prerender.mjs), so hydrate it.
if (container.hasChildNodes()) hydrateRoot(container, <App />);
else createRoot(container).render(<App />);
