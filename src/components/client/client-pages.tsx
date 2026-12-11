"use client";

import { useEffect, useMemo, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    Bell,
    CalendarDays,
    Check,
    CheckCircle2,
    Clock3,
    CreditCard,
    Dumbbell,
    Flame,
    Footprints,
    Plus,
    Target,
    TrendingUp,
    Utensils,
    Wallet,
    Weight,
    Droplets,
    CircleCheck,
    Circle,
} from "lucide-react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import type { AppDatabase, FitnessGoal, User } from "@/types";
import {
    addClientProgress,
    cancelClientBooking,
    createClientBooking,
    createDemoPayment,
    getClientDatabase,
    getClientUser,
    getWorkoutChecks,
    markClientNotificationRead,
    toggleWorkoutCheck,
    updateClientProfile,
    type WorkoutChecks,
} from "@/lib/client/client-data";
import { getDatabase, saveDatabase } from "@/lib/storage/database";
import {
    ClientButton,
    ClientCard,
    ClientEmptyState,
    ClientPageHeader,
    ClientSectionTitle,
    ClientStat,
} from "@/components/client/client-ui";

type PageName =
    | "dashboard"
    | "profile"
    | "workouts"
    | "nutrition"
    | "progress"
    | "sessions"
    | "packages"
    | "payments"
    | "notifications";

const goalOptions: FitnessGoal[] = [
    "Weight Loss",
    "Muscle Building",
    "Strength Improvement",
    "General Fitness",
    "Flexibility",
    "Endurance",
];

const fieldClass =
    "mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/15";

const labelClass =
    "block text-xs font-bold text-foreground";

function useClientPortalData() {
    const [user, setUser] = useState<User | null>(null);
    const [database, setDatabase] = useState<AppDatabase | null>(null);
    const [checks, setChecks] = useState<WorkoutChecks>({});

    const refresh = () => {
        const currentUser = getClientUser();

        setUser(currentUser);
        setDatabase(currentUser ? getClientDatabase() : null);
        setChecks(getWorkoutChecks());
    };

    useEffect(() => {
        refresh();
    }, []);

    return { user, database, checks, refresh };
}

function dateLabel(value: string) {
    return new Date(value).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function money(value: number) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(value);
}

function DashboardPage() {
    const { user, database } = useClientPortalData();

    if (!user || !database) {
        return <div className="h-60 animate-pulse rounded-2xl bg-surface" />;
    }

    const workouts = database.workoutPlans.filter(
        (item) => item.clientId === user.id
    );
    const bookings = database.bookings.filter(
        (item) => item.clientId === user.id
    );
    const progress = database.progress
        .filter((item) => item.clientId === user.id)
        .sort(
            (a, b) =>
                new Date(a.recordedAt).getTime() -
                new Date(b.recordedAt).getTime()
        );
    const notifications = database.notifications.filter(
        (item) => item.userId === user.id && !item.read
    );

    const latestProgress = progress[progress.length - 1];
    const nextBooking = bookings
        .filter(
            (item) =>
                item.status === "pending" || item.status === "approved"
        )
        .sort(
            (a, b) =>
                new Date(a.date).getTime() - new Date(b.date).getTime()
        )[0];

    const chartData = progress.map((item) => ({
        date: new Date(item.recordedAt).toLocaleDateString("en-IN", {
            month: "short",
            day: "numeric",
        }),
        weight: item.weight,
    }));

    const totalSessions = bookings.filter(
        (item) => item.status === "completed"
    ).length;

    return (
        <>
            <ClientPageHeader
                eyebrow="Your fitness space"
                title="Your Dashboard"
                description="A clear view of your training, progress and upcoming activities."
                action={
                    <div className="rounded-xl border border-border bg-surface px-4 py-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                            Your current goal
                        </p>
                        <p className="mt-1 text-sm font-black text-primary">
                            {user.fitnessGoal || "General Fitness"}
                        </p>
                    </div>
                }
            />

            <div className="relative mb-7 overflow-hidden rounded-[26px] bg-[#26342e] p-6 text-white sm:p-8">
                <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#c7f36b]/10 blur-3xl" />
                <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-[#c7f36b]/10 blur-2xl" />

                <div className="relative z-10 max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#d6f79c]">
                        <Flame size={13} />
                        Stay consistent
                    </span>

                    <h2 className="mt-5 text-2xl font-black leading-tight sm:text-3xl">
                        Every session is a step forward, {user.fullName.split(" ")[0]}.
                    </h2>

                    <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
                        Keep your routine steady, follow your assigned plan
                        and record your progress as you go.
                    </p>

                    <a
                        href="/client/workouts"
                        className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#c7f36b] px-5 text-xs font-black text-[#171a1f] transition hover:brightness-95"
                    >
                        View My Workouts <ArrowUpRight size={15} />
                    </a>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <ClientStat
                    label="Latest Weight"
                    value={latestProgress ? `${latestProgress.weight} kg` : "—"}
                    helper="Latest recorded measurement"
                    icon={<Weight size={20} />}
                />
                <ClientStat
                    label="Completed Sessions"
                    value={String(totalSessions)}
                    helper="Sessions marked completed"
                    icon={<Dumbbell size={20} />}
                />
                <ClientStat
                    label="Active Workout Plans"
                    value={String(workouts.filter((item) => item.status === "active").length)}
                    helper="Currently assigned plans"
                    icon={<Activity size={20} />}
                />
                <ClientStat
                    label="Unread Notifications"
                    value={String(notifications.length)}
                    helper="Updates waiting for you"
                    icon={<Bell size={20} />}
                />
            </div>

            <div className="mt-7 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                <ClientCard>
                    <ClientSectionTitle
                        title="Weight Progress"
                        subtitle="Your recorded measurements over time"
                    />

                    {chartData.length > 1 ? (
                        <div className="h-[270px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#c7f36b" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#c7f36b" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" vertical={false} />
                                    <XAxis dataKey="date" tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} width={35} />
                                    <Tooltip
                                        contentStyle={{
                                            background: "var(--surface)",
                                            border: "1px solid var(--border)",
                                            borderRadius: 12,
                                            color: "var(--foreground)",
                                        }}
                                        formatter={(value) => [`${value} kg`, "Weight"]}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="weight"
                                        stroke="#a8d84f"
                                        strokeWidth={3}
                                        fill="url(#weightFill)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <ClientEmptyState
                            title="Your progress chart will appear here"
                            description="Add at least two progress entries to see your measurement trend."
                        />
                    )}
                </ClientCard>

                <ClientCard>
                    <ClientSectionTitle
                        title="Next Session"
                        subtitle="Your upcoming training appointment"
                    />

                    {nextBooking ? (
                        <div className="rounded-2xl border border-border bg-background p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                                    <CalendarDays size={21} />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-foreground">
                                        {nextBooking.sessionType}
                                    </p>
                                    <p className="mt-1 text-xs text-muted">
                                        {dateLabel(nextBooking.date)}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                                <span className="flex items-center gap-2 text-xs text-muted">
                                    <Clock3 size={14} />
                                    {nextBooking.time}
                                </span>
                                <span className="rounded-full bg-primary/15 px-3 py-1 text-[10px] font-bold capitalize text-primary">
                                    {nextBooking.status}
                                </span>
                            </div>
                        </div>
                    ) : (
                        <ClientEmptyState
                            title="No upcoming sessions"
                            description="Book a training session to add your next appointment."
                        />
                    )}

                    <a
                        href="/client/sessions"
                        className="mt-4 flex h-11 items-center justify-center rounded-xl border border-border text-xs font-bold text-foreground transition hover:border-primary hover:text-primary"
                    >
                        Manage Sessions
                    </a>
                </ClientCard>
            </div>

            <div className="mt-7 grid gap-6 xl:grid-cols-2">
                <ClientCard>
                    <ClientSectionTitle
                        title="My Workout Plans"
                        subtitle="Your currently assigned training plans"
                        href="/client/workouts"
                    />
                    {workouts.length ? (
                        <div className="space-y-3">
                            {workouts.slice(0, 3).map((plan) => (
                                <div
                                    key={plan.id}
                                    className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background p-4"
                                >
                                    <div>
                                        <p className="text-sm font-bold text-foreground">
                                            {plan.title}
                                        </p>
                                        <p className="mt-1 text-xs text-muted">
                                            {plan.exercises.length} exercises · {plan.workoutDays.length} training days
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-primary/15 px-3 py-1 text-[10px] font-bold capitalize text-primary">
                                        {plan.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <ClientEmptyState
                            title="No workout plan assigned"
                            description="Your trainer's workout plans will appear here."
                        />
                    )}
                </ClientCard>

                <ClientCard>
                    <ClientSectionTitle
                        title="Recent Notifications"
                        subtitle="Latest updates from your trainer"
                        href="/client/notifications"
                    />
                    {notifications.length ? (
                        <div className="space-y-3">
                            {notifications.slice(0, 3).map((item) => (
                                <div
                                    key={item.id}
                                    className="rounded-xl border border-border bg-background p-4"
                                >
                                    <p className="text-sm font-bold text-foreground">
                                        {item.title}
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-muted">
                                        {item.message}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <ClientEmptyState
                            title="You're all caught up"
                            description="New updates and reminders will appear here."
                        />
                    )}
                </ClientCard>
            </div>
        </>
    );
}

function ProfilePage() {
    const { user, refresh } = useClientPortalData();

    if (!user) return null;

    return (
        <>
            <ClientPageHeader
                eyebrow="Account settings"
                title="My Profile"
                description="Manage your personal details and fitness preferences."
            />

            <div className="grid gap-6 xl:grid-cols-[0.75fr_1.5fr]">
                <ClientCard>
                    <div className="flex flex-col items-center text-center">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-3xl font-black text-primary-foreground">
                            {user.fullName.charAt(0).toUpperCase()}
                        </div>
                        <h2 className="mt-4 text-xl font-black text-foreground">
                            {user.fullName}
                        </h2>
                        <p className="mt-1 text-sm text-muted">{user.email}</p>
                        <span className="mt-4 rounded-full bg-primary/15 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                            Active Member
                        </span>
                    </div>

                    <div className="mt-7 space-y-4 border-t border-border pt-5">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                Member Since
                            </p>
                            <p className="mt-1 text-sm font-bold text-foreground">
                                {dateLabel(user.joinedAt)}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                Account Type
                            </p>
                            <p className="mt-1 text-sm font-bold text-foreground">
                                Client Account
                            </p>
                        </div>
                    </div>
                </ClientCard>

                <ClientCard>
                    <h2 className="mb-6 text-lg font-black text-foreground">
                        Personal Information
                    </h2>

                    <Formik
                        enableReinitialize
                        initialValues={{
                            fullName: user.fullName,
                            phone: user.phone,
                            fitnessGoal: user.fitnessGoal || "General Fitness",
                            preferredTime: user.preferredTime || "Flexible",
                        }}
                        validationSchema={Yup.object({
                            fullName: Yup.string().min(2).required("Name is required."),
                            phone: Yup.string().matches(
                                /^[0-9+\-\s()]{7,18}$/,
                                "Enter a valid phone number."
                            ).required("Phone is required."),
                            fitnessGoal: Yup.string().required(),
                            preferredTime: Yup.string().required(),
                        })}
                        onSubmit={(values, helpers) => {
                            const success = updateClientProfile(user.id, values);

                            if (success) {
                                toast.success("Profile updated successfully.");
                                refresh();
                            } else {
                                toast.error("Profile update nahi ho paaya.");
                            }

                            helpers.setSubmitting(false);
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-5">
                                <div>
                                    <label className={labelClass}>Full Name</label>
                                    <Field name="fullName" className={fieldClass} />
                                    <ErrorMessage name="fullName" component="p" className="mt-1 text-xs text-red-400" />
                                </div>

                                <div>
                                    <label className={labelClass}>Email Address</label>
                                    <input
                                        value={user.email}
                                        readOnly
                                        className={`${fieldClass} cursor-not-allowed opacity-60`}
                                    />
                                    <p className="mt-1 text-[10px] text-muted">
                                        Email address cannot be changed in this demo.
                                    </p>
                                </div>

                                <div>
                                    <label className={labelClass}>Phone Number</label>
                                    <Field name="phone" className={fieldClass} />
                                    <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-400" />
                                </div>

                                <div>
                                    <label className={labelClass}>Fitness Goal</label>
                                    <Field as="select" name="fitnessGoal" className={fieldClass}>
                                        {goalOptions.map((goal) => (
                                            <option key={goal} value={goal}>{goal}</option>
                                        ))}
                                    </Field>
                                </div>

                                <div>
                                    <label className={labelClass}>Preferred Training Time</label>
                                    <Field as="select" name="preferredTime" className={fieldClass}>
                                        {["Morning", "Afternoon", "Evening", "Flexible"].map((time) => (
                                            <option key={time} value={time}>{time}</option>
                                        ))}
                                    </Field>
                                </div>

                                <ClientButton type="submit" disabled={isSubmitting}>
                                    Save Profile Changes
                                </ClientButton>
                            </Form>
                        )}
                    </Formik>
                </ClientCard>
            </div>
        </>
    );
}

function WorkoutsPage() {
    const { user, database, checks, refresh } = useClientPortalData();

    if (!user || !database) return null;

    const plans = database.workoutPlans.filter(
        (plan) => plan.clientId === user.id
    );

    function handleToggle(checkId: string) {
        toggleWorkoutCheck(checkId);
        refresh();
    }

    return (
        <>
            <ClientPageHeader
                eyebrow="Training programme"
                title="My Workout Plans"
                description="Follow your assigned routines and keep track of completed exercises."
            />

            {plans.length === 0 ? (
                <ClientEmptyState
                    title="No workout plan assigned yet"
                    description="Your trainer will add your personalised training plan here."
                />
            ) : (
                <div className="space-y-6">
                    {plans.map((plan) => {
                        const completed = plan.exercises.filter(
                            (exercise) => checks[`${plan.id}-${exercise.id}`]
                        ).length;

                        const percentage = plan.exercises.length
                            ? Math.round((completed / plan.exercises.length) * 100)
                            : 0;

                        return (
                            <ClientCard key={plan.id}>
                                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                    <div>
                                        <span className="rounded-full bg-primary/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                                            {plan.status}
                                        </span>
                                        <h2 className="mt-4 text-xl font-black text-foreground">
                                            {plan.title}
                                        </h2>
                                        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                                            {plan.description}
                                        </p>
                                    </div>

                                    <div className="min-w-[130px] rounded-xl border border-border bg-background p-4">
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                            Completion
                                        </p>
                                        <p className="mt-1 text-2xl font-black text-primary">
                                            {percentage}%
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-5 h-2 overflow-hidden rounded-full bg-background">
                                    <div
                                        className="h-full rounded-full bg-primary transition-all"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {plan.workoutDays.map((day) => (
                                        <span
                                            key={day}
                                            className="rounded-lg border border-border bg-background px-3 py-2 text-[11px] font-semibold text-muted"
                                        >
                                            {day}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-6 space-y-3">
                                    {plan.exercises.map((exercise) => {
                                        const key = `${plan.id}-${exercise.id}`;
                                        const done = Boolean(checks[key]);

                                        return (
                                            <button
                                                key={exercise.id}
                                                type="button"
                                                onClick={() => handleToggle(key)}
                                                className="flex w-full items-start gap-3 rounded-xl border border-border bg-background p-4 text-left transition hover:border-primary/50"
                                            >
                                                <span className={`mt-0.5 ${done ? "text-primary" : "text-muted"}`}>
                                                    {done ? <CheckCircle2 size={21} /> : <Circle size={21} />}
                                                </span>
                                                <span className="min-w-0 flex-1">
                                                    <span className={`block text-sm font-bold ${done ? "text-primary line-through" : "text-foreground"}`}>
                                                        {exercise.name}
                                                    </span>
                                                    <span className="mt-1 block text-xs text-muted">
                                                        {exercise.sets} sets · {exercise.repetitions}
                                                    </span>
                                                    <span className="mt-2 block text-xs leading-5 text-muted">
                                                        {exercise.instructions}
                                                    </span>
                                                </span>
                                                <span className="text-[10px] font-bold text-primary">
                                                    {done ? "Done" : "Mark done"}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </ClientCard>
                        );
                    })}
                </div>
            )}
        </>
    );
}

function NutritionPage() {
    const { user, database } = useClientPortalData();

    if (!user || !database) return null;

    const plans = database.nutritionPlans.filter(
        (plan) => plan.clientId === user.id
    );

    return (
        <>
            <ClientPageHeader
                eyebrow="Nutrition guidance"
                title="My Nutrition Plans"
                description="Review your assigned meal guidance and daily nutrition notes."
            />

            {plans.length === 0 ? (
                <ClientEmptyState
                    title="No nutrition plan assigned"
                    description="Your trainer will share your nutrition guidance here."
                />
            ) : (
                <div className="space-y-6">
                    {plans.map((plan) => (
                        <ClientCard key={plan.id}>
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-black text-foreground">
                                        {plan.title}
                                    </h2>
                                    <p className="mt-2 text-sm text-muted">
                                        Daily meal guidance
                                    </p>
                                </div>
                                <span className="rounded-full bg-primary/15 px-3 py-1 text-[10px] font-bold capitalize text-primary">
                                    {plan.status}
                                </span>
                            </div>

                            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                {plan.meals.map((meal, index) => (
                                    <div
                                        key={meal.id}
                                        className="flex gap-4 rounded-xl border border-border bg-background p-4"
                                    >
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                                            <Utensils size={18} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                                                {meal.time}
                                            </p>
                                            <h3 className="mt-1 text-sm font-bold text-foreground">
                                                {meal.title}
                                            </h3>
                                            <p className="mt-2 text-xs leading-5 text-muted">
                                                {meal.guidance}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                <div className="rounded-xl border border-border bg-background p-4">
                                    <div className="flex items-center gap-2 text-primary">
                                        <Droplets size={18} />
                                        <p className="text-xs font-bold">Hydration Guidance</p>
                                    </div>
                                    <p className="mt-2 text-sm text-foreground">
                                        {plan.dailyWaterTarget}
                                    </p>
                                </div>
                                <div className="rounded-xl border border-border bg-background p-4">
                                    <div className="flex items-center gap-2 text-primary">
                                        <Activity size={18} />
                                        <p className="text-xs font-bold">Trainer Notes</p>
                                    </div>
                                    <p className="mt-2 text-xs leading-5 text-muted">
                                        {plan.trainerNotes}
                                    </p>
                                </div>
                            </div>
                        </ClientCard>
                    ))}
                    <p className="text-xs leading-5 text-muted">
                        Nutrition information is general demonstration guidance and is not a substitute for advice from a qualified nutrition or healthcare professional.
                    </p>
                </div>
            )}
        </>
    );
}

function ProgressPage() {
    const { user, database, refresh } = useClientPortalData();

    if (!user || !database) return null;

    const entries = database.progress
        .filter((item) => item.clientId === user.id)
        .sort(
            (a, b) =>
                new Date(a.recordedAt).getTime() -
                new Date(b.recordedAt).getTime()
        );

    const latest = entries[entries.length - 1];
    const first = entries[0];

    return (
        <>
            <ClientPageHeader
                eyebrow="Your journey"
                title="My Progress"
                description="Record your measurements and review your progress history."
            />

            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <ClientStat
                    label="Latest Weight"
                    value={latest ? `${latest.weight} kg` : "—"}
                    helper="Most recent entry"
                    icon={<Weight size={20} />}
                />
                <ClientStat
                    label="Weight Change"
                    value={
                        latest && first && entries.length > 1
                            ? `${(latest.weight - first.weight).toFixed(1)} kg`
                            : "—"
                    }
                    helper="Change across recorded entries"
                    icon={<TrendingUp size={20} />}
                />
                <ClientStat
                    label="Progress Entries"
                    value={String(entries.length)}
                    helper="Measurements recorded"
                    icon={<Activity size={20} />}
                />
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
                <ClientCard>
                    <ClientSectionTitle
                        title="Weight History"
                        subtitle="Recorded measurements"
                    />

                    {entries.length > 1 ? (
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart
                                    data={entries.map((entry) => ({
                                        date: dateLabel(entry.recordedAt),
                                        weight: entry.weight,
                                    }))}
                                >
                                    <defs>
                                        <linearGradient id="progressFill" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#c7f36b" stopOpacity={0.3} />
                                            <stop offset="100%" stopColor="#c7f36b" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" vertical={false} />
                                    <XAxis dataKey="date" tick={{ fill: "var(--muted)", fontSize: 10 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: "var(--muted)", fontSize: 10 }} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{
                                            background: "var(--surface)",
                                            border: "1px solid var(--border)",
                                            borderRadius: 12,
                                            color: "var(--foreground)",
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="weight"
                                        stroke="#a8d84f"
                                        strokeWidth={3}
                                        fill="url(#progressFill)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <ClientEmptyState
                            title="Not enough data for a chart"
                            description="Record more than one measurement to view your trend."
                        />
                    )}
                </ClientCard>

                <ClientCard>
                    <h2 className="mb-5 text-lg font-black text-foreground">
                        Add Progress Entry
                    </h2>

                    <Formik
                        initialValues={{
                            weight: "",
                            waist: "",
                            chest: "",
                            workoutCompleted: "0",
                            notes: "",
                        }}
                        validationSchema={Yup.object({
                            weight: Yup.number().positive().required("Weight is required."),
                            waist: Yup.number().min(0).nullable(),
                            chest: Yup.number().min(0).nullable(),
                            workoutCompleted: Yup.number().min(0).integer().required(),
                            notes: Yup.string().max(300),
                        })}
                        onSubmit={(values, helpers) => {
                            addClientProgress(user.id, {
                                weight: Number(values.weight),
                                waist: values.waist ? Number(values.waist) : undefined,
                                chest: values.chest ? Number(values.chest) : undefined,
                                workoutCompleted: Number(values.workoutCompleted),
                                notes: values.notes,
                            });

                            toast.success("Progress entry added.");
                            helpers.resetForm();
                            helpers.setSubmitting(false);
                            refresh();
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-4">
                                <div>
                                    <label className={labelClass}>Weight (kg)</label>
                                    <Field name="weight" type="number" step="0.1" placeholder="e.g. 75.5" className={fieldClass} />
                                    <ErrorMessage name="weight" component="p" className="mt-1 text-xs text-red-400" />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className={labelClass}>Waist (cm)</label>
                                        <Field name="waist" type="number" step="0.1" className={fieldClass} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Chest (cm)</label>
                                        <Field name="chest" type="number" step="0.1" className={fieldClass} />
                                    </div>
                                </div>

                                <div>
                                    <label className={labelClass}>Workouts Completed</label>
                                    <Field name="workoutCompleted" type="number" min="0" className={fieldClass} />
                                </div>

                                <div>
                                    <label className={labelClass}>Notes</label>
                                    <Field as="textarea" name="notes" rows={3} className="mt-2 w-full rounded-xl border border-border bg-background p-4 text-sm text-foreground outline-none focus:border-primary" placeholder="Add your notes..." />
                                </div>

                                <ClientButton type="submit" disabled={isSubmitting}>
                                    <Plus size={16} /> Save Progress
                                </ClientButton>
                            </Form>
                        )}
                    </Formik>
                </ClientCard>
            </div>

            <ClientCard className="mt-6">
                <ClientSectionTitle
                    title="Measurement History"
                    subtitle="Your saved progress records"
                />

                {entries.length ? (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px] text-left">
                            <thead>
                                <tr className="border-b border-border text-[10px] uppercase tracking-wider text-muted">
                                    <th className="pb-3">Date</th>
                                    <th className="pb-3">Weight</th>
                                    <th className="pb-3">Waist</th>
                                    <th className="pb-3">Chest</th>
                                    <th className="pb-3">Workouts</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entries.map((entry) => (
                                    <tr key={entry.id} className="border-b border-border last:border-0">
                                        <td className="py-4 text-xs font-semibold text-foreground">{dateLabel(entry.recordedAt)}</td>
                                        <td className="py-4 text-xs text-foreground">{entry.weight} kg</td>
                                        <td className="py-4 text-xs text-muted">{entry.waist ?? "—"}</td>
                                        <td className="py-4 text-xs text-muted">{entry.chest ?? "—"}</td>
                                        <td className="py-4 text-xs text-muted">{entry.workoutCompleted}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <ClientEmptyState
                        title="No progress records yet"
                        description="Your progress entries will appear here."
                    />
                )}
            </ClientCard>
        </>
    );
}

function SessionsPage() {
    const { user, database, refresh } = useClientPortalData();

    if (!user || !database) return null;

    const bookings = database.bookings
        .filter((item) => item.clientId === user.id)
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
        );

    return (
        <>
            <ClientPageHeader
                eyebrow="Training schedule"
                title="My Sessions"
                description="Request a training appointment and keep track of your session status."
            />

            <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
                <ClientCard>
                    <h2 className="mb-5 text-lg font-black text-foreground">
                        Request a Session
                    </h2>

                    <Formik
                        initialValues={{
                            sessionType: "Personal Training",
                            date: "",
                            time: "07:00 AM",
                        }}
                        validationSchema={Yup.object({
                            sessionType: Yup.string().required(),
                            date: Yup.string().required("Select a date."),
                            time: Yup.string().required(),
                        })}
                        onSubmit={(values, helpers) => {
                            const selectedDate = new Date(`${values.date}T00:00:00`);

                            if (
                                Number.isNaN(selectedDate.getTime()) ||
                                selectedDate < new Date(new Date().toDateString())
                            ) {
                                toast.error("Please choose today or a future date.");
                                helpers.setSubmitting(false);
                                return;
                            }

                            createClientBooking(
                                user.id,
                                values.sessionType,
                                values.date,
                                values.time
                            );

                            toast.success("Session request submitted.");
                            helpers.resetForm();
                            helpers.setSubmitting(false);
                            refresh();
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-5">
                                <div>
                                    <label className={labelClass}>Session Type</label>
                                    <Field as="select" name="sessionType" className={fieldClass}>
                                        <option>Personal Training</option>
                                        <option>Weight Loss Coaching</option>
                                        <option>Muscle Building</option>
                                        <option>Aerobics</option>
                                        <option>Fitness Assessment</option>
                                    </Field>
                                </div>

                                <div>
                                    <label className={labelClass}>Preferred Date</label>
                                    <Field name="date" type="date" min={new Date().toISOString().split("T")[0]} className={fieldClass} />
                                    <ErrorMessage name="date" component="p" className="mt-1 text-xs text-red-400" />
                                </div>

                                <div>
                                    <label className={labelClass}>Preferred Time</label>
                                    <Field as="select" name="time" className={fieldClass}>
                                        {["07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"].map((time) => (
                                            <option key={time}>{time}</option>
                                        ))}
                                    </Field>
                                </div>

                                <ClientButton type="submit" disabled={isSubmitting}>
                                    <CalendarDays size={16} /> Request Session
                                </ClientButton>

                                <p className="text-[10px] leading-5 text-muted">
                                    Your request will remain pending until the trainer approves it.
                                </p>
                            </Form>
                        )}
                    </Formik>
                </ClientCard>

                <ClientCard>
                    <ClientSectionTitle
                        title="Booking History"
                        subtitle="All your session requests"
                    />

                    {bookings.length ? (
                        <div className="space-y-3">
                            {bookings.map((booking) => (
                                <div key={booking.id} className="rounded-xl border border-border bg-background p-4">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <p className="text-sm font-bold text-foreground">{booking.sessionType}</p>
                                            <p className="mt-2 text-xs text-muted">
                                                {dateLabel(booking.date)} · {booking.time}
                                            </p>
                                        </div>
                                        <span className={`rounded-full px-3 py-1 text-[10px] font-bold capitalize ${booking.status === "approved" || booking.status === "completed"
                                            ? "bg-primary/15 text-primary"
                                            : booking.status === "rejected" || booking.status === "cancelled"
                                                ? "bg-red-500/10 text-red-400"
                                                : "bg-amber-500/10 text-amber-400"
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </div>

                                    {booking.trainerNotes && (
                                        <p className="mt-3 rounded-lg bg-surface p-3 text-xs leading-5 text-muted">
                                            Trainer note: {booking.trainerNotes}
                                        </p>
                                    )}

                                    {(booking.status === "pending" || booking.status === "approved") && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                cancelClientBooking(booking.id, user.id);
                                                toast.success("Booking cancelled.");
                                                refresh();
                                            }}
                                            className="mt-4 text-xs font-bold text-red-400 hover:underline"
                                        >
                                            Cancel Request
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <ClientEmptyState
                            title="No bookings yet"
                            description="Your session requests and booking history will appear here."
                        />
                    )}
                </ClientCard>
            </div>
        </>
    );
}

function PackagesPage() {
    const { user, database, refresh } = useClientPortalData();

    if (!user || !database) return null;

    const packages = database.packages.filter((item) => item.active);
    const currentPackage = database.packages.find(
        (item) => item.id === user.packageId
    );

    function handleDemoPurchase(packageId: string, price: number) {
        if (!user) {
            toast.error("Please login to activate a package.");
            return;
        }

        const db = getDatabase();

        const updatedUsers = db.users.map((item) =>
            item.id === user.id
                ? { ...item, packageId }
                : item
        );

        saveDatabase({
            ...db,
            users: updatedUsers,
        });

        createDemoPayment(user.id, packageId, price);

        toast.success("Demo package activated successfully.");
        refresh();
    }

    return (
        <>
            <ClientPageHeader
                eyebrow="Your coaching plan"
                title="My Packages"
                description="Review your current package or explore other available coaching options."
            />

            {currentPackage && (
                <ClientCard className="mb-7 border-primary/40">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <span className="rounded-full bg-primary/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                                Current Package
                            </span>
                            <h2 className="mt-3 text-2xl font-black text-foreground">
                                {currentPackage.name}
                            </h2>
                            <p className="mt-2 text-sm text-muted">
                                {currentPackage.durationDays} days · {currentPackage.sessions} sessions
                            </p>
                        </div>
                        <p className="text-2xl font-black text-primary">
                            {money(currentPackage.price)}
                        </p>
                    </div>
                </ClientCard>
            )}

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {packages.map((item) => {
                    const isCurrent = item.id === user.packageId;

                    return (
                        <ClientCard key={item.id} className={isCurrent ? "border-primary/50" : ""}>
                            {item.popular && (
                                <span className="inline-flex rounded-full bg-primary/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                                    Popular Choice
                                </span>
                            )}

                            <h2 className="mt-4 text-xl font-black text-foreground">
                                {item.name}
                            </h2>
                            <p className="mt-2 min-h-12 text-xs leading-5 text-muted">
                                {item.description}
                            </p>

                            <p className="mt-5 text-3xl font-black text-foreground">
                                {money(item.price)}
                            </p>
                            <p className="mt-1 text-xs text-muted">
                                {item.durationDays} days · {item.sessions} sessions
                            </p>

                            <div className="my-5 h-px bg-border" />

                            <ul className="space-y-3">
                                {item.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-2 text-xs text-muted">
                                        <Check size={15} className="mt-0.5 shrink-0 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-7">
                                {isCurrent ? (
                                    <div className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary/15 text-xs font-bold text-primary">
                                        <CheckCircle2 size={16} /> Current Package
                                    </div>
                                ) : (
                                    <ClientButton
                                        onClick={() => handleDemoPurchase(item.id, item.price)}
                                    >
                                        Activate Demo Package
                                    </ClientButton>
                                )}
                            </div>
                        </ClientCard>
                    );
                })}
            </div>

            <p className="mt-5 text-xs leading-5 text-muted">
                Package activation is a demonstration only. No real payment is collected and no payment gateway is connected.
            </p>
        </>
    );
}

function PaymentsPage() {
    const { user, database } = useClientPortalData();

    if (!user || !database) return null;

    const payments = database.payments
        .filter((item) => item.clientId === user.id)
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
        );

    return (
        <>
            <ClientPageHeader
                eyebrow="Billing and receipts"
                title="My Payments"
                description="View your demo transactions, payment statuses and receipt references."
            />

            <ClientCard>
                <ClientSectionTitle
                    title="Payment History"
                    subtitle={`${payments.length} transaction(s)`}
                />

                {payments.length ? (
                    <div className="space-y-3">
                        {payments.map((payment) => {
                            const packageName =
                                database.packages.find(
                                    (item) => item.id === payment.packageId
                                )?.name || "Coaching Package";

                            return (
                                <div key={payment.id} className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                                            <ReceiptIcon />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-foreground">{packageName}</p>
                                            <p className="mt-1 text-[10px] text-muted">
                                                {dateLabel(payment.createdAt)} · {payment.transactionReference}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                                        <div className="text-left sm:text-right">
                                            <p className="text-base font-black text-foreground">{money(payment.amount)}</p>
                                            <p className="mt-1 text-[10px] font-bold capitalize text-primary">{payment.status}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const receipt = [
                                                    "FORM & FUNCTION",
                                                    "DEMO PAYMENT RECEIPT",
                                                    `Client: ${user.fullName}`,
                                                    `Package: ${packageName}`,
                                                    `Amount: ${money(payment.amount)}`,
                                                    `Reference: ${payment.transactionReference}`,
                                                    `Date: ${dateLabel(payment.createdAt)}`,
                                                    `Status: ${payment.status}`,
                                                    "",
                                                    "Demonstration only. Not a tax invoice or proof of real payment.",
                                                ].join("\n");

                                                const blob = new Blob([receipt], { type: "text/plain" });
                                                const url = URL.createObjectURL(blob);
                                                const link = document.createElement("a");
                                                link.href = url;
                                                link.download = `demo-receipt-${payment.id}.txt`;
                                                link.click();
                                                URL.revokeObjectURL(url);
                                            }}
                                            className="rounded-lg border border-border px-3 py-2 text-[10px] font-bold text-foreground hover:border-primary hover:text-primary"
                                        >
                                            Receipt
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <ClientEmptyState
                        title="No payment history"
                        description="Your package transactions will appear here."
                    />
                )}
            </ClientCard>

            <p className="mt-4 text-xs leading-5 text-muted">
                All transactions shown here are demo records. No actual payment has been processed.
            </p>
        </>
    );
}

function ReceiptIcon() {
    return <CreditCard size={20} />;
}

function NotificationsPage() {
    const { user, database, refresh } = useClientPortalData();

    if (!user || !database) return null;

    const notifications = database.notifications
        .filter((item) => item.userId === user.id)
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
        );

    return (
        <>
            <ClientPageHeader
                eyebrow="Updates and reminders"
                title="Notifications"
                description="Stay updated with your training plans, session requests and account activity."
            />

            <ClientCard>
                <ClientSectionTitle
                    title="All Notifications"
                    subtitle={`${notifications.filter((item) => !item.read).length} unread`}
                />

                {notifications.length ? (
                    <div className="space-y-3">
                        {notifications.map((item) => (
                            <div
                                key={item.id}
                                className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-start ${item.read
                                    ? "border-border bg-background"
                                    : "border-primary/40 bg-primary/5"
                                    }`}
                            >
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                                    <Bell size={18} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-sm font-bold text-foreground">
                                            {item.title}
                                        </h3>
                                        {!item.read && (
                                            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[9px] font-bold text-primary">
                                                NEW
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-2 text-xs leading-5 text-muted">
                                        {item.message}
                                    </p>
                                    <p className="mt-2 text-[10px] text-muted">
                                        {dateLabel(item.createdAt)}
                                    </p>
                                </div>

                                {!item.read && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            markClientNotificationRead(item.id);
                                            toast.success("Marked as read.");
                                            refresh();
                                        }}
                                        className="shrink-0 text-left text-xs font-bold text-primary hover:underline"
                                    >
                                        Mark as read
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <ClientEmptyState
                        title="No notifications yet"
                        description="When your trainer shares an update, it will appear here."
                    />
                )}
            </ClientCard>
        </>
    );
}

export default function ClientPages({
    page,
}: {
    page: PageName;
}) {
    switch (page) {
        case "dashboard":
            return <DashboardPage />;
        case "profile":
            return <ProfilePage />;
        case "workouts":
            return <WorkoutsPage />;
        case "nutrition":
            return <NutritionPage />;
        case "progress":
            return <ProgressPage />;
        case "sessions":
            return <SessionsPage />;
        case "packages":
            return <PackagesPage />;
        case "payments":
            return <PaymentsPage />;
        case "notifications":
            return <NotificationsPage />;
        default:
            return <DashboardPage />;
    }
}