"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AnimatePresence, motion } from "motion/react";
import {
    X,
    Dumbbell,
    Eye,
    EyeOff,
    Mail,
    LockKeyhole,
    UserRound,
    Phone,
    ArrowRight,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import type { User } from "@/types";
import {
    loginUser,
    registerClient,
} from "@/lib/auth/auth-service";

type AuthModalProps = {
    open: boolean;
    onClose: () => void;
    onAuthenticated: (user: User) => void;
};

type AuthMode = "login" | "register";

const loginSchema = Yup.object({
    email: Yup.string()
        .email("Valid email address enter karein.")
        .required("Email required hai."),
    password: Yup.string()
        .required("Password required hai."),
});

const registerSchema = Yup.object({
    fullName: Yup.string()
        .trim()
        .min(2, "Naam kam se kam 2 characters ka hona chahiye.")
        .max(60, "Naam bahut lamba hai.")
        .required("Full name required hai."),
    email: Yup.string()
        .trim()
        .email("Valid email address enter karein.")
        .required("Email required hai."),
    phone: Yup.string()
        .matches(/^[0-9+\-\s()]{7,18}$/, "Valid phone number enter karein.")
        .required("Phone number required hai."),
    password: Yup.string()
        .min(8, "Password kam se kam 8 characters ka hona chahiye.")
        .required("Password required hai."),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords match nahi kar rahe.")
        .required("Confirm password required hai."),
});

const inputClass =
    "h-12 w-full rounded-xl border border-border bg-surface pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20";

const labelClass =
    "mb-2 block text-[11px] font-bold uppercase tracking-[0.13em] text-muted";

function FormField({
    name,
    label,
    placeholder,
    icon: Icon,
    type = "text",
    rightElement,
}: {
    name: string;
    label: string;
    placeholder: string;
    icon: React.ElementType;
    type?: string;
    rightElement?: React.ReactNode;
}) {
    return (
        <div>
            <label htmlFor={name} className={labelClass}>
                {label}
            </label>

            <div className="relative">
                <Icon
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />

                <Field
                    id={name}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    className={`${inputClass} ${rightElement ? "pr-12" : ""}`}
                />

                {rightElement && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        {rightElement}
                    </div>
                )}
            </div>

            <ErrorMessage
                name={name}
                component="p"
                className="mt-1.5 text-xs font-medium text-red-400"
            />
        </div>
    );
}

export default function AuthModal({
    open,
    onClose,
    onAuthenticated,
}: AuthModalProps) {
    const [mode, setMode] = useState<AuthMode>("login");
    const [showPassword, setShowPassword] = useState(false);

    function handleSuccess(user: User) {
        toast.success(
            mode === "register"
                ? "Account successfully create ho gaya!"
                : `Welcome back, ${user.fullName}!`
        );

        onAuthenticated(user);
        onClose();
    }

    function fillDemo(
        setFieldValue: (
            field: string,
            value: string,
            shouldValidate?: boolean
        ) => void,
        email: string,
        password: string
    ) {
        setFieldValue("email", email);
        setFieldValue("password", password);
    }

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-md sm:p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            onClose();
                        }
                    }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="auth-modal-title"
                        className="relative my-auto grid w-full max-w-[940px] overflow-hidden rounded-[28px] border border-border bg-background shadow-2xl lg:grid-cols-[0.88fr_1.12fr]"
                        initial={{ opacity: 0, y: 24, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 18, scale: 0.98 }}
                        transition={{ duration: 0.25 }}
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close login modal"
                            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 text-foreground transition hover:bg-surface"
                        >
                            <X size={18} />
                        </button>

                        {/* Visual panel */}
                        <div className="relative hidden min-h-[610px] flex-col justify-between overflow-hidden bg-[#202a26] p-9 text-white lg:flex">
                            <div
                                className="absolute inset-0 bg-cover bg-center opacity-40"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(180deg, rgba(16,22,20,.25), rgba(16,22,20,.95)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85')",
                                }}
                            />

                            <div className="absolute inset-0 bg-gradient-to-br from-[#c7f36b]/10 via-transparent to-black/50" />

                            <div className="relative z-10 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#c7f36b] text-[#171a1f]">
                                    <Dumbbell size={22} />
                                </div>
                                <div>
                                    <p className="text-sm font-black tracking-[0.15em]">
                                        FORM & FUNCTION
                                    </p>
                                    <p className="mt-0.5 text-[9px] font-semibold tracking-[0.25em] text-white/60">
                                        PERSONAL TRAINING
                                    </p>
                                </div>
                            </div>

                            <div className="relative z-10 max-w-sm">
                                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d7f89a] backdrop-blur-sm">
                                    <Sparkles size={13} />
                                    Your fitness journey starts here
                                </div>

                                <h2 className="text-4xl font-black leading-[1.12] tracking-tight">
                                    BUILD
                                    <br />
                                    STRENGTH.
                                    <br />
                                    <span className="text-[#c7f36b]">
                                        OWN YOUR
                                        <br />
                                        JOURNEY.
                                    </span>
                                </h2>

                                <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">
                                    Your training plans, progress and coaching
                                    experience — all in one place.
                                </p>
                            </div>

                            <div className="relative z-10 flex items-center gap-3 border-t border-white/15 pt-5">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                                    <ShieldCheck size={17} className="text-[#c7f36b]" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold">
                                        Your personal training space
                                    </p>
                                    <p className="mt-1 text-[10px] text-white/55">
                                        Sign in to continue your journey
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Form panel */}
                        <div className="px-5 py-9 sm:px-9 sm:py-11">
                            <div className="mb-7">
                                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary lg:hidden">
                                    <Dumbbell size={21} />
                                </div>

                                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                                    FORM & FUNCTION / MEMBER AREA
                                </p>

                                <h2
                                    id="auth-modal-title"
                                    className="text-3xl font-black tracking-tight text-foreground"
                                >
                                    {mode === "login"
                                        ? "Welcome back."
                                        : "Create your account."}
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-muted">
                                    {mode === "login"
                                        ? "Sign in to access your personal fitness dashboard."
                                        : "Join us and start building a stronger routine."}
                                </p>
                            </div>

                            <div className="mb-7 grid grid-cols-2 rounded-xl border border-border bg-surface p-1">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMode("login");
                                        setShowPassword(false);
                                    }}
                                    className={`rounded-lg py-2.5 text-sm font-bold transition ${mode === "login"
                                            ? "bg-primary text-primary-foreground shadow-sm"
                                            : "text-muted hover:text-foreground"
                                        }`}
                                >
                                    Sign In
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setMode("register");
                                        setShowPassword(false);
                                    }}
                                    className={`rounded-lg py-2.5 text-sm font-bold transition ${mode === "register"
                                            ? "bg-primary text-primary-foreground shadow-sm"
                                            : "text-muted hover:text-foreground"
                                        }`}
                                >
                                    Create Account
                                </button>
                            </div>

                            {mode === "login" ? (
                                <Formik
                                    key="login-form"
                                    initialValues={{
                                        email: "",
                                        password: "",
                                    }}
                                    validationSchema={loginSchema}
                                    onSubmit={async (values, helpers) => {
                                        try {
                                            const user = await loginUser(
                                                values.email,
                                                values.password
                                            );
                                            handleSuccess(user);
                                        } catch (error) {
                                            toast.error(
                                                error instanceof Error
                                                    ? error.message
                                                    : "Login nahi ho paaya."
                                            );
                                        } finally {
                                            helpers.setSubmitting(false);
                                        }
                                    }}
                                >
                                    {({
                                        isSubmitting,
                                        setFieldValue,
                                    }) => (
                                        <Form className="space-y-5">
                                            <FormField
                                                name="email"
                                                label="Email Address"
                                                placeholder="you@example.com"
                                                icon={Mail}
                                            />

                                            <FormField
                                                name="password"
                                                label="Password"
                                                placeholder="Enter your password"
                                                icon={LockKeyhole}
                                                type={showPassword ? "text" : "password"}
                                                rightElement={
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setShowPassword((value) => !value)
                                                        }
                                                        className="text-muted transition hover:text-foreground"
                                                        aria-label="Toggle password visibility"
                                                    >
                                                        {showPassword ? (
                                                            <EyeOff size={17} />
                                                        ) : (
                                                            <Eye size={17} />
                                                        )}
                                                    </button>
                                                }
                                            />

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-black text-primary-foreground transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {isSubmitting
                                                    ? "Signing in..."
                                                    : "Sign In to Your Account"}
                                                {!isSubmitting && <ArrowRight size={17} />}
                                            </button>

                                            <div className="rounded-2xl border border-border bg-surface p-4">
                                                <div className="mb-3 flex items-center justify-between">
                                                    <p className="text-[10px] font-black uppercase tracking-[0.15em] text-muted">
                                                        Demo Access
                                                    </p>
                                                    <span className="rounded-full bg-primary/15 px-2.5 py-1 text-[9px] font-bold text-primary">
                                                        TEST ACCOUNTS
                                                    </span>
                                                </div>

                                                <div className="space-y-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            fillDemo(
                                                                setFieldValue,
                                                                "admin@trainer.demo",
                                                                "Admin@123"
                                                            )
                                                        }
                                                        className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-3 py-3 text-left transition hover:border-primary/50"
                                                    >
                                                        <span>
                                                            <span className="block text-xs font-bold text-foreground">
                                                                Admin Account
                                                            </span>
                                                            <span className="mt-1 block text-[10px] text-muted">
                                                                admin@trainer.demo
                                                            </span>
                                                        </span>
                                                        <span className="text-[10px] font-bold text-primary">
                                                            Use Demo
                                                        </span>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            fillDemo(
                                                                setFieldValue,
                                                                "alex@example.demo",
                                                                "Client@123"
                                                            )
                                                        }
                                                        className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-3 py-3 text-left transition hover:border-primary/50"
                                                    >
                                                        <span>
                                                            <span className="block text-xs font-bold text-foreground">
                                                                Client Account
                                                            </span>
                                                            <span className="mt-1 block text-[10px] text-muted">
                                                                alex@example.demo
                                                            </span>
                                                        </span>
                                                        <span className="text-[10px] font-bold text-primary">
                                                            Use Demo
                                                        </span>
                                                    </button>
                                                </div>
                                            </div>
                                        </Form>
                                    )}
                                </Formik>
                            ) : (
                                <Formik
                                    key="register-form"
                                    initialValues={{
                                        fullName: "",
                                        email: "",
                                        phone: "",
                                        password: "",
                                        confirmPassword: "",
                                    }}
                                    validationSchema={registerSchema}
                                    onSubmit={async (values, helpers) => {
                                        try {
                                            const user = await registerClient({
                                                fullName: values.fullName,
                                                email: values.email,
                                                phone: values.phone,
                                                password: values.password,
                                            });

                                            handleSuccess(user);
                                        } catch (error) {
                                            toast.error(
                                                error instanceof Error
                                                    ? error.message
                                                    : "Registration nahi ho paaya."
                                            );
                                        } finally {
                                            helpers.setSubmitting(false);
                                        }
                                    }}
                                >
                                    {({ isSubmitting }) => (
                                        <Form className="space-y-4">
                                            <FormField
                                                name="fullName"
                                                label="Full Name"
                                                placeholder="Your full name"
                                                icon={UserRound}
                                            />

                                            <FormField
                                                name="email"
                                                label="Email Address"
                                                placeholder="you@example.com"
                                                icon={Mail}
                                            />

                                            <FormField
                                                name="phone"
                                                label="Phone Number"
                                                placeholder="+91 98765 43210"
                                                icon={Phone}
                                            />

                                            <FormField
                                                name="password"
                                                label="Create Password"
                                                placeholder="Minimum 8 characters"
                                                icon={LockKeyhole}
                                                type={showPassword ? "text" : "password"}
                                                rightElement={
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setShowPassword((value) => !value)
                                                        }
                                                        className="text-muted transition hover:text-foreground"
                                                        aria-label="Toggle password visibility"
                                                    >
                                                        {showPassword ? (
                                                            <EyeOff size={17} />
                                                        ) : (
                                                            <Eye size={17} />
                                                        )}
                                                    </button>
                                                }
                                            />

                                            <FormField
                                                name="confirmPassword"
                                                label="Confirm Password"
                                                placeholder="Re-enter your password"
                                                icon={LockKeyhole}
                                                type={showPassword ? "text" : "password"}
                                            />

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-black text-primary-foreground transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {isSubmitting
                                                    ? "Creating account..."
                                                    : "Create My Account"}
                                                {!isSubmitting && <ArrowRight size={17} />}
                                            </button>

                                            <p className="text-center text-[11px] leading-5 text-muted">
                                                By creating an account, you agree to use
                                                this demo platform responsibly.
                                            </p>
                                        </Form>
                                    )}
                                </Formik>
                            )}

                            <p className="mt-6 text-center text-[10px] leading-5 text-muted">
                                Demo platform · Your account data is stored in this
                                browser&apos;s LocalStorage.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}