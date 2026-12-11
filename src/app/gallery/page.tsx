import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/public/page-hero";
import SectionHeading from "@/components/public/section-heading";

export const metadata: Metadata = {
    title: "Fitness Gallery",
    description: "Explore fitness, strength training and workout inspiration.",
};

const gallery = [
    {
        src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85",
        alt: "Gym training environment",
        title: "Training Environment",
    },
    {
        src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=85",
        alt: "Strength training",
        title: "Strength Work",
    },
    {
        src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
        alt: "Fitness workout",
        title: "Movement & Fitness",
    },
    {
        src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=85",
        alt: "Aerobics workout",
        title: "Conditioning",
    },
    {
        src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85",
        alt: "Muscle building workout",
        title: "Muscle Development",
    },
    {
        src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=85",
        alt: "Healthy food selection",
        title: "Nutrition Habits",
    },
];

export default function GalleryPage() {
    return (
        <>
            <PageHero
                eyebrow="THE FITNESS SPACE"
                title="A closer look at the journey."
                description="A visual collection of training, movement and everyday fitness inspiration."
                image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2000&q=85"
            />

            <section className="section-padding">
                <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12">
                    <SectionHeading
                        eyebrow="THE GALLERY"
                        title="Movement in every form."
                        description="Illustrative fitness photography for the website preview. Replace with original trainer, facility and session photographs before launch."
                    />

                    <div className="mt-12 grid auto-rows-[240px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {gallery.map((item, index) => (
                            <div
                                key={item.title}
                                className={`group relative overflow-hidden rounded-2xl ${index === 0 || index === 5 ? "sm:row-span-2 sm:h-full" : ""
                                    }`}
                            >
                                <Image
                                    src={item.src}
                                    alt={item.alt}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover transition duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                                <p className="absolute bottom-5 left-5 text-sm font-bold text-white">
                                    {item.title}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}