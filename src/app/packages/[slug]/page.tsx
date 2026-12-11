import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { packages } from "@/data/public-content";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return packages.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const plan = packages.find((item) => item.slug === slug);

    return { title: plan?.name ?? "Coaching Package" };
}

export default async function PackageDetailPage({ params }: Props) {
    const { slug } = await params;
    const plan = packages.find((item) => item.slug === slug);

    if (!plan) notFound();

    return (
        <section className="section-padding">
            <div className="mx-auto max-w-[1100px] px-5 md:px-8">
                <Link href="/packages" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary">
                    <ArrowLeft size={16} /> All packages
                </Link>

                <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_0.8fr]">
                    <div>
                        <p className="text-xs font-black tracking-[0.22em] text-primary">
                            {plan.label}
                        </p>
                        <h1 className="mt-4 text-4xl font-black text-foreground sm:text-5xl">
                            {plan.name}
                        </h1>
                        <p className="mt-5 max-w-xl text-base leading-8 text-muted">
                            {plan.description} The exact coaching schedule and inclusions
                            should be confirmed during your initial discussion.
                        </p>

                        <h2 className="mt-10 text-lg font-bold text-foreground">
                            Package inclusions
                        </h2>
                        <div className="mt-6 space-y-5">
                            {plan.features.map((feature) => (
                                <div key={feature} className="flex items-center gap-3">
                                    <CheckCircle2 size={19} className="text-primary" />
                                    <span className="text-sm text-foreground">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <aside className="theme-card h-fit rounded-3xl p-8">
                        <p className="text-xs font-black tracking-[0.2em] text-muted">
                            DEMO PACKAGE PRICE
                        </p>
                        <p className="mt-4 text-5xl font-black text-foreground">
                            ₹{plan.price.toLocaleString("en-IN")}
                        </p>
                        <p className="mt-2 text-sm text-muted">{plan.duration}</p>
                        <div className="my-7 h-px bg-border" />
                        <p className="text-sm leading-7 text-muted">
                            This is a demo package. No payment is collected on this page.
                            Request an assessment to discuss the actual package.
                        </p>
                        <Link
                            href="/assessment"
                            className="mt-7 flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground"
                        >
                            Request Assessment <ArrowUpRight size={17} />
                        </Link>
                    </aside>
                </div>
            </div>
        </section>
    );
}