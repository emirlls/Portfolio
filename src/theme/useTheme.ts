import { useCallback, useEffect, useState } from "react";
import { writeStorage } from "../lib/storage";

export type Theme = "light" | "dark";

const STORAGE_KEY = "portfolio-theme";

/** The inline script in index.html sets the first theme before paint. */
function currentTheme(): Theme {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(currentTheme);

    useEffect(() => {
        const root = document.documentElement;
        root.dataset.theme = theme;

        const background = getComputedStyle(root).getPropertyValue("--color-bg").trim();
        document.querySelector('meta[name="theme-color"]')?.setAttribute("content", background);
    }, [theme]);

    const toggleTheme = useCallback(() => {
        const next: Theme = theme === "dark" ? "light" : "dark";
        writeStorage(STORAGE_KEY, next);
        setTheme(next);
    }, [theme]);

    return { theme, toggleTheme };
}
