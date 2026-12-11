import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CtaSection() {
    return (
        <section className="px-5 py-16 md:px-8">
            <div className="mx-auto max-w-[1440px] overflow-hidden rounded-3xl bg-primary px-7 py-14 text-primary-foreground md:px-14 lg:py-20">
                <div className="flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-end">
                    <div className="max-w-2xl">
                        <p className="text-xs font-black tracking-[0.22em]">
                            YOUR NEXT CHAPTER STARTS HERE
                        </p>
                        <h2 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Stop waiting.
                            <br />
                            Start building.
                        </h2>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-primary-foreground/75 md:text-base">
                            Tell us what you want to work towards. Start with a conversation
                            and find a coaching approach that fits your life.
                        </p>
                    </div>

                    <Link
                        href="/assessment"
                        className="inline-flex h-14 shrink-0 items-center gap-3 rounded-full bg-[#171A1F] px-7 text-sm font-bold text-white transition hover:bg-[#303A36]"
                    >
                        Get Your Free Assessment <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}