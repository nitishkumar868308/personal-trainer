import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

interface PackageCardProps {
    plan: {
        slug: string;
        name: string;
        label: string;
        description: string;
        price: number;
        duration: string;
        featured: boolean;
        features: string[];
    };
}

export default function PackageCard({ plan }: PackageCardProps) {
    return (
        <article
            className={`relative flex h-full flex-col rounded-2xl border p-7 ${plan.featured
                    ? "border-primary bg-surface shadow-[0_0_45px_rgba(199,243,107,0.08)]"
                    : "theme-card"
                }`}
        >
            {plan.featured && (
                <span className="absolute -top-3 right-6 rounded-full bg-primary px-4 py-1.5 text-[10px] font-black tracking-widest text-primary-foreground">
                    POPULAR CHOICE
                </span>
            )}

            <p className="text-[10px] font-black tracking-[0.2em] text-primary">
                {plan.label}
            </p>
            <h3 className="mt-4 text-2xl font-black text-foreground">{plan.name}</h3>
            <p className="mt-3 min-h-12 text-sm leading-6 text-muted">
                {plan.description}
            </p>

            <div className="mt-7 flex items-end gap-2">
                <span className="text-4xl font-black tracking-tight text-foreground">
                    ₹{plan.price.toLocaleString("en-IN")}
                </span>
                <span className="pb-1 text-sm text-muted">/ {plan.duration}</span>
            </div>

            <div className="my-7 h-px bg-border" />

            <p className="text-xs font-black tracking-widest text-foreground">
                WHAT'S INCLUDED
            </p>

            <ul className="mt-5 flex-1 space-y-4">
                {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-muted">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                            <Check size={13} />
                        </span>
                        {feature}
                    </li>
                ))}
            </ul>

            <Link
                href={`/packages/${plan.slug}`}
                className={`mt-8 flex h-12 items-center justify-center gap-2 rounded-full text-sm font-bold transition ${plan.featured
                        ? "bg-primary text-primary-foreground hover:brightness-95"
                        : "border border-border text-foreground hover:border-primary hover:text-primary"
                    }`}
            >
                View Package <ArrowUpRight size={16} />
            </Link>
        </article>
    );
}