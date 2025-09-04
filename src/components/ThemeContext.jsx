import { createContext, useState } from "react";

// Create context
export const ThemeContext = createContext();

// Create provider component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light"); // default theme = light

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
