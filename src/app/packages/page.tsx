import type { Metadata } from "next";
import PageHero from "@/components/public/page-hero";
import SectionHeading from "@/components/public/section-heading";
import PackageCard from "@/components/public/package-card";
import CtaSection from "@/components/public/cta-section";
import { packages } from "@/data/public-content";

export const metadata: Metadata = {
    title: "Coaching Packages",
    description: "Explore sample personal training and fitness coaching packages.",
};

export default function PackagesPage() {
    return (
        <>
            <PageHero
                eyebrow="COACHING PACKAGES"
                title="Choose your level of support."
                description="Explore flexible coaching options and find a starting point that fits your goals and routine."
                image="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=2000&q=85"
            />

            <section className="section-padding">
                <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12">
                    <SectionHeading
                        eyebrow="FIND YOUR FIT"
                        title="Simple options. Personalised direction."
                        description="These are editable demo packages. Confirm the final services, pricing and terms with the trainer before the website goes live."
                        centered
                    />

                    <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
                        {packages.map((plan) => (
                            <PackageCard key={plan.slug} plan={plan} />
                        ))}
                    </div>

                    <p className="mt-7 text-center text-xs text-muted">
                        Prices shown are illustrative demo values and are not a live offer.
                    </p>
                </div>
            </section>

            <CtaSection />
        </>
    );
}