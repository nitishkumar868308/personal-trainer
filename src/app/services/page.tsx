import type { Metadata } from "next";
import PageHero from "@/components/public/page-hero";
import SectionHeading from "@/components/public/section-heading";
import ServiceCard from "@/components/public/service-card";
import CtaSection from "@/components/public/cta-section";
import { services } from "@/data/public-content";

export const metadata: Metadata = {
    title: "Fitness Training Services",
    description: "Explore personal training, weight loss, muscle building, aerobics and fitness coaching services.",
};

export default function ServicesPage() {
    return (
        <>
            <PageHero
                eyebrow="WHAT WE WORK ON"
                title="Training designed around your goals."
                description="Explore coaching options for strength, conditioning, weight management and everyday fitness."
                image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85"
            />

            <section className="section-padding">
                <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12">
                    <SectionHeading
                        eyebrow="OUR SERVICES"
                        title="Find your starting point."
                        description="Each service can be adapted around your current experience, available time and personal preferences."
                    />

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {services.map((service) => (
                            <ServiceCard key={service.slug} service={service} />
                        ))}
                    </div>
                </div>
            </section>

            <CtaSection />
        </>
    );
}