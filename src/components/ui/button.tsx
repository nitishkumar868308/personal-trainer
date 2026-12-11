
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
    children: ReactNode;
    href?: string;
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    className?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    onClick?: () => void;
};

const variants = {
    primary:
        "bg-lime text-obsidian hover:bg-white",
    secondary:
        "bg-obsidian text-white hover:bg-sage",
    outline:
        "border border-brand-border text-brand-text hover:border-obsidian",
    ghost:
        "text-brand-text hover:bg-black/5",
};

const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
};

export function Button({
    children,
    href,
    variant = "primary",
    size = "md",
    className,
    type = "button",
    disabled = false,
    onClick,
}: ButtonProps) {
    const classes = cn(
        "inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-colors duration-200",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
    );

    if (href) {
        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={classes}
        >
            {children}
        </button>
    );
}
