import Image from "next/image";

interface PageHeroProps {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
}

export default function PageHero({
    eyebrow,
    title,
    description,
    image,
}: PageHeroProps) {
    return (
        <section className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-[#111418] text-white md:min-h-[460px]">
            <Image
                src={image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111418]/95 via-[#111418]/75 to-[#111418]/45" />

            <div className="relative mx-auto w-full max-w-[1440px] px-5 py-20 md:px-8 xl:px-12">
                <p className="text-xs font-black tracking-[0.25em] text-primary">
                    {eyebrow}
                </p>
                <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl">
                    {title}
                </h1>
                <p className="mt-6 max-w-2xl text-sm leading-8 text-white/70 md:text-base">
                    {description}
                </p>
            </div>
        </section>
    );
}