import Link from "next/link";
import {
    ArrowUpRight,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

const footerLinks = [
    { label: "About the Trainer", href: "/about" },
    { label: "Training Services", href: "/services" },
    { label: "Coaching Packages", href: "/packages" },
    { label: "Transformation Stories", href: "/transformations" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
    return (
        <footer className="border-t border-border bg-[var(--footer-bg)]">
            <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 md:px-8 xl:px-12">
                <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
                    <div>
                        <Link href="/" className="inline-flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-lg font-black text-primary-foreground">
                                F
                            </span>
                            <span className="text-sm font-black tracking-[0.16em] text-foreground">
                                FORM & FUNCTION
                            </span>
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
                            Personalised fitness coaching built around your goals, your
                            routine and your progress. Train with purpose. Build lasting
                            habits.
                        </p>


                    </div>

                    <div>
                        <h3 className="text-xs font-black tracking-[0.2em] text-foreground">
                            EXPLORE
                        </h3>
                        <div className="mt-6 flex flex-col gap-4">
                            {footerLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm text-muted transition hover:text-primary"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-black tracking-[0.2em] text-foreground">
                            TRAINING
                        </h3>
                        <div className="mt-6 flex flex-col gap-4 text-sm text-muted">
                            <Link href="/services/personal-training" className="hover:text-primary">
                                Personal Training
                            </Link>
                            <Link href="/services/weight-loss" className="hover:text-primary">
                                Weight Loss Coaching
                            </Link>
                            <Link href="/services/muscle-building" className="hover:text-primary">
                                Muscle Building
                            </Link>
                            <Link href="/services/nutrition-guidance" className="hover:text-primary">
                                Nutrition Guidance
                            </Link>
                            <Link href="/assessment" className="hover:text-primary">
                                Free Assessment
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-black tracking-[0.2em] text-foreground">
                            GET IN TOUCH
                        </h3>
                        <div className="mt-6 flex flex-col gap-5 text-sm text-muted">
                            <p className="flex items-start gap-3">
                                <Mail size={17} className="mt-0.5 shrink-0 text-primary" />
                                <span>hello@example.com</span>
                            </p>
                            <p className="flex items-start gap-3">
                                <Phone size={17} className="mt-0.5 shrink-0 text-primary" />
                                <span>+91 00000 00000</span>
                            </p>
                            <p className="flex items-start gap-3">
                                <MapPin size={17} className="mt-0.5 shrink-0 text-primary" />
                                <span>Your City, India</span>
                            </p>
                            <Link
                                href="/contact"
                                className="mt-1 inline-flex items-center gap-2 font-bold text-primary"
                            >
                                Contact the trainer <ArrowUpRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-16 flex flex-col justify-between gap-4 border-t border-border pt-7 text-xs text-muted md:flex-row">
                    <p>© 2026 FORM & FUNCTION. All rights reserved.</p>
                    <p>Personalised coaching. Consistent effort. Sustainable progress.</p>
                </div>
            </div>
        </footer>
    );
}