// app/context/ThemeContext.tsx
import React, { createContext, useContext, useState, useCallback } from "react";

export const lightTheme = {
  background: "#d3d6e0",
  text: "#000000",
  primary: "#7c3aed",
  secondary: "#EAEAEA",
  card: "#F8F9FA",
  border: "#D1D5DB",
  accent: "#6d28d9",
  statusOnline: "#22c55e",
  statusOffline: "#ef4444",
};

export const darkTheme = {
  background: "#0f172a",
  text: "#f1f5f9",
  primary: "#7c3aed",
  secondary: "#1e293b",
  card: "#334155",
  border: "#475569",
};

const ThemeContext = createContext<any>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState(darkTheme); // Default: dark theme

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === darkTheme ? lightTheme : darkTheme));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
