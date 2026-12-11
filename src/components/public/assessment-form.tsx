"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useState } from "react";

const validationSchema = Yup.object({
    fullName: Yup.string().trim().min(2, "Please enter your full name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string()
        .matches(/^[+]?[\d\s()-]{8,18}$/, "Enter a valid phone number")
        .required("Phone number is required"),
    goal: Yup.string().required("Please select your primary goal"),
    experience: Yup.string().required("Please select your experience level"),
    trainingMode: Yup.string().required("Please select a training preference"),
    message: Yup.string().max(500, "Maximum 500 characters"),
});

type AssessmentValues = {
    fullName: string;
    email: string;
    phone: string;
    goal: string;
    experience: string;
    trainingMode: string;
    message: string;
};

const initialValues: AssessmentValues = {
    fullName: "",
    email: "",
    phone: "",
    goal: "",
    experience: "",
    trainingMode: "",
    message: "",
};

function FieldError({ name }: { name: string }) {
    return (
        <ErrorMessage name={name}>
            {(message) => <p className="mt-1.5 text-xs text-red-500">{message}</p>}
        </ErrorMessage>
    );
}

export default function AssessmentForm() {
    const [submitting, setSubmitting] = useState(false);

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={async (values, helpers) => {
                setSubmitting(true);

                try {
                    const key = "pt-assessment-submissions-v1";
                    const existing = JSON.parse(localStorage.getItem(key) || "[]");

                    const submission = {
                        ...values,
                        id: crypto.randomUUID(),
                        status: "new",
                        submittedAt: new Date().toISOString(),
                    };

                    localStorage.setItem(key, JSON.stringify([submission, ...existing]));
                    helpers.resetForm();
                    toast.success("Assessment request saved successfully!");
                } catch {
                    toast.error("Unable to save your request. Please try again.");
                } finally {
                    setSubmitting(false);
                }
            }}
        >
            {({ isValid, dirty }) => (
                <Form className="space-y-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-foreground">
                                Full name *
                            </label>
                            <Field
                                name="fullName"
                                placeholder="Your full name"
                                className="theme-input"
                            />
                            <FieldError name="fullName" />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-foreground">
                                Email address *
                            </label>
                            <Field
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                className="theme-input"
                            />
                            <FieldError name="email" />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-foreground">
                                Phone number *
                            </label>
                            <Field
                                name="phone"
                                placeholder="+91 00000 00000"
                                className="theme-input"
                            />
                            <FieldError name="phone" />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-foreground">
                                Primary fitness goal *
                            </label>
                            <Field as="select" name="goal" className="theme-input">
                                <option value="">Select your goal</option>
                                <option value="weight-loss">Weight loss</option>
                                <option value="muscle-building">Muscle building</option>
                                <option value="strength">Strength development</option>
                                <option value="general-fitness">General fitness</option>
                                <option value="conditioning">Aerobics & conditioning</option>
                                <option value="other">Other</option>
                            </Field>
                            <FieldError name="goal" />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-foreground">
                                Training experience *
                            </label>
                            <Field as="select" name="experience" className="theme-input">
                                <option value="">Select experience</option>
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">Intermediate</option>
                                <option value="advanced">Advanced</option>
                                <option value="returning">Returning after a break</option>
                            </Field>
                            <FieldError name="experience" />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-foreground">
                                Preferred training mode *
                            </label>
                            <Field as="select" name="trainingMode" className="theme-input">
                                <option value="">Select preference</option>
                                <option value="in-person">In-person training</option>
                                <option value="online">Online coaching</option>
                                <option value="hybrid">Hybrid coaching</option>
                                <option value="not-sure">Not sure yet</option>
                            </Field>
                            <FieldError name="trainingMode" />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-foreground">
                            Tell us a little more (optional)
                        </label>
                        <Field
                            as="textarea"
                            name="message"
                            rows={4}
                            placeholder="Share your goals, routine or any questions..."
                            className="theme-input resize-y"
                        />
                        <FieldError name="message" />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting || !isValid || !dirty}
                        className="inline-flex h-13 w-full items-center justify-center gap-3 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                        {submitting ? (
                            <>
                                <LoaderCircle className="animate-spin" size={18} />
                                Submitting...
                            </>
                        ) : (
                            <>
                                Request Free Assessment <ArrowRight size={18} />
                            </>
                        )}
                    </button>

                    <p className="text-xs leading-6 text-muted">
                        This is a demo website form. Your submission is stored only in
                        this browser and is not sent to a trainer or external service.
                    </p>
                </Form>
            )}
        </Formik>
    );
}