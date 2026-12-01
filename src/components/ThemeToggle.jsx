import { useSyncExternalStore } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

// The theme lives on <html data-theme>, set before first paint by the inline
// script in index.html. Subscribing to that attribute keeps React in sync
// without a hydration mismatch (the server snapshot is always "dark").
const subscribe = (callback) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const getSnapshot = () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
const getServerSnapshot = () => "dark";

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for this visit.
    }
  };

  const label = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
      <FiSun className="icon-sun" aria-hidden="true" />
      <FiMoon className="icon-moon" aria-hidden="true" />
    </button>
  );
}
