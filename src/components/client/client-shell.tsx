"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    UserRound,
    Dumbbell,
    Utensils,
    ChartNoAxesCombined,
    CalendarDays,
    Package,
    Receipt,
    Bell,
    Menu,
    X,
    LogOut,
    ChevronRight,
    Dumbbell as BrandIcon,
} from "lucide-react";
import toast from "react-hot-toast";
import ThemeToggle from "@/components/shared/theme-toggle";
import {
    getCurrentSession,
    getCurrentUser,
    logoutUser,
} from "@/lib/auth/auth-service";
import type { User } from "@/types";

const navigation = [
    { label: "Overview", href: "/client", icon: LayoutDashboard },
    { label: "My Profile", href: "/client/profile", icon: UserRound },
    { label: "Workout Plans", href: "/client/workouts", icon: Dumbbell },
    { label: "Nutrition", href: "/client/nutrition", icon: Utensils },
    { label: "My Progress", href: "/client/progress", icon: ChartNoAxesCombined },
    { label: "Sessions", href: "/client/sessions", icon: CalendarDays },
    { label: "My Packages", href: "/client/packages", icon: Package },
    { label: "Payments", href: "/client/payments", icon: Receipt },
    { label: "Notifications", href: "/client/notifications", icon: Bell },
];

export default function ClientShell({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();

    const [user, setUser] = useState<User | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const session = getCurrentSession();
        const currentUser = getCurrentUser();

        if (
            !session ||
            !currentUser ||
            session.role !== "client" ||
            currentUser.role !== "client"
        ) {
            router.replace("/");
            return;
        }

        setUser(currentUser);
        setChecking(false);
    }, [router]);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    function handleLogout() {
        logoutUser();
        toast.success("You have been logged out.");
        router.replace("/");
    }

    const sidebarContent = (
        <>
            <Link href="/" className="flex items-center gap-3 px-6 py-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <BrandIcon size={21} />
                </span>
                <span>
                    <span className="block text-xs font-black tracking-[0.15em] text-foreground">
                        FORM & FUNCTION
                    </span>
                    <span className="mt-1 block text-[9px] font-semibold tracking-[0.2em] text-muted">
                        CLIENT PORTAL
                    </span>
                </span>
            </Link>

            <div className="mx-4 mb-4 rounded-2xl border border-border bg-surface p-3">
                <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">
                        {user?.fullName.charAt(0).toUpperCase() || "C"}
                    </span>
                    <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-foreground">
                            {user?.fullName || "Client"}
                        </p>
                        <p className="mt-1 text-[10px] text-muted">
                            Fitness Member
                        </p>
                    </div>
                </div>
            </div>

            <p className="px-6 pb-3 pt-2 text-[9px] font-black uppercase tracking-[0.2em] text-muted">
                Workspace
            </p>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3">
                {navigation.map((item) => {
                    const active =
                        item.href === "/client"
                            ? pathname === "/client"
                            : pathname === item.href ||
                            pathname.startsWith(`${item.href}/`);

                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition ${active
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted hover:bg-surface hover:text-foreground"
                                }`}
                        >
                            <Icon size={17} />
                            <span>{item.label}</span>
                            {active && (
                                <ChevronRight size={15} className="ml-auto" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-border p-4">
                <Link
                    href="/"
                    className="mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-muted transition hover:bg-surface hover:text-foreground"
                >
                    <BrandIcon size={16} />
                    Visit Website
                </Link>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-red-400 transition hover:bg-red-500/10"
                >
                    <LogOut size={16} />
                    Logout
                </button>
            </div>
        </>
    );

    if (checking) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <div className="h-9 w-9 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-[265px] flex-col border-r border-border bg-background lg:flex">
                {sidebarContent}
            </aside>

            {mobileOpen && (
                <div className="fixed inset-0 z-[70] lg:hidden">
                    <button
                        type="button"
                        aria-label="Close navigation"
                        className="absolute inset-0 bg-black/65"
                        onClick={() => setMobileOpen(false)}
                    />
                    <aside className="absolute inset-y-0 left-0 flex w-[290px] max-w-[85vw] flex-col border-r border-border bg-background shadow-2xl">
                        <div className="flex items-center justify-end px-4 pt-4">
                            <button
                                type="button"
                                onClick={() => setMobileOpen(false)}
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        {sidebarContent}
                    </aside>
                </div>
            )}

            <div className="min-h-screen lg:pl-[265px]">
                <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-7">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground lg:hidden"
                            aria-label="Open navigation"
                        >
                            <Menu size={19} />
                        </button>

                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                                Member Workspace
                            </p>
                            <p className="mt-1 text-sm font-bold text-foreground">
                                Welcome{user ? `, ${user.fullName.split(" ")[0]}` : ""}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-black text-primary-foreground sm:flex">
                            {user?.fullName.charAt(0).toUpperCase() || "C"}
                        </div>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9 xl:px-10">
                    {children}
                </main>
            </div>
        </div>
    );
}