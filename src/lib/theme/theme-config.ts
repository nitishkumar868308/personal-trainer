import type { ThemeMode } from "@/types";
import { STORAGE_KEYS } from "@/lib/storage/storage-keys";

export const THEME_CONFIG = {
    public: {
        defaultTheme: "dark" as ThemeMode,
        storageKey: STORAGE_KEYS.themes.public,
    },
    client: {
        defaultTheme: "dark" as ThemeMode,
        storageKey: STORAGE_KEYS.themes.client,
    },
    admin: {
        defaultTheme: "dark" as ThemeMode,
        storageKey: STORAGE_KEYS.themes.admin,
    },
} as const;