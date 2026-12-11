"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";
import { ThemeProvider, useTheme } from "@/components/providers/theme-provider";
import { initializeDatabase } from "@/lib/storage/database";

function AppToaster() {
    const { theme } = useTheme();

    return (
        <Toaster
            position="top-right"
            toastOptions={{
                duration: 3500,
                style:
                    theme === "dark"
                        ? {
                            background: "#20252b",
                            color: "#f6f3ee",
                            border: "1px solid #343b3e",
                            borderRadius: "12px",
                        }
                        : {
                            background: "#ffffff",
                            color: "#252a30",
                            border: "1px solid #deddd5",
                            borderRadius: "12px",
                        },
            }}
        />
    );
}

export default function AppProviders({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();

    const scope = pathname.startsWith("/admin")
        ? "admin"
        : pathname.startsWith("/client")
            ? "client"
            : "public";

    useEffect(() => {
        initializeDatabase();
    }, []);

    return (
        <ThemeProvider scope={scope}>
            {children}
            <AppToaster />
        </ThemeProvider>
    );
}