import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { services } from "@/data/public-content";
import CtaSection from "@/components/public/cta-section";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = services.find((item) => item.slug === slug);

    return {
        title: service?.title ?? "Fitness Service",
        description: service?.shortDescription,
    };
}

export default async function ServiceDetailPage({ params }: Props) {
    const { slug } = await params;
    const service = services.find((item) => item.slug === slug);

    if (!service) notFound();

    return (
        <>
            <section className="relative isolate min-h-[440px] overflow-hidden bg-[#111418] text-white">
                <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#111418]/95 via-[#111418]/75 to-[#111418]/40" />
                <div className="relative mx-auto flex min-h-[440px] max-w-[1440px] flex-col justify-center px-5 py-20 md:px-8 xl:px-12">
                    <Link href="/services" className="mb-10 inline-flex items-center gap-2 text-sm text-white/70 hover:text-primary">
                        <ArrowLeft size={16} /> All services
                    </Link>
                    <p className="text-xs font-black tracking-[0.24em] text-primary">
                        SERVICE {service.number}
                    </p>
                    <h1 className="mt-5 max-w-3xl text-5xl font-black leading-tight sm:text-6xl">
                        {service.title}
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">
                        {service.description}
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="mx-auto grid max-w-[1200px] gap-14 px-5 md:px-8 lg:grid-cols-[1fr_0.8fr]">
                    <div>
                        <p className="text-xs font-black tracking-[0.22em] text-primary">
                            THE APPROACH
                        </p>
                        <h2 className="mt-4 text-3xl font-black text-foreground">
                            What this coaching can include
                        </h2>
                        <p className="mt-5 text-sm leading-8 text-muted">
                            Your programme will be discussed and adjusted according to your
                            goals, experience and preferences. The points below are examples
                            of the coaching structure.
                        </p>

                        <div className="mt-8 space-y-5">
                            {service.points.map((point) => (
                                <div key={point} className="flex items-center gap-3">
                                    <CheckCircle2 className="shrink-0 text-primary" size={20} />
                                    <span className="text-sm font-semibold text-foreground">{point}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="theme-card rounded-3xl p-8">
                        <p className="text-xs font-black tracking-[0.2em] text-primary">
                            READY TO GET STARTED?
                        </p>
                        <h3 className="mt-4 text-2xl font-black text-card-foreground">
                            Let&apos;s discuss your goals.
                        </h3>
                        <p className="mt-4 text-sm leading-7 text-muted">
                            Start with a free assessment request. You can discuss your
                            expectations and understand whether this service is right for you.
                        </p>
                        <Link
                            href="/assessment"
                            className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground"
                        >
                            Request an Assessment <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            <CtaSection />
        </>
    );
}