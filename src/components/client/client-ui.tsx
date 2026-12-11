"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function ClientPageHeader({
    eyebrow,
    title,
    description,
    action,
}: {
    eyebrow: string;
    title: string;
    description: string;
    action?: ReactNode;
}) {
    return (
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                    {eyebrow}
                </p>
                <h1 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                    {title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                    {description}
                </p>
            </div>
            {action}
        </div>
    );
}

export function ClientCard({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <section
            className={`rounded-2xl border border-border bg-surface p-5 sm:p-6 ${className}`}
        >
            {children}
        </section>
    );
}

export function ClientStat({
    label,
    value,
    helper,
    icon,
}: {
    label: string;
    value: string;
    helper: string;
    icon: ReactNode;
}) {
    return (
        <ClientCard>
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-xs font-semibold text-muted">{label}</p>
                    <p className="mt-3 text-3xl font-black tracking-tight text-foreground">
                        {value}
                    </p>
                    <p className="mt-2 text-[11px] text-muted">{helper}</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    {icon}
                </div>
            </div>
        </ClientCard>
    );
}

export function ClientEmptyState({
    title,
    description,
}: {
    title: string;
    description: string;
}) {
    return (
        <div className="rounded-2xl border border-dashed border-border px-5 py-12 text-center">
            <p className="font-bold text-foreground">{title}</p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
                {description}
            </p>
        </div>
    );
}

export function ClientButton({
    children,
    onClick,
    variant = "primary",
    type = "button",
    disabled = false,
}: {
    children: ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "danger";
    type?: "button" | "submit";
    disabled?: boolean;
}) {
    const styles = {
        primary:
            "bg-primary text-primary-foreground hover:brightness-95",
        secondary:
            "border border-border bg-background text-foreground hover:border-primary/60",
        danger:
            "border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/15",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]}`}
        >
            {children}
        </button>
    );
}

export function ClientSectionTitle({
    title,
    subtitle,
    href,
}: {
    title: string;
    subtitle?: string;
    href?: string;
}) {
    return (
        <div className="mb-5 flex items-center justify-between gap-3">
            <div>
                <h2 className="text-lg font-black text-foreground">{title}</h2>
                {subtitle && (
                    <p className="mt-1 text-xs text-muted">{subtitle}</p>
                )}
            </div>
            {href && (
                <a
                    href={href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                >
                    View all <ArrowUpRight size={14} />
                </a>
            )}
        </div>
    );
}