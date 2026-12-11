"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Menu,
    X,
    ArrowUpRight,
    LogIn,
    LogOut,
    LayoutDashboard,
    UserRound,
} from "lucide-react";
import toast from "react-hot-toast";
import ThemeToggle from "@/components/shared/theme-toggle";
import AuthModal from "@/components/public/auth-modal";
import {
    getCurrentSession,
    getCurrentUser,
    logoutUser,
    type AuthSession,
} from "@/lib/auth/auth-service";
import type { User } from "@/types";

const navigation = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Packages", href: "/packages" },
    { label: "Transformations", href: "/transformations" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
    const pathname = usePathname();
    const router = useRouter();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const [session, setSession] = useState<AuthSession | null>(null);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [accountMenuOpen, setAccountMenuOpen] = useState(false);

    useEffect(() => {
        const savedSession = getCurrentSession();

        setSession(savedSession);
        setCurrentUser(savedSession ? getCurrentUser() : null);
    }, []);

    const dashboardPath =
        session?.role === "admin" ? "/admin" : "/client";

    function handleAuthenticated(user: User) {
        const updatedSession = getCurrentSession();

        setSession(updatedSession);
        setCurrentUser(user);
        setAuthOpen(false);
        setMobileOpen(false);
        setAccountMenuOpen(false);

        router.push(user.role === "admin" ? "/admin" : "/client");
    }

    function handleLogout() {
        logoutUser();

        setSession(null);
        setCurrentUser(null);
        setAccountMenuOpen(false);
        setMobileOpen(false);

        toast.success("You have been logged out.");
        router.push("/");
    }

    const accountControls = (
        <div className="relative">
            {session && currentUser ? (
                <>
                    <button
                        type="button"
                        onClick={() =>
                            setAccountMenuOpen((open) => !open)
                        }
                        className="flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-3 text-sm font-bold text-foreground transition hover:border-primary/50"
                    >
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-black text-primary-foreground">
                            {currentUser.fullName.charAt(0).toUpperCase()}
                        </span>
                        <span className="hidden max-w-[110px] truncate sm:block">
                            {currentUser.fullName.split(" ")[0]}
                        </span>
                    </button>

                    {accountMenuOpen && (
                        <div className="absolute right-0 top-[calc(100%+12px)] z-[60] w-60 rounded-2xl border border-border bg-background p-2 shadow-2xl">
                            <div className="border-b border-border px-3 py-3">
                                <p className="truncate text-sm font-bold text-foreground">
                                    {currentUser.fullName}
                                </p>
                                <p className="mt-1 truncate text-xs text-muted">
                                    {currentUser.email}
                                </p>
                                <span className="mt-2 inline-flex rounded-full bg-primary/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-primary">
                                    {currentUser.role}
                                </span>
                            </div>

                            <Link
                                href={dashboardPath}
                                onClick={() => setAccountMenuOpen(false)}
                                className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-foreground transition hover:bg-surface"
                            >
                                <LayoutDashboard size={17} />
                                My Dashboard
                            </Link>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                            >
                                <LogOut size={17} />
                                Logout
                            </button>
                        </div>
                    )}
                </>
            ) : (
                <button
                    type="button"
                    onClick={() => setAuthOpen(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-bold text-foreground transition hover:border-primary hover:text-primary"
                >
                    <LogIn size={16} />
                    Login
                </button>
            )}
        </div>
    );

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
                <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 md:px-8 xl:px-12">
                    <Link
                        href="/"
                        className="flex items-center gap-3"
                        onClick={() => setAccountMenuOpen(false)}
                    >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-black text-primary-foreground">
                            F
                        </span>

                        <span className="leading-tight">
                            <span className="block text-sm font-black tracking-[0.16em] text-foreground">
                                FORM & FUNCTION
                            </span>
                            <span className="mt-1 block text-[9px] font-semibold tracking-[0.25em] text-muted">
                                PERSONAL TRAINING
                            </span>
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-7 lg:flex">
                        {navigation.map((item) => {
                            const active =
                                pathname === item.href ||
                                (item.href !== "/" &&
                                    pathname.startsWith(item.href));

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`text-[13px] font-semibold transition ${active
                                            ? "text-primary"
                                            : "text-muted hover:text-foreground"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="hidden items-center gap-3 lg:flex">
                        <ThemeToggle />
                        {accountControls}

                        <Link
                            href="/assessment"
                            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:brightness-95"
                        >
                            Free Assessment
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <div className="flex items-center gap-2 lg:hidden">
                        <ThemeToggle />

                        <button
                            type="button"
                            onClick={() => setMobileOpen((open) => !open)}
                            aria-label={
                                mobileOpen ? "Close menu" : "Open menu"
                            }
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground"
                        >
                            {mobileOpen ? (
                                <X size={21} />
                            ) : (
                                <Menu size={21} />
                            )}
                        </button>
                    </div>
                </div>

                {mobileOpen && (
                    <div className="border-t border-border bg-background px-5 py-5 lg:hidden">
                        <nav className="flex flex-col gap-1">
                            {navigation.map((item) => {
                                const active =
                                    pathname === item.href ||
                                    (item.href !== "/" &&
                                        pathname.startsWith(item.href));

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => {
                                            setMobileOpen(false);
                                            setAccountMenuOpen(false);
                                        }}
                                        className={`rounded-xl px-4 py-3 text-sm font-semibold ${active
                                                ? "bg-surface text-primary"
                                                : "text-foreground hover:bg-surface"
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}

                            <div className="mt-3">
                                {session && currentUser ? (
                                    <div className="space-y-2">
                                        <Link
                                            href={dashboardPath}
                                            onClick={() =>
                                                setMobileOpen(false)
                                            }
                                            className="flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-bold text-foreground"
                                        >
                                            <LayoutDashboard size={16} />
                                            My Dashboard
                                        </Link>

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="flex w-full items-center justify-center gap-2 rounded-full border border-red-500/30 px-5 py-3 text-sm font-bold text-red-400"
                                        >
                                            <LogOut size={16} />
                                            Logout
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMobileOpen(false);
                                            setAuthOpen(true);
                                        }}
                                        className="flex w-full items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-bold text-foreground"
                                    >
                                        <LogIn size={16} />
                                        Login / Register
                                    </button>
                                )}
                            </div>

                            <Link
                                href="/assessment"
                                onClick={() => setMobileOpen(false)}
                                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
                            >
                                Book Free Assessment
                                <ArrowUpRight size={16} />
                            </Link>
                        </nav>
                    </div>
                )}
            </header>

            <AuthModal
                open={authOpen}
                onClose={() => setAuthOpen(false)}
                onAuthenticated={handleAuthenticated}
            />

            {accountMenuOpen && (
                <button
                    type="button"
                    aria-label="Close account menu"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setAccountMenuOpen(false)}
                />
            )}
        </>
    );
}