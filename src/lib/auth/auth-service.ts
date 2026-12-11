"use client";

import type { AppDatabase, User } from "@/types";
import { getDatabase, saveDatabase } from "@/lib/storage/database";
import {
    getStorageItem,
    removeStorageItem,
    setStorageItem,
} from "@/lib/storage/local-storage";
import { STORAGE_KEYS } from "@/lib/storage/storage-keys";

export type AuthSession = {
    userId: string;
    email: string;
    role: "admin" | "client";
    createdAt: string;
};

type StoredCredential = {
    userId: string;
    salt: string;
    passwordHash: string;
};

type CredentialStore = Record<string, StoredCredential>;

export type RegisterInput = {
    fullName: string;
    email: string;
    phone: string;
    password: string;
};

function normalizeEmail(email: string) {
    return email.trim().toLowerCase();
}

function createId(prefix: string) {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return `${prefix}-${crypto.randomUUID()}`;
    }

    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

async function hashPassword(password: string, salt: string) {
    if (!globalThis.crypto?.subtle) {
        throw new Error(
            "Secure password hashing available nahi hai. Localhost ya HTTPS par application open karein."
        );
    }

    const data = new TextEncoder().encode(`${salt}:${password}`);
    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
}

function createSalt() {
    const bytes = crypto.getRandomValues(new Uint8Array(16));

    return Array.from(bytes)
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
}

async function saveCredential(userId: string, password: string) {
    const credentials = getStorageItem<CredentialStore>(
        STORAGE_KEYS.auth.credentials,
        {}
    );

    const salt = createSalt();
    const passwordHash = await hashPassword(password, salt);

    credentials[userId] = {
        userId,
        salt,
        passwordHash,
    };

    if (!setStorageItem(STORAGE_KEYS.auth.credentials, credentials)) {
        throw new Error("Password details save nahi ho paaye.");
    }
}

/**
 * Demo accounts ke credentials first run par create karta hai.
 * Existing users aur existing credentials ko overwrite nahi karta.
 */
export async function ensureDemoCredentials() {
    const database = getDatabase();

    const demoAccounts = [
        {
            email: "admin@trainer.demo",
            password: "Admin@123",
        },
        {
            email: "alex@example.demo",
            password: "Client@123",
        },
        {
            email: "jordan@example.demo",
            password: "Client@123",
        },
    ];

    const credentials = getStorageItem<CredentialStore>(
        STORAGE_KEYS.auth.credentials,
        {}
    );

    for (const account of demoAccounts) {
        const user = database.users.find(
            (item) => normalizeEmail(item.email) === account.email
        );

        if (user && !credentials[user.id]) {
            await saveCredential(user.id, account.password);
        }
    }
}

export async function loginUser(email: string, password: string) {
    await ensureDemoCredentials();

    const database = getDatabase();
    const normalizedEmail = normalizeEmail(email);

    const user = database.users.find(
        (item) => normalizeEmail(item.email) === normalizedEmail
    );

    if (!user) {
        throw new Error("Is email se koi account nahi mila.");
    }

    if (user.status !== "active") {
        throw new Error("Aapka account active nahi hai. Trainer se contact karein.");
    }

    const credentials = getStorageItem<CredentialStore>(
        STORAGE_KEYS.auth.credentials,
        {}
    );

    const credential = credentials[user.id];

    if (!credential) {
        throw new Error("Login credentials nahi mile. Dobara register karein.");
    }

    const enteredHash = await hashPassword(password, credential.salt);

    if (enteredHash !== credential.passwordHash) {
        throw new Error("Email ya password galat hai.");
    }

    const session: AuthSession = {
        userId: user.id,
        email: user.email,
        role: user.role,
        createdAt: new Date().toISOString(),
    };

    if (!setStorageItem(STORAGE_KEYS.auth.session, session)) {
        throw new Error("Login session save nahi ho paaya.");
    }

    return user;
}

export async function registerClient(input: RegisterInput) {
    const database = getDatabase();
    const normalizedEmail = normalizeEmail(input.email);

    const existingUser = database.users.find(
        (user) => normalizeEmail(user.email) === normalizedEmail
    );

    if (existingUser) {
        throw new Error("Is email se account pehle se registered hai.");
    }

    const newUser: User = {
        id: createId("client"),
        fullName: input.fullName.trim(),
        email: normalizedEmail,
        phone: input.phone.trim(),
        role: "client",
        status: "active",
        fitnessGoal: "General Fitness",
        preferredTime: "Flexible",
        joinedAt: new Date().toISOString(),
    };

    const updatedDatabase: AppDatabase = {
        ...database,
        users: [...database.users, newUser],
        activityLogs: [
            ...database.activityLogs,
            {
                id: createId("activity"),
                action: "Client Registered",
                description: `${newUser.fullName} registered a new client account.`,
                userId: newUser.id,
                createdAt: new Date().toISOString(),
            },
        ],
    };

    if (!saveDatabase(updatedDatabase)) {
        throw new Error("Registration details save nahi ho paaye.");
    }

    try {
        await saveCredential(newUser.id, input.password);
    } catch (error) {
        // Credential save fail hone par incomplete account ko remove karo.
        saveDatabase({
            ...updatedDatabase,
            users: updatedDatabase.users.filter(
                (user) => user.id !== newUser.id
            ),
            activityLogs: updatedDatabase.activityLogs.filter(
                (log) => log.userId !== newUser.id
            ),
        });

        throw error;
    }

    const session: AuthSession = {
        userId: newUser.id,
        email: newUser.email,
        role: "client",
        createdAt: new Date().toISOString(),
    };

    if (!setStorageItem(STORAGE_KEYS.auth.session, session)) {
        throw new Error(
            "Account create ho gaya, lekin session save nahi hua. Login form se sign in karein."
        );
    }

    return newUser;
}

export function getCurrentSession(): AuthSession | null {
    return getStorageItem<AuthSession | null>(
        STORAGE_KEYS.auth.session,
        null
    );
}

export function getCurrentUser(): User | null {
    const session = getCurrentSession();

    if (!session) return null;

    const database = getDatabase();

    return (
        database.users.find(
            (user) => user.id === session.userId
        ) ?? null
    );
}

export function logoutUser() {
    removeStorageItem(STORAGE_KEYS.auth.session);
}