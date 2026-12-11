import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import PageHero from "@/components/public/page-hero";
import SectionHeading from "@/components/public/section-heading";
import { faqs } from "@/data/public-content";

export const metadata: Metadata = {
    title: "Frequently Asked Questions",
    description: "Answers to common questions about personal training and fitness coaching.",
};

export default function FAQsPage() {
    return (
        <>
            <PageHero
                eyebrow="GOOD TO KNOW"
                title="Questions before you begin?"
                description="Find answers to common questions about training, coaching and getting started."
                image="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=2000&q=85"
            />

            <section className="section-padding">
                <div className="mx-auto max-w-[950px] px-5 md:px-8">
                    <SectionHeading
                        eyebrow="FREQUENTLY ASKED QUESTIONS"
                        title="A few things you might want to know."
                        description="If you have another question, you can get in touch or request a free assessment."
                    />

                    <div className="mt-12 space-y-4">
                        {faqs.map((faq, index) => (
                            <details
                                key={faq.question}
                                className="group theme-card rounded-2xl p-6 open:border-primary/60"
                            >
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                                    <span className="flex items-center gap-4">
                                        <span className="text-xs font-black text-primary">
                                            0{index + 1}
                                        </span>
                                        <span className="text-sm font-bold text-card-foreground sm:text-base">
                                            {faq.question}
                                        </span>
                                    </span>
                                    <Plus
                                        size={20}
                                        className="shrink-0 text-muted transition group-open:rotate-45 group-open:text-primary"
                                    />
                                </summary>
                                <p className="ml-9 mt-5 max-w-3xl text-sm leading-8 text-muted">
                                    {faq.answer}
                                </p>
                            </details>
                        ))}
                    </div>

                    <div className="mt-12 rounded-2xl bg-surface p-8 text-center">
                        <h2 className="text-2xl font-black text-foreground">
                            Still have a question?
                        </h2>
                        <p className="mt-3 text-sm text-muted">
                            Start a conversation about your fitness goals.
                        </p>
                        <Link
                            href="/contact"
                            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary"
                        >
                            Contact the trainer <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}