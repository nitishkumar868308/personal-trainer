import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Dumbbell,
  HeartPulse,
  Target,
} from "lucide-react";
import SectionHeading from "@/components/public/section-heading";
import ServiceCard from "@/components/public/service-card";
import PackageCard from "@/components/public/package-card";
import CtaSection from "@/components/public/cta-section";
import { services, packages } from "@/data/public-content";
import Reveal from "@/components/public/reveal";
import FitnessHero from "@/components/public/fitness-hero";

const processSteps = [
  {
    number: "01",
    title: "Start With A Conversation",
    description:
      "Discuss your current routine, goals, training experience and expectations.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Build Your Plan",
    description:
      "Choose a coaching approach and training structure that fits your lifestyle.",
    icon: Target,
  },
  {
    number: "03",
    title: "Train With Purpose",
    description:
      "Follow your programme with attention to consistency, technique and recovery.",
    icon: Dumbbell,
  },
  {
    number: "04",
    title: "Review Your Progress",
    description:
      "Review your experience and make adjustments as your goals and needs evolve.",
    icon: HeartPulse,
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <FitnessHero />

      {/* INTRO */}
      <section id="intro" className="section-padding">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:px-8 lg:grid-cols-2 xl:gap-24 xl:px-12">
          <div className="relative mx-auto w-full max-w-[570px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1100&q=85"
                alt="Strength training session"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 rounded-2xl border border-border bg-card p-5 shadow-2xl sm:-right-6 sm:p-7">
              <p className="text-3xl font-black text-primary">1:1</p>
              <p className="mt-1 text-xs font-bold text-card-foreground">
                PERSONAL ATTENTION
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="A MORE PERSONAL APPROACH"
              title="Fitness should fit your life. Not the other way around."
              description="Your goals, schedule, experience and preferences matter. Coaching should start by understanding where you are today and building a realistic path forward."
            />

            <p className="mt-6 text-sm leading-8 text-muted">
              Whether you are beginning your fitness journey, returning to
              training or looking for a more structured routine, the focus is
              on practical guidance, consistency and sustainable habits.
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {[
                ["Individual goals", "Your goals guide the training approach."],
                ["Structured sessions", "A clear plan for your training routine."],
                ["Practical guidance", "Support you can apply in everyday life."],
                ["Regular reviews", "Review and adapt your programme over time."],
              ].map(([title, description]) => (
                <div key={title} className="flex gap-3">
                  <CheckCircle2 className="mt-1 shrink-0 text-primary" size={19} />
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{title}</h3>
                    <p className="mt-1 text-xs leading-6 text-muted">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-primary"
            >
              Discover the coaching approach <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding bg-surface/50">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="TRAIN WITH PURPOSE"
              title="Coaching built around your goals."
              description="Explore different ways to work on strength, fitness, conditioning and everyday habits."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary"
            >
              View all services <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.07}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section-padding">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] xl:px-12">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="THE PROCESS"
              title="A clear path. One step at a time."
              description="Good coaching is more than a workout list. It is a process of understanding, planning, action and regular review."
            />
            <Link
              href="/assessment"
              className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground"
            >
              Begin with an assessment <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="space-y-4">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="theme-card group flex gap-5 rounded-2xl p-6 transition hover:-translate-y-1 sm:gap-7 sm:p-8"
                >
                  <span className="text-sm font-black text-primary">
                    {step.number}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg font-bold text-card-foreground sm:text-xl">
                        {step.title}
                      </h3>
                      <Icon
                        size={23}
                        className="shrink-0 text-muted transition group-hover:text-primary"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section-padding bg-surface/50">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-12">
          <SectionHeading
            eyebrow="COACHING OPTIONS"
            title="Choose the support that suits you."
            description="Explore the sample coaching packages below. Final pricing and inclusions should be confirmed by the trainer before launch."
            centered
          />

          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
            {packages.map((plan, index) => (
              <Reveal key={plan.slug} delay={index * 0.1}>
                <PackageCard plan={plan} />
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-muted">
            Demo package prices for website preview. Confirm actual pricing before accepting bookings.
          </p>
        </div>
      </section>

      {/* CTA */}
      <CtaSection />
    </>
  );
}