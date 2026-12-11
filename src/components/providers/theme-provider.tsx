"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import type { ThemeMode } from "@/types";
import { THEME_CONFIG } from "@/lib/theme/theme-config";

type ThemeScope = "public" | "client" | "admin";

interface ThemeContextValue {
    theme: ThemeMode;
    setTheme: (theme: ThemeMode) => void;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
    children: ReactNode;
    scope?: ThemeScope;
}

export function ThemeProvider({
    children,
    scope = "public",
}: ThemeProviderProps) {
    const config = THEME_CONFIG[scope];
    const [theme, setThemeState] = useState<ThemeMode>(config.defaultTheme);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem(config.storageKey);

        if (savedTheme === "dark" || savedTheme === "light") {
            setThemeState(savedTheme);
        } else {
            setThemeState(config.defaultTheme);
        }

        setMounted(true);
    }, [config.defaultTheme, config.storageKey]);

    useEffect(() => {
        if (!mounted) return;

        localStorage.setItem(config.storageKey, theme);
        document.documentElement.dataset.theme = theme;
        document.documentElement.classList.toggle("dark", theme === "dark");
        document.documentElement.classList.toggle("light", theme === "light");
    }, [theme, mounted, config.storageKey]);

    const setTheme = useCallback((nextTheme: ThemeMode) => {
        setThemeState(nextTheme);
    }, []);

    const toggleTheme = useCallback(() => {
        setThemeState((current) => (current === "dark" ? "light" : "dark"));
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
            <div
                data-theme={theme}
                className={`theme-root min-h-screen ${theme}`}
                style={{ colorScheme: theme }}
            >
                {children}
            </div>
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }

    return context;
}