
"use client";

export function getStorageItem<T>(
    key: string,
    fallback: T
): T {
    if (typeof window === "undefined") {
        return fallback;
    }

    try {
        const value = localStorage.getItem(key);

        if (!value) return fallback;

        return JSON.parse(value) as T;
    } catch (error) {
        console.error(`Storage read error: ${key}`, error);
        return fallback;
    }
}

export function setStorageItem<T>(
    key: string,
    value: T
): boolean {
    if (typeof window === "undefined") {
        return false;
    }

    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`Storage write error: ${key}`, error);
        return false;
    }
}

export function removeStorageItem(key: string): void {
    if (typeof window === "undefined") return;

    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error(`Storage remove error: ${key}`, error);
    }
}
