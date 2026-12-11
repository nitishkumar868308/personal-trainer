
"use client";

import type { ReactNode } from "react";
import { LoaderCircle, Search } from "lucide-react";

export function AdminCard({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <section className={`rounded-2xl border border-border bg-card p-5 shadow-sm ${className}`}>
            {children}
        </section>
    );
}

export function AdminPageHeader({
    eyebrow,
    title,
    description,
    action,
}: {
    eyebrow?: string;
    title: string;
    description?: string;
    action?: ReactNode;
}) {
    return (
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
                {eyebrow && (
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                        {eyebrow}
                    </p>
                )}
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-2 max-w-2xl text-sm text-muted">{description}</p>
                )}
            </div>
            {action}
        </div>
    );
}

export function AdminButton({
    children,
    onClick,
    variant = "primary",
    type = "button",
    disabled = false,
}: {
    children: ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "danger" | "ghost";
    type?: "button" | "submit";
    disabled?: boolean;
}) {
    const styles = {
        primary: "bg-primary text-white hover:opacity-90",
        secondary: "border border-border bg-surface text-foreground hover:bg-muted/10",
        danger: "bg-red-500/10 text-red-400 hover:bg-red-500/20",
        ghost: "text-muted hover:bg-surface hover:text-foreground",
    };

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]}`}
        >
            {children}
        </button>
    );
}

export function AdminStat({
    label,
    value,
    note,
    icon,
}: {
    label: string;
    value: string | number;
    note?: string;
    icon: ReactNode;
}) {
    return (
        <AdminCard>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-muted">{label}</p>
                    <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">{value}</p>
                    {note && <p className="mt-2 text-xs text-muted">{note}</p>}
                </div>
                <div className="rounded-xl bg-primary/10 p-3 text-primary">{icon}</div>
            </div>
        </AdminCard>
    );
}

export function AdminSearch({
    value,
    onChange,
    placeholder = "Search...",
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) {
    return (
        <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="h-11 w-full rounded-xl border border-border bg-surface pl-10 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary"
            />
        </div>
    );
}

export function AdminStatus({ value }: { value: string }) {
    const color =
        ["active", "successful", "approved", "completed"].includes(value)
            ? "bg-emerald-500/10 text-emerald-400"
            : ["pending", "draft"].includes(value)
                ? "bg-amber-500/10 text-amber-400"
                : "bg-red-500/10 text-red-400";

    return (
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${color}`}>
            {value}
        </span>
    );
}

export function AdminEmpty({ message }: { message: string }) {
    return (
        <div className="rounded-2xl border border-dashed border-border px-5 py-12 text-center">
            <p className="font-semibold text-foreground">Nothing here yet</p>
            <p className="mt-2 text-sm text-muted">{message}</p>
        </div>
    );
}

export function AdminLoading() {
    return (
        <div className="flex min-h-60 items-center justify-center text-primary">
            <LoaderCircle className="h-7 w-7 animate-spin" />
        </div>
    );
}
