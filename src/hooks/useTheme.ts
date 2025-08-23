import React from "react";

function useTheme() {
  const [theme, setTheme] = React.useState(() => localStorage.getItem("tokify_theme") || "dark");
  React.useEffect(() => {
    const root = document.documentElement;
    theme === "dark" ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("tokify_theme", theme);
  }, [theme]);
  return { theme, setTheme };
}
export default useTheme;