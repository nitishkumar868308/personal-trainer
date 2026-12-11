import type { Metadata } from "next";
import { CheckCircle2, ClipboardCheck, Target, MessageCircle } from "lucide-react";
import PageHero from "@/components/public/page-hero";
import AssessmentForm from "@/components/public/assessment-form";

export const metadata: Metadata = {
    title: "Free Fitness Assessment",
    description: "Request an initial discussion about your fitness goals and coaching options.",
};

export default function AssessmentPage() {
    return (
        <>
            <PageHero
                eyebrow="YOUR FIRST STEP"
                title="Let's understand your goals."
                description="Start with a free initial assessment request. Share your goals and preferences so the coaching conversation can begin."
                image="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2000&q=85"
            />

            <section className="section-padding">
                <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-8 lg:grid-cols-[0.7fr_1.3fr] xl:px-12">
                    <div>
                        <p className="text-xs font-black tracking-[0.22em] text-primary">
                            HOW IT WORKS
                        </p>
                        <h2 className="mt-4 text-3xl font-black text-foreground">
                            A conversation before a commitment.
                        </h2>
                        <p className="mt-5 text-sm leading-8 text-muted">
                            Share a few details about yourself and the kind of support you
                            are looking for. The next step is to discuss suitability,
                            expectations and available coaching options.
                        </p>

                        <div className="mt-9 space-y-7">
                            {[
                                {
                                    icon: ClipboardCheck,
                                    title: "Share your details",
                                    description: "Tell us about your routine and training experience.",
                                },
                                {
                                    icon: Target,
                                    title: "Discuss your goals",
                                    description: "Explain what you want to work towards.",
                                },
                                {
                                    icon: MessageCircle,
                                    title: "Explore next steps",
                                    description: "Discuss coaching options and a suitable starting point.",
                                },
                            ].map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div key={item.title} className="flex gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface text-primary">
                                            <Icon size={21} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-foreground">
                                                {`0${index + 1}. ${item.title}`}
                                            </h3>
                                            <p className="mt-2 text-sm leading-7 text-muted">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-9 rounded-2xl border border-border bg-surface p-5">
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={19} />
                                <p className="text-xs leading-6 text-muted">
                                    An assessment request does not guarantee acceptance into a
                                    programme. Any exercise or nutrition guidance should be
                                    appropriate to your circumstances.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="theme-card rounded-3xl p-6 sm:p-9">
                        <p className="text-xs font-black tracking-[0.2em] text-primary">
                            FREE INITIAL ASSESSMENT
                        </p>
                        <h2 className="mt-3 text-2xl font-black text-card-foreground">
                            Tell us about yourself.
                        </h2>
                        <p className="mt-2 text-sm text-muted">
                            Fields marked with * are required.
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