
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Activity,
    ArrowDown,
    ArrowUpRight,
    CheckCircle2,
    Dumbbell,
    Flame,
    Target,
    Trophy,
    Zap,
} from "lucide-react";
import { motion } from "motion/react";

const rotatingWords = [
    "STRONGER YOU.",
    "HEALTHIER YOU.",
    "CONFIDENT YOU.",
    "BETTER YOU.",
];

export default function FitnessHero() {
    const [wordIndex, setWordIndex] = useState(0);
    const [typedText, setTypedText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = rotatingWords[wordIndex];

        let delay = isDeleting ? 45 : 85;

        if (!isDeleting && typedText === currentWord) {
            delay = 1500;
        }

        if (isDeleting && typedText === "") {
            delay = 300;
        }

        const timer = setTimeout(() => {
            if (!isDeleting && typedText === currentWord) {
                setIsDeleting(true);
            } else if (isDeleting && typedText === "") {
                setIsDeleting(false);
                setWordIndex((prev) => (prev + 1) % rotatingWords.length);
            } else {
                setTypedText(
                    currentWord.slice(
                        0,
                        typedText.length + (isDeleting ? -1 : 1)
                    )
                );
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [typedText, isDeleting, wordIndex]);

    return (
        <section className="relative isolate min-h-[720px] overflow-hidden bg-[#111418] text-white lg:min-h-[790px]">

            {/* BACKGROUND VIDEO */}
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2200&q=90"
                className="absolute inset-0 h-full w-full object-cover object-center"
            >
                <source src="/videos/trainer-workout.mp4" type="video/mp4" />
            </video>

            {/* VIDEO OVERLAYS */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#111418]/95 via-[#111418]/75 to-[#111418]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111418]/85 via-transparent to-[#111418]/20" />

            {/* DECORATIVE GLOW */}
            <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#C25A37]/15 blur-[120px]" />

            {/* MAIN CONTENT */}
            <div className="relative mx-auto flex min-h-[720px] max-w-[1440px] items-center px-5 py-28 md:px-8 lg:min-h-[790px] xl:px-12">

                <div className="relative z-10 max-w-4xl">

                    {/* TOP LABEL */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-xl"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C25A37] opacity-70" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C25A37]" />
                        </span>

                        <span className="text-[10px] font-bold tracking-[0.22em] text-white/90">
                            PERSONAL TRAINING · FITNESS COACHING
                        </span>
                    </motion.div>

                    {/* MAIN HEADING */}
                    <motion.h1
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                        className="max-w-4xl text-5xl font-black leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-8xl"
                    >
                        BUILD A BODY.
                        <br />

                        <span className="text-[#C25A37]">
                            BUILD A
                        </span>

                        <br />

                        <span className="inline-block min-h-[1.1em]">
                            {typedText}
                            <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-1 animate-pulse bg-[#C25A37]" />
                        </span>
                    </motion.h1>

                    {/* DESCRIPTION */}
                    <motion.p
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.2 }}
                        className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg"
                    >
                        Personalised fitness coaching built around your goals, your
                        routine and your starting point. Train with purpose. Progress
                        with consistency.
                    </motion.p>

                    {/* CTA BUTTONS */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35 }}
                        className="mt-10 flex flex-col gap-4 sm:flex-row"
                    >
                        <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <Link
                                href="/assessment"
                                className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#C25A37] px-7 text-sm font-bold text-white shadow-xl shadow-[#C25A37]/25 transition hover:scale-105 hover:bg-[#a94b2d]"
                            >
                                Start Your Assessment
                                <ArrowUpRight
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </motion.div>

                        <Link
                            href="/services"
                            className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-white/30 bg-white/5 px-7 text-sm font-bold text-white backdrop-blur-md transition hover:border-[#C25A37] hover:text-[#C25A37]"
                        >
                            Explore Training
                            <Dumbbell size={17} />
                        </Link>
                    </motion.div>

                    {/* BENEFITS */}
                    <div className="mt-16 flex flex-wrap gap-x-8 gap-y-5 border-t border-white/15 pt-7">
                        {[
                            "Goal-led coaching",
                            "Personalised approach",
                            "Progress reviews",
                        ].map((item, index) => (
                            <motion.span
                                key={item}
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 + index * 0.15 }}
                                className="flex items-center gap-2 text-xs font-semibold text-white/75"
                            >
                                <CheckCircle2 size={15} className="text-[#C25A37]" />
                                {item}
                            </motion.span>
                        ))}
                    </div>
                </div>

                {/* FLOATING FITNESS CARD 1 */}
                <motion.div
                    animate={{ y: [0, -14, 0] }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute right-[7%] top-[23%] hidden rounded-2xl border border-white/15 bg-[#171a1f]/75 p-5 shadow-2xl backdrop-blur-xl lg:block"
                >
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-[#C25A37]/20 p-3 text-[#E87955]">
                            <Target size={23} />
                        </div>
                        <div>
                            <p className="text-xs text-white/55">YOUR FOCUS</p>
                            <p className="mt-1 text-sm font-bold text-white">
                                Personal Goals
                            </p>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-xs text-white/65">
                        <Zap size={14} className="text-[#F4B860]" />
                        Train with purpose
                    </div>
                </motion.div>

                {/* FLOATING FITNESS CARD 2 */}
                <motion.div
                    animate={{ y: [0, 12, 0], rotate: [0, 1, 0] }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute bottom-[19%] right-[9%] hidden min-w-[225px] rounded-2xl border border-white/15 bg-[#171a1f]/80 p-5 shadow-2xl backdrop-blur-xl lg:block"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-white/55">TRAINING STYLE</p>
                            <p className="mt-2 text-lg font-black text-white">
                                1:1 Coaching
                            </p>
                        </div>
                        <div className="rounded-xl bg-[#C25A37]/20 p-3 text-[#E87955]">
                            <Dumbbell size={24} />
                        </div>
                    </div>
                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                            animate={{ width: ["25%", "85%", "25%"] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="h-full rounded-full bg-[#C25A37]"
                        />
                    </div>
                    <p className="mt-2 text-[10px] text-white/50">
                        Every goal starts with a plan.
                    </p>
                </motion.div>

                {/* FLOATING FITNESS ICONS */}
                <motion.div
                    animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute right-[36%] top-[16%] hidden rounded-2xl border border-white/15 bg-white/10 p-4 text-[#F4B860] backdrop-blur-lg lg:block"
                >
                    <Flame size={28} />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 13, 0], rotate: [0, -8, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity }}
                    className="absolute bottom-[20%] right-[39%] hidden rounded-2xl border border-white/15 bg-white/10 p-4 text-[#E87955] backdrop-blur-lg lg:block"
                >
                    <Activity size={28} />
                </motion.div>

                <motion.div
                    animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute right-[5%] top-[52%] hidden rounded-2xl border border-white/15 bg-white/10 p-4 text-[#F4B860] backdrop-blur-lg lg:block"
                >
                    <Trophy size={27} />
                </motion.div>
            </div>

            {/* SCROLL INDICATOR */}
            <a
                href="#intro"
                className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] font-bold tracking-[0.2em] text-white/65 transition hover:text-[#C25A37] lg:flex"
            >
                SCROLL TO EXPLORE
                <ArrowDown size={16} />
            </a>

        </section>
    );
}
