
"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Activity, BarChart3, Bell, CalendarDays, ChevronLeft,
    ChevronRight, ClipboardList, CreditCard, Dumbbell,
    FileText, GalleryVertical, LayoutDashboard, LogOut,
    Menu, Package, Settings, ShieldCheck, Sparkles, UserRound,
    Users, Utensils, X, Globe, Heart, TrendingUp,
} from "lucide-react";
import  ThemeToggle  from "@/components/shared/theme-toggle";
import { STORAGE_KEYS } from "@/lib/storage/storage-keys";
import { removeStorageItem } from "@/lib/storage/local-storage";
import toast from "react-hot-toast";

const navigation = [
    {
        label: "OVERVIEW", items: [
            { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
            { name: "Analytics & Reports", href: "/admin/reports", icon: BarChart3 },
        ]
    },
    {
        label: "CLIENT MANAGEMENT", items: [
            { name: "Clients", href: "/admin/clients", icon: Users },
            { name: "Bookings & Sessions", href: "/admin/bookings", icon: CalendarDays },
            { name: "Packages", href: "/admin/packages", icon: Package },
        ]
    },
    {
        label: "FITNESS PROGRAMS", items: [
            { name: "Workout Plans", href: "/admin/workouts", icon: Dumbbell },
            { name: "Nutrition Plans", href: "/admin/nutrition", icon: Utensils },
            { name: "Progress Tracking", href: "/admin/progress", icon: TrendingUp },
        ]
    },
    {
        label: "BUSINESS", items: [
            { name: "Payments", href: "/admin/payments", icon: CreditCard },
            { name: "Testimonials", href: "/admin/testimonials", icon: Heart },
            { name: "Gallery", href: "/admin/gallery", icon: GalleryVertical },
            { name: "Website Content", href: "/admin/website-content", icon: Globe },
            { name: "Notifications", href: "/admin/notifications", icon: Bell },
        ]
    },
    {
        label: "SYSTEM", items: [
            { name: "Activity Logs", href: "/admin/activity-logs", icon: Activity },
            { name: "My Profile", href: "/admin/profile", icon: UserRound },
            { name: "Settings", href: "/admin/settings", icon: Settings },
        ]
    },
];

export default function AdminShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    function logout() {
        removeStorageItem(STORAGE_KEYS.auth.admin);
        toast.success("Logged out successfully.");
        router.push("/");
    }

    const sidebar = (
        <aside className={`flex h-full flex-col border-r border-border bg-card transition-all ${collapsed ? "w-[84px]" : "w-[270px]"}`}>
            <div className="flex h-[76px] items-center justify-between border-b border-border px-5">
                {!collapsed && (
                    <Link href="/admin" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-black text-white">F</div>
                        <div>
                            <p className="text-sm font-black tracking-wide text-foreground">FORM & FUNCTION</p>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Trainer Studio</p>
                        </div>
                    </Link>
                )}
                <button onClick={() => setCollapsed(!collapsed)} className="hidden rounded-lg p-2 text-muted hover:bg-surface hover:text-foreground lg:block">
                    {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
                <button onClick={() => setMobileOpen(false)} className="text-muted lg:hidden"><X /></button>
            </div>

            <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
                {navigation.map((group) => (
                    <div key={group.label}>
                        {!collapsed && (
                            <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.17em] text-muted">{group.label}</p>
                        )}
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const active = item.href === "/admin"
                                    ? pathname === "/admin"
                                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                                const Icon = item.icon;

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        title={collapsed ? item.name : undefined}
                                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${active ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted hover:bg-surface hover:text-foreground"}`}
                                    >
                                        <Icon size={18} />
                                        {!collapsed && <span>{item.name}</span>}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            <div className="border-t border-border p-3">
                <div className={`mb-3 flex items-center gap-3 rounded-xl bg-surface p-3 ${collapsed ? "justify-center" : ""}`}>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary"><ShieldCheck size={18} /></div>
                    {!collapsed && <div className="min-w-0"><p className="truncate text-sm font-semibold text-foreground">Demo Trainer</p><p className="text-xs text-muted">Administrator</p></div>}
                </div>
                <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-400 hover:bg-red-500/10">
                    <LogOut size={18} /> {!collapsed && "Sign out"}
                </button>
            </div>
        </aside>
    );

    return (
        <div className="theme-root min-h-screen bg-background text-foreground">
            <div className="flex min-h-screen">
                <div className="hidden lg:block">{sidebar}</div>

                {mobileOpen && (
                    <div className="fixed inset-0 z-50 flex lg:hidden">
                        <button className="absolute inset-0 bg-black/70" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />
                        <div className="relative z-10 h-full">{sidebar}</div>
                    </div>
                )}

                <div className="min-w-0 flex-1">
                    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-7">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-muted hover:bg-surface lg:hidden"><Menu /></button>
                            <div>
                                <p className="text-sm font-bold text-foreground">Trainer Workspace</p>
                                <p className="hidden text-xs text-muted sm:block">Manage your fitness business</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Link href="/admin/notifications" className="relative rounded-xl border border-border p-2.5 text-muted hover:text-primary"><Bell size={18} /></Link>
                            <ThemeToggle />
                            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary sm:flex">DT</div>
                        </div>
                    </header>
                    <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-7 lg:p-8">{children}</main>
                    <footer className="border-t border-border px-7 py-5 text-center text-xs text-muted">
                        FORM & FUNCTION · Trainer Studio · Demo environment
                    </footer>
                </div>
            </div>
        </div>
    );
}
