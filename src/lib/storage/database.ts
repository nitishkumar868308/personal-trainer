
"use client";

import type { AppDatabase } from "@/types";
import { seedData } from "@/data/seed-data";
import { getStorageItem, setStorageItem } from "./local-storage";
import { STORAGE_KEYS } from "./storage-keys";

export function initializeDatabase(): AppDatabase {
    const existing = getStorageItem<AppDatabase | null>(
        STORAGE_KEYS.database,
        null
    );

    if (existing) {
        return existing;
    }

    setStorageItem(STORAGE_KEYS.database, seedData);

    return seedData;
}

export function getDatabase(): AppDatabase {
    return getStorageItem<AppDatabase>(
        STORAGE_KEYS.database,
        seedData
    );
}

export function saveDatabase(database: AppDatabase): boolean {
    return setStorageItem(STORAGE_KEYS.database, database);
}

export function resetDatabase(): AppDatabase {
    setStorageItem(STORAGE_KEYS.database, seedData);
    return seedData;
}
