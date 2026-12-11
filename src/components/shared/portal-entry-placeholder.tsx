"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Dumbbell, LogOut, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import {
    getCurrentSession,
    getCurrentUser,
    logoutUser,
} from "@/lib/auth/auth-service";
import type { UserRole } from "@/types";

export default function PortalEntryPlaceholder({
    role,
}: {
    role: UserRole;
}) {
    const router = useRouter();
    const [name, setName] = useState("");
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const session = getCurrentSession();
        const user = getCurrentUser();

        if (!session || !user || session.role !== role || user.role !== role) {
            router.replace("/");
            return;
        }

        setName(user.fullName);
        setChecking(false);
    }, [role, router]);

    function handleLogout() {
        logoutUser();
        toast.success("You have been logged out.");
        router.replace("/");
    }

    if (checking) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
                <div className="text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
                    <p className="mt-4 text-sm text-muted">Checking your account...</p>
                </div>
            </main>
        );
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-background px-5 py-12 text-foreground">
            <div className="w-full max-w-xl rounded-[28px] border border-border bg-surface p-8 text-center shadow-2xl sm:p-12">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    {role === "admin" ? (
                        <ShieldCheck size={30} />
                    ) : (
                        <Dumbbell size={30} />
                    )}
                </div>

                <p className="mt-7 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                    FORM & FUNCTION
                </p>

                <h1 className="mt-3 text-3xl font-black tracking-tight">
                    Welcome, {name}.
                </h1>

                <p className="mt-4 text-sm leading-7 text-muted">
                    Your {role === "admin" ? "trainer admin" : "personal fitness"}{" "}
                    portal entry is working. The complete{" "}
                    {role === "admin" ? "Admin Panel" : "Client Dashboard"}{" "}
                    will be added in the next implementation step.
                </p>

                <div className="mt-8 rounded-2xl border border-border bg-background p-4">
                    <p className="text-xs font-bold text-foreground">
                        Authentication successful
                    </p>
                    <p className="mt-1 text-xs text-muted">
                        Signed in as {role}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-bold text-foreground transition hover:border-primary hover:text-primary"
                >
                    <LogOut size={16} />
                    Logout
                </button>
            </div>
        </main>
    );
}