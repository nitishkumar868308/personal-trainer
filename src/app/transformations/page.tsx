import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/public/page-hero";
import SectionHeading from "@/components/public/section-heading";
import CtaSection from "@/components/public/cta-section";

export const metadata: Metadata = {
    title: "Transformation Stories",
    description: "Explore the coaching philosophy and progress journey.",
};

const examples = [
    {
        title: "Building a Consistent Routine",
        description:
            "An example of how a beginner-focused plan can introduce manageable workouts and regular activity.",
        focus: "CONSISTENCY",
        image:
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
    },
    {
        title: "Developing Strength",
        description:
            "An example of a progressive resistance-training approach with technique and training reviews.",
        focus: "STRENGTH",
        image:
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85",
    },
    {
        title: "Improving Overall Fitness",
        description:
            "An example of combining conditioning, movement and sustainable everyday habits.",
        focus: "CONDITIONING",
        image:
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=85",
    },
];

export default function TransformationsPage() {
    return (
        <>
            <PageHero
                eyebrow="PROGRESS IS PERSONAL"
                title="Every journey starts somewhere."
                description="Real progress is individual. Explore examples of the coaching focus areas before actual client stories are added."
                image="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=2000&q=85"
            />

            <section className="section-padding">
                <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12">
                    <SectionHeading
                        eyebrow="COACHING JOURNEYS"
                        title="Different goals. Different journeys."
                        description="These are illustrative coaching examples, not actual client testimonials or verified transformation results."
                    />

                    <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                        {examples.map((item) => (
                            <article key={item.title} className="theme-card overflow-hidden rounded-2xl">
                                <div className="relative h-72">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-7">
                                    <p className="text-[10px] font-black tracking-[0.2em] text-primary">
                                        DEMO · {item.focus}
                                    </p>
                                    <h2 className="mt-3 text-xl font-bold text-card-foreground">
                                        {item.title}
                                    </h2>
                                    <p className="mt-3 text-sm leading-7 text-muted">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <p className="mt-8 text-center text-xs leading-6 text-muted">
                        Actual client stories, photographs and results should only be
                        published with client permission and accurate supporting details.
                    </p>
                </div>
            </section>

            <CtaSection />
        </>
    );
}