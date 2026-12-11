interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    description?: string;
    centered?: boolean;
}

export default function SectionHeading({
    eyebrow,
    title,
    description,
    centered = false,
}: SectionHeadingProps) {
    return (
        <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
            <p className="mb-4 text-xs font-black tracking-[0.24em] text-primary">
                {eyebrow}
            </p>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {title}
            </h2>
            {description && (
                <p className="mt-5 text-base leading-8 text-muted">{description}</p>
            )}
        </div>
    );
}