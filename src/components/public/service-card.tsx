import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
    service: {
        slug: string;
        number: string;
        title: string;
        shortDescription: string;
        image: string;
    };
}

export default function ServiceCard({ service }: ServiceCardProps) {
    return (
        <Link
            href={`/services/${service.slug}`}
            className="theme-card group overflow-hidden rounded-2xl"
        >
            <div className="relative h-60 overflow-hidden">
                <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/30 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    {service.number}
                </span>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition group-hover:rotate-45">
                    <ArrowUpRight size={19} />
                </span>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold text-card-foreground">
                    {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                    {service.shortDescription}
                </p>
                <span className="mt-5 inline-flex text-xs font-black tracking-wider text-primary">
                    EXPLORE SERVICE
                </span>
            </div>
        </Link>
    );
}