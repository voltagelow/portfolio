import React, { useEffect, useMemo, useState } from "react";
import * as Icon from "react-feather";
import "./App.scss";
import About from "./pages/About";
import BlogDetails from "./pages/BlogDetails";
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Notfound from "./pages/Notfound";
import Portfolios from "./pages/Portfolios";
import Resumes from "./pages/Resumes";
import ThemeContext from "./components/ThemeContext";
import { RouterProvider } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";

function App() {
  const [lightMode, setLightMode] = useState(false); // Made it true if you want to load your site light mode primary

  useEffect(() => {
    document.body.classList.toggle("light", lightMode);
  }, [lightMode]);

  const handleMode = () => setLightMode((current) => !current);

  const router = useMemo(() => createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/about", element: <About /> },
    { path: "/resume", element: <Resumes /> },
    { path: "/portfolios", element: <Portfolios /> },
    { path: "/blogs", element: <Blogs /> },
    { path: "/blogs/:id/:title", element: <BlogDetails /> },
    { path: "/contact", element: <Contact /> },
    { path: "*", element: <Notfound /> },
  ]), []);

  return (
    <>
      <div className="light-mode">
        <span className="icon">
          <Icon.Sun />
        </span>
        <button
          className={
            lightMode ? "light-mode-switch active" : "light-mode-switch"
          }
          type="button"
          onClick={handleMode}
          aria-label={`Switch to ${lightMode ? "dark" : "light"} mode`}
          aria-pressed={lightMode}
        />
      </div>
      <ThemeContext.Provider value={lightMode}>
        <RouterProvider router={router} />
      </ThemeContext.Provider>
    </>
  );
}

export default App;
