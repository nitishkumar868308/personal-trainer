import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/public/page-hero";
import AssessmentForm from "@/components/public/assessment-form";

export const metadata: Metadata = {
    title: "Contact",
    description: "Get in touch to discuss personal training and fitness coaching.",
};

export default function ContactPage() {
    return (
        <>
            <PageHero
                eyebrow="LET'S CONNECT"
                title="Your fitness conversation starts here."
                description="Have a question or want to understand your coaching options? Send an enquiry."
                image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85"
            />

            <section className="section-padding">
                <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-8 lg:grid-cols-[0.7fr_1.3fr] xl:px-12">
                    <div>
                        <p className="text-xs font-black tracking-[0.22em] text-primary">
                            GET IN TOUCH
                        </p>
                        <h2 className="mt-4 text-3xl font-black text-foreground">
                            Let's talk about your goals.
                        </h2>
                        <p className="mt-5 text-sm leading-8 text-muted">
                            Use the enquiry form to share your goals and questions. Contact
                            details below are placeholders and should be updated with the
                            trainer's real business information.
                        </p>

                        <div className="mt-9 space-y-6">
                            <div className="flex gap-4">
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-primary">
                                    <Mail size={19} />
                                </span>
                                <div>
                                    <p className="text-xs font-bold text-muted">EMAIL</p>
                                    <p className="mt-1 text-sm font-semibold text-foreground">
                                        hello@example.com
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-primary">
                                    <Phone size={19} />
                                </span>
                                <div>
                                    <p className="text-xs font-bold text-muted">PHONE</p>
                                    <p className="mt-1 text-sm font-semibold text-foreground">
                                        +91 00000 00000
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-primary">
                                    <MapPin size={19} />
                                </span>
                                <div>
                                    <p className="text-xs font-bold text-muted">LOCATION</p>
                                    <p className="mt-1 text-sm font-semibold text-foreground">
                                        Your City, India
                                    </p>
                                </div>
                            </div>
                        </div>

                        <Link
                            href="/assessment"
                            className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-primary"
                        >
                            Go to free assessment <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    <div className="theme-card rounded-3xl p-6 sm:p-9">
                        <h3 className="text-2xl font-black text-card-foreground">
                            Send an enquiry
                        </h3>
                        <p className="mt-2 text-sm text-muted">
                            Share a few details and your preferred coaching direction.
                        </p>
                        <div className="mt-8">
                            <AssessmentForm />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}