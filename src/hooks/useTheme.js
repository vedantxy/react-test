import { useState, useEffect } from "react";
import { getTheme, setTheme as saveTheme } from "../utils/storage";

export function useTheme() {
    const [theme, setThemeState] = useState(getTheme);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        saveTheme(theme);
    }, [theme]);

    const toggleTheme = () => setThemeState((t) => (t === "dark" ? "light" : "dark"));

    return { theme, toggleTheme };
}
