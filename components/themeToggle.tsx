"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const htmlElement = document.documentElement;
    const dark = storedTheme === "dark-mode";

    htmlElement.classList.remove("light-mode", "dark-mode");
    htmlElement.classList.add(dark ? "dark-mode" : "light-mode");

    // Sync after mount from external storage (allowed via queueMicrotask)
    queueMicrotask(() => {
      setIsDarkMode(dark);
      setHydrated(true);
    });
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    const htmlElement = document.documentElement;
    htmlElement.classList.remove("light-mode", "dark-mode");
    htmlElement.classList.add(newDarkMode ? "dark-mode" : "light-mode");
    localStorage.setItem("theme", newDarkMode ? "dark-mode" : "light-mode");
  };

  return (
    <button
      onClick={toggleTheme}
      className={`btn btn-tertiary btn-icon border-none shadow-none toggle-mode relative theme-toggle`}
      aria-hidden={!hydrated}
    >
      <i className="material-symbols-outlined">{isDarkMode ? "dark_mode" : "light_mode"}</i>
    </button>
  );
}
