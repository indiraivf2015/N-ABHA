"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface NightModeContextType {
  isDark: boolean;
  toggleNightMode: () => void;
}

const NightModeContext = createContext<NightModeContextType>({ isDark: false, toggleNightMode: () => {} });

export const NightModeProvider = ({ children }: { children: ReactNode }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("indira-night-mode");
    if (stored !== null) {
      setIsDark(stored === "true");
    } else {
      const hour = new Date().getHours();
      setIsDark(hour >= 22 || hour < 6);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("indira-night-mode", String(isDark));
  }, [isDark]);

  const toggleNightMode = () => setIsDark((p) => !p);

  return (
    <NightModeContext.Provider value={{ isDark, toggleNightMode }}>
      {children}
    </NightModeContext.Provider>
  );
};

export const useNightMode = () => useContext(NightModeContext);