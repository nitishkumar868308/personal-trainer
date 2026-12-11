import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/public/page-hero";
import SectionHeading from "@/components/public/section-heading";

export const metadata: Metadata = {
    title: "About the Trainer",
    description: "Learn about the personal training and fitness coaching approach.",
};

export default function AboutPage() {
    return (
        <>
            <PageHero
                eyebrow="ABOUT THE COACHING"
                title="A personal approach to getting stronger."
                description="Understand the philosophy, process and values behind a more individual approach to fitness."
                image="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=2000&q=85"
            />

            <section className="section-padding">
                <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:px-8 lg:grid-cols-2 xl:px-12">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                        <Image
                            src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=1100&q=85"
                            alt="Personal training and strength exercise"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div>
                        <SectionHeading
                            eyebrow="THE PHILOSOPHY"
                            title="Your starting point matters more than someone else's finish line."
                            description="Fitness is personal. A useful training plan should consider your goals, experience, preferences and everyday routine."
                        />

                        <p className="mt-6 text-sm leading-8 text-muted">
                            The focus is on helping each client understand their training,
                            develop consistent habits and work towards realistic goals.
                            Progress is reviewed over time and the approach can be adapted
                            when circumstances change.
                        </p>

                        <div className="mt-8 space-y-5">
                            {[
                                "Respect your individual starting point",
                                "Focus on safe and appropriate exercise technique",
                                "Build consistency rather than chase quick fixes",
                                "Review progress and adjust the training approach",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 size={19} className="shrink-0 text-primary" />
                                    <span className="text-sm font-semibold text-foreground">{item}</span>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/assessment"
                            className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground"
                        >
                            Start a Conversation <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-surface/50">
                <div className="mx-auto max-w-[1200px] px-5 md:px-8">
                    <SectionHeading
                        eyebrow="WHAT MATTERS"
                        title="The principles behind the process."
                        centered
                    />

                    <div className="mt-12 grid gap-5 md:grid-cols-3">
                        {[
                            ["Individuality", "Your plan should reflect your own goals, routine and current ability."],
                            ["Consistency", "Sustainable habits and repeatable routines matter more than quick fixes."],
                            ["Adaptability", "Training can evolve as your needs, schedule and experience change."],
                        ].map(([title, description], index) => (
                            <div key={title} className="theme-card rounded-2xl p-7">
                                <span className="text-sm font-black text-primary">0{index + 1}</span>
                                <h3 className="mt-5 text-xl font-bold text-card-foreground">{title}</h3>
                                <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}