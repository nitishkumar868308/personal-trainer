
"use client";

import type { ReactNode, TdHTMLAttributes } from "react";
import { useEffect, useMemo, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays,
    Check, CheckCircle2, CreditCard, Dumbbell, Edit3, Eye,
    Plus, Search, Trash2, TrendingUp, Users, Utensils,
    Wallet, X, Download, Send, Save, RefreshCw,
} from "lucide-react";
import {
    Area, AreaChart, CartesianGrid, ResponsiveContainer,
    Tooltip, XAxis, YAxis, BarChart, Bar,
} from "recharts";
import type {
    AppDatabase, User, TrainingPackage, Booking, WorkoutPlan,
    NutritionPlan, FitnessProgress, Testimonial, GalleryImage,
} from "@/types";
import { getDatabase, saveDatabase } from "@/lib/storage/database";
import {
    addActivity, createAdminId, deleteAdminClient, deleteAdminPackage,
    saveAdminClient, saveAdminPackage, updateBookingStatus,
    saveWorkoutPlan, deleteWorkoutPlan, saveNutritionPlan,
    saveTestimonial, saveGalleryImage, sendAdminNotification,
} from "@/lib/admin/admin-data";
import {
    AdminButton, AdminCard, AdminEmpty, AdminPageHeader,
    AdminSearch, AdminStat, AdminStatus,
} from "@/components/admin/admin-ui";

type AdminPage =
    | "dashboard" | "clients" | "packages" | "bookings"
    | "workouts" | "nutrition" | "progress" | "payments"
    | "testimonials" | "gallery" | "website-content"
    | "notifications" | "activity-logs" | "reports"
    | "profile" | "settings";

const money = (value: number) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency", currency: "INR", maximumFractionDigits: 0,
    }).format(value);

const dateLabel = (value: string) =>
    new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric",
    });

const inputClass =
    "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-primary";

function Modal({
    title, onClose, children,
}: {
    title: string; onClose: () => void; children: React.ReactNode;
}) {
    return (
        <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
            <div className="my-auto w-full max-w-xl rounded-3xl border border-border bg-card p-6 shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-foreground">{title}</h2>
                    <button onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-surface"><X size={19} /></button>
                </div>
                {children}
            </div>
        </div>
    );
}

function ConfirmModal({
    title, message, onCancel, onConfirm,
}: {
    title: string; message: string; onCancel: () => void; onConfirm: () => void;
}) {
    return (
        <Modal title={title} onClose={onCancel}>
            <p className="text-sm leading-6 text-muted">{message}</p>
            <div className="mt-7 flex justify-end gap-3">
                <AdminButton variant="secondary" onClick={onCancel}>Cancel</AdminButton>
                <AdminButton variant="danger" onClick={onConfirm}>Delete permanently</AdminButton>
            </div>
        </Modal>
    );
}

function Table({
    headers, children,
}: {
    headers: string[]; children: React.ReactNode;
}) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                    <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                        {headers.map((h) => <th key={h} className="px-4 py-4 font-semibold">{h}</th>)}
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">{children}</tbody>
            </table>
        </div>
    );
}

function TableCell({
    children,
    className = "",
    ...props
}: TdHTMLAttributes<HTMLTableCellElement> & {
    children: ReactNode;
}) {
    return (
        <td
            {...props}
            className={`px-4 py-4 text-sm text-foreground ${className}`}
        >
            {children}
        </td>
    );
}

export default function AdminPages({ page }: { page: AdminPage }) {
    const [db, setDb] = useState<AppDatabase | null>(null);
    const [query, setQuery] = useState("");
    const [modal, setModal] = useState<React.ReactNode>(null);
    const [deleteTarget, setDeleteTarget] = useState<{ type: string; id: string } | null>(null);

    const refresh = () => setDb(getDatabase());

    useEffect(() => {
        refresh();
    }, []);

    const clients = useMemo(
        () => (db?.users ?? []).filter((u) => u.role === "client"),
        [db]
    );

    if (!db) {
        return <div className="flex min-h-80 items-center justify-center text-muted">Loading trainer workspace...</div>;
    }

    function filtered<T extends object>(
        items: T[],
        fields: (keyof T)[]
    ): T[] {
        const search = query.trim().toLowerCase();

        if (!search) return items;

        return items.filter((item) =>
            fields.some((field) => {
                const value = item[field];

                return (
                    value !== null &&
                    value !== undefined &&
                    String(value).toLowerCase().includes(search)
                );
            })
        );
    }

    function saveAndRefresh(next: AppDatabase) {
        saveDatabase(next);
        setDb(next);
    }

    function askDelete(type: string, id: string) {
        setDeleteTarget({ type, id });
    }

    function confirmDelete() {
        if (!deleteTarget) return;

        if (deleteTarget.type === "client") deleteAdminClient(deleteTarget.id);
        if (deleteTarget.type === "package") deleteAdminPackage(deleteTarget.id);
        if (deleteTarget.type === "workout") deleteWorkoutPlan(deleteTarget.id);

        setDeleteTarget(null);
        refresh();
        toast.success("Record deleted.");
    }

    function openClientForm(client?: User) {
        const initial = client ?? {
            id: createAdminId("client"),
            fullName: "",
            email: "",
            phone: "",
            role: "client" as const,
            status: "active" as const,
            fitnessGoal: "General Fitness" as const,
            preferredTime: "Morning",
            joinedAt: new Date().toISOString(),
        };

        setModal(
            <Modal title={client ? "Edit client" : "Add new client"} onClose={() => setModal(null)}>
                <Formik
                    initialValues={{
                        fullName: initial.fullName,
                        email: initial.email,
                        phone: initial.phone,
                        fitnessGoal: initial.fitnessGoal ?? "General Fitness",
                        preferredTime: initial.preferredTime ?? "Morning",
                        status: initial.status,
                    }}
                    validationSchema={Yup.object({
                        fullName: Yup.string().required("Name is required"),
                        email: Yup.string().email("Enter a valid email").required("Email is required"),
                        phone: Yup.string().required("Phone is required"),
                    })}
                    onSubmit={(values) => {
                        saveAdminClient({ ...initial, ...values, role: "client" });
                        refresh();
                        setModal(null);
                        toast.success("Client saved successfully.");
                    }}
                >
                    {() => (
                        <Form className="space-y-4">
                            <Field name="fullName" placeholder="Full name" className={inputClass} />
                            <Field name="email" type="email" placeholder="Email address" className={inputClass} />
                            <Field name="phone" placeholder="Phone number" className={inputClass} />
                            <Field as="select" name="fitnessGoal" className={inputClass}>
                                {["Weight Loss", "Muscle Building", "Strength Improvement", "General Fitness", "Flexibility", "Endurance"].map((g) => <option key={g}>{g}</option>)}
                            </Field>
                            <Field as="select" name="preferredTime" className={inputClass}>
                                {["Morning", "Afternoon", "Evening"].map((t) => <option key={t}>{t}</option>)}
                            </Field>
                            <Field as="select" name="status" className={inputClass}>
                                {["active", "inactive", "pending"].map((s) => <option key={s}>{s}</option>)}
                            </Field>
                            <div className="flex justify-end gap-3 pt-2">
                                <AdminButton variant="secondary" onClick={() => setModal(null)}>Cancel</AdminButton>
                                <AdminButton type="submit"><Save size={16} /> Save client</AdminButton>
                            </div>
                        </Form>
                    )}
                </Formik>
            </Modal>
        );
    }

    function openPackageForm(item?: TrainingPackage) {
        const initial = item ?? {
            id: createAdminId("package"),
            name: "",
            slug: "",
            description: "",
            durationDays: 30,
            sessions: 8,
            price: 2999,
            features: ["Personalised plan", "Progress tracking"],
            popular: false,
            active: true,
        };

        setModal(
            <Modal title={item ? "Edit package" : "Create package"} onClose={() => setModal(null)}>
                <Formik
                    initialValues={{
                        name: initial.name,
                        description: initial.description,
                        durationDays: initial.durationDays,
                        sessions: initial.sessions,
                        price: initial.price,
                        active: initial.active,
                        popular: initial.popular,
                    }}
                    validationSchema={Yup.object({
                        name: Yup.string().required("Package name is required"),
                        price: Yup.number().min(1).required("Price is required"),
                        durationDays: Yup.number().min(1).required(),
                        sessions: Yup.number().min(1).required(),
                    })}
                    onSubmit={(values) => {
                        saveAdminPackage({
                            ...initial,
                            ...values,
                            slug: values.name.toLowerCase().trim().replace(/\s+/g, "-"),
                        });
                        refresh();
                        setModal(null);
                        toast.success("Package saved.");
                    }}
                >
                    {() => (
                        <Form className="space-y-4">
                            <Field name="name" placeholder="Package name" className={inputClass} />
                            <Field as="textarea" name="description" placeholder="Description" rows={3} className={inputClass} />
                            <div className="grid grid-cols-3 gap-3">
                                <Field name="price" type="number" placeholder="Price ₹" className={inputClass} />
                                <Field name="durationDays" type="number" placeholder="Days" className={inputClass} />
                                <Field name="sessions" type="number" placeholder="Sessions" className={inputClass} />
                            </div>
                            <label className="flex items-center gap-2 text-sm text-foreground"><Field type="checkbox" name="popular" /> Mark as popular</label>
                            <label className="flex items-center gap-2 text-sm text-foreground"><Field type="checkbox" name="active" /> Package active</label>
                            <div className="flex justify-end gap-3">
                                <AdminButton variant="secondary" onClick={() => setModal(null)}>Cancel</AdminButton>
                                <AdminButton type="submit"><Save size={16} /> Save package</AdminButton>
                            </div>
                        </Form>
                    )}
                </Formik>
            </Modal>
        );
    }

    const pageConfig: Record<AdminPage, { title: string; description: string; eyebrow: string }> = {
        dashboard: { title: "Good morning, Trainer", description: "Here's what's happening in your fitness business today.", eyebrow: "WORKSPACE OVERVIEW" },
        clients: { title: "Client Management", description: "Manage your trainees, goals, contact details and account status.", eyebrow: "RELATIONSHIPS" },
        packages: { title: "Training Packages", description: "Create and manage coaching plans, pricing and availability.", eyebrow: "YOUR OFFERINGS" },
        bookings: { title: "Bookings & Sessions", description: "Review session requests and manage your training calendar.", eyebrow: "SCHEDULE" },
        workouts: { title: "Workout Plans", description: "Monitor and manage workout programmes assigned to clients.", eyebrow: "TRAINING" },
        nutrition: { title: "Nutrition Plans", description: "Review nutrition programmes and meal guidance.", eyebrow: "NUTRITION" },
        progress: { title: "Fitness Progress", description: "Track client measurements and workout consistency.", eyebrow: "PERFORMANCE" },
        payments: { title: "Payments & Revenue", description: "Review demo transactions and package revenue.", eyebrow: "FINANCE" },
        testimonials: { title: "Testimonials", description: "Manage client feedback and success stories. Demo stories are labelled.", eyebrow: "SOCIAL PROOF" },
        gallery: { title: "Fitness Gallery", description: "Manage images and visual content displayed on your website.", eyebrow: "MEDIA" },
        "website-content": { title: "Website Content", description: "Manage the public website's trainer profile and contact information.", eyebrow: "BRAND EXPERIENCE" },
        notifications: { title: "Notifications", description: "Send announcements and coaching updates to clients.", eyebrow: "COMMUNICATION" },
        "activity-logs": { title: "Activity Logs", description: "Review recent changes made in the trainer workspace.", eyebrow: "AUDIT TRAIL" },
        reports: { title: "Reports & Analytics", description: "Explore revenue, client growth and booking performance.", eyebrow: "INSIGHTS" },
        profile: { title: "Trainer Profile", description: "Manage the trainer information shown across the platform.", eyebrow: "YOUR ACCOUNT" },
        settings: { title: "Workspace Settings", description: "Manage demo workspace preferences and data.", eyebrow: "PREFERENCES" },
    };

    const config = pageConfig[page];

    return (
        <div className="space-y-7">
            <AdminPageHeader
                eyebrow={config.eyebrow}
                title={config.title}
                description={config.description}
                action={
                    page === "clients" ? <AdminButton onClick={() => openClientForm()}><Plus size={16} /> Add client</AdminButton> :
                        page === "packages" ? <AdminButton onClick={() => openPackageForm()}><Plus size={16} /> Create package</AdminButton> :
                            page === "notifications" ? <AdminButton onClick={() => {
                                setModal(
                                    <Modal title="Send client notification" onClose={() => setModal(null)}>
                                        <Formik
                                            initialValues={{ userId: clients[0]?.id ?? "", title: "", message: "" }}
                                            validationSchema={Yup.object({
                                                userId: Yup.string().required(),
                                                title: Yup.string().required("Title is required"),
                                                message: Yup.string().required("Message is required"),
                                            })}
                                            onSubmit={(values) => {
                                                sendAdminNotification(values.userId, values.title, values.message);
                                                refresh();
                                                setModal(null);
                                                toast.success("Notification sent.");
                                            }}
                                        >
                                            {() => (
                                                <Form className="space-y-4">
                                                    <Field as="select" name="userId" className={inputClass}>
                                                        {clients.map((c) => <option key={c.id} value={c.id}>{c.fullName}</option>)}
                                                    </Field>
                                                    <Field name="title" placeholder="Notification title" className={inputClass} />
                                                    <Field as="textarea" name="message" rows={4} placeholder="Write your message..." className={inputClass} />
                                                    <div className="flex justify-end"><AdminButton type="submit"><Send size={16} /> Send notification</AdminButton></div>
                                                </Form>
                                            )}
                                        </Formik>
                                    </Modal>
                                );
                            }}><Plus size={16} /> New notification</AdminButton> :
                                undefined
                }
            />

            {page === "dashboard" && (
                <>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <AdminStat label="Total clients" value={clients.length} note="Registered trainees" icon={<Users />} />
                        <AdminStat label="Active packages" value={db.packages.filter(p => p.active).length} note="Available coaching plans" icon={<Dumbbell />} />
                        <AdminStat label="Pending bookings" value={db.bookings.filter(b => b.status === "pending").length} note="Awaiting your review" icon={<CalendarDays />} />
                        <AdminStat label="Successful revenue" value={money(db.payments.filter(p => p.status === "successful").reduce((s, p) => s + p.amount, 0))} note="Demo transaction records" icon={<Wallet />} />
                    </div>

                    <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                        <AdminCard>
                            <div className="mb-6 flex items-center justify-between">
                                <div><h2 className="font-bold text-foreground">Revenue overview</h2><p className="mt-1 text-xs text-muted">Illustrative demo analytics</p></div>
                                <span className="rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Last 6 months</span>
                            </div>
                            <div className="h-[280px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={[
                                        { month: "Jul", revenue: 18000 }, { month: "Aug", revenue: 24000 },
                                        { month: "Sep", revenue: 21000 }, { month: "Oct", revenue: 32000 },
                                        { month: "Nov", revenue: 38000 }, { month: "Dec", revenue: 46000 },
                                    ]}>
                                        <defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C25A37" stopOpacity={0.35} /><stop offset="95%" stopColor="#C25A37" stopOpacity={0} /></linearGradient></defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                        <XAxis dataKey="month" stroke="var(--muted)" />
                                        <YAxis stroke="var(--muted)" />
                                        <Tooltip />
                                        <Area type="monotone" dataKey="revenue" stroke="#C25A37" strokeWidth={3} fill="url(#revenueFill)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </AdminCard>

                        <AdminCard>
                            <h2 className="font-bold text-foreground">Recent activity</h2>
                            <div className="mt-5 space-y-5">
                                {db.activityLogs.slice(0, 6).map((log) => (
                                    <div key={log.id} className="flex gap-3">
                                        <div className="mt-1 rounded-lg bg-primary/10 p-2 text-primary"><Activity size={15} /></div>
                                        <div className="min-w-0"><p className="text-sm font-semibold text-foreground">{log.action}</p><p className="mt-1 text-xs text-muted">{log.description}</p><p className="mt-1 text-[10px] text-muted">{dateLabel(log.createdAt)}</p></div>
                                    </div>
                                ))}
                                {!db.activityLogs.length && <AdminEmpty message="Your recent admin actions will appear here." />}
                            </div>
                        </AdminCard>
                    </div>

                    <AdminCard>
                        <div className="mb-5 flex items-center justify-between"><h2 className="font-bold text-foreground">Latest clients</h2><span className="text-xs text-muted">{clients.length} total</span></div>
                        <Table headers={["CLIENT", "GOAL", "PACKAGE", "STATUS", "JOINED"]}>
                            {clients.slice(0, 5).map((c) => (
                                <tr key={c.id}>
                                    <TableCell><p className="font-semibold">{c.fullName}</p><p className="text-xs text-muted">{c.email}</p></TableCell>
                                    <TableCell>{c.fitnessGoal ?? "Not set"}</TableCell>
                                    <TableCell>{db.packages.find(p => p.id === c.packageId)?.name ?? "No package"}</TableCell>
                                    <TableCell><AdminStatus value={c.status} /></TableCell>
                                    <TableCell>{dateLabel(c.joinedAt)}</TableCell>
                                </tr>
                            ))}
                        </Table>
                    </AdminCard>
                </>
            )}

            {page === "clients" && (
                <AdminCard>
                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div><h2 className="font-bold text-foreground">All clients</h2><p className="mt-1 text-xs text-muted">{clients.length} client records</p></div>
                        <AdminSearch value={query} onChange={setQuery} placeholder="Search clients..." />
                    </div>
                    <Table headers={["CLIENT", "CONTACT", "FITNESS GOAL", "PACKAGE", "STATUS", "ACTIONS"]}>
                        {filtered(clients, ["fullName", "email", "phone", "fitnessGoal"]).map((c) => (
                            <tr key={c.id}>
                                <TableCell><p className="font-semibold">{c.fullName}</p><p className="text-xs text-muted">{c.id}</p></TableCell>
                                <TableCell><p>{c.email}</p><p className="text-xs text-muted">{c.phone}</p></TableCell>
                                <TableCell>{c.fitnessGoal ?? "—"}</TableCell>
                                <TableCell>{db.packages.find(p => p.id === c.packageId)?.name ?? "—"}</TableCell>
                                <TableCell><AdminStatus value={c.status} /></TableCell>
                                <TableCell><div className="flex gap-2"><button onClick={() => openClientForm(c)} className="rounded-lg p-2 text-primary hover:bg-primary/10"><Edit3 size={16} /></button><button onClick={() => askDelete("client", c.id)} className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"><Trash2 size={16} /></button></div></TableCell>
                            </tr>
                        ))}
                    </Table>
                    {!clients.length && <AdminEmpty message="Add your first client to start managing coaching relationships." />}
                </AdminCard>
            )}

            {page === "packages" && (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {db.packages.map((p) => (
                        <AdminCard key={p.id} className="relative overflow-hidden">
                            {p.popular && <span className="absolute right-4 top-4 rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase text-primary">Popular</span>}
                            <p className="text-xs font-bold uppercase tracking-widest text-muted">{p.durationDays} days · {p.sessions} sessions</p>
                            <h2 className="mt-3 text-xl font-bold text-foreground">{p.name}</h2>
                            <p className="mt-2 min-h-10 text-sm text-muted">{p.description}</p>
                            <p className="mt-5 text-3xl font-black text-foreground">{money(p.price)}</p>
                            <div className="my-5 space-y-2">{p.features.map((f) => <p key={f} className="flex items-center gap-2 text-sm text-muted"><Check size={15} className="text-primary" />{f}</p>)}</div>
                            <div className="flex items-center justify-between border-t border-border pt-4"><AdminStatus value={p.active ? "active" : "inactive"} /><div className="flex gap-2"><button onClick={() => openPackageForm(p)} className="rounded-lg p-2 text-primary hover:bg-primary/10"><Edit3 size={16} /></button><button onClick={() => askDelete("package", p.id)} className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"><Trash2 size={16} /></button></div></div>
                        </AdminCard>
                    ))}
                    {!db.packages.length && <AdminEmpty message="Create your first training package." />}
                </div>
            )}

            {page === "bookings" && (
                <AdminCard>
                    <div className="mb-5 flex items-center justify-between"><h2 className="font-bold text-foreground">Session requests</h2><AdminSearch value={query} onChange={setQuery} placeholder="Search booking..." /></div>
                    <Table headers={["CLIENT", "SESSION", "DATE & TIME", "STATUS", "UPDATE STATUS"]}>
                        {filtered(db.bookings as unknown as { [key: string]: unknown }[], ["sessionType", "date", "time", "status"]).map((raw) => {
                            const b = raw as unknown as Booking;
                            const client = clients.find(c => c.id === b.clientId);
                            return <tr key={b.id}><TableCell><p className="font-semibold">{client?.fullName ?? "Unknown client"}</p><p className="text-xs text-muted">{b.clientId}</p></TableCell><TableCell>{b.sessionType}</TableCell><TableCell>{b.date} · {b.time}</TableCell><TableCell><AdminStatus value={b.status} /></TableCell><TableCell><select value={b.status} onChange={(e) => { updateBookingStatus(b.id, e.target.value as Booking["status"]); refresh(); toast.success("Booking status updated."); }} className={`${inputClass} max-w-40 py-2`}><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></TableCell></tr>;
                        })}
                    </Table>
                    {!db.bookings.length && <AdminEmpty message="New session requests will appear here." />}
                </AdminCard>
            )}

            {page === "workouts" && (
                <AdminCard>
                    <div className="mb-5 flex items-center justify-between"><h2 className="font-bold text-foreground">Assigned workout plans</h2><span className="text-xs text-muted">{db.workoutPlans.length} plans</span></div>
                    <Table headers={["PLAN", "CLIENT", "EXERCISES", "DAYS", "STATUS", "CREATED"]}>
                        {db.workoutPlans.map((p) => <tr key={p.id}><TableCell><p className="font-semibold">{p.title}</p><p className="text-xs text-muted">{p.description}</p></TableCell><TableCell>{clients.find(c => c.id === p.clientId)?.fullName ?? "Unknown"}</TableCell><TableCell>{p.exercises.length}</TableCell><TableCell>{p.workoutDays.join(", ")}</TableCell><TableCell><AdminStatus value={p.status} /></TableCell><TableCell>{dateLabel(p.createdAt)}</TableCell></tr>)}
                    </Table>
                    {!db.workoutPlans.length && <AdminEmpty message="Workout plans assigned to clients will appear here. You can also create plans from the client workflow." />}
                </AdminCard>
            )}

            {page === "nutrition" && (
                <AdminCard>
                    <h2 className="mb-5 font-bold text-foreground">Nutrition programmes</h2>
                    <Table headers={["PLAN", "CLIENT", "MEALS", "WATER TARGET", "STATUS"]}>
                        {db.nutritionPlans.map((p) => <tr key={p.id}><TableCell className="font-semibold">{p.title}</TableCell><TableCell>{clients.find(c => c.id === p.clientId)?.fullName ?? "Unknown"}</TableCell><TableCell>{p.meals.length}</TableCell><TableCell>{p.dailyWaterTarget}</TableCell><TableCell><AdminStatus value={p.status} /></TableCell></tr>)}
                    </Table>
                    {!db.nutritionPlans.length && <AdminEmpty message="Nutrition plans will appear here when assigned to clients." />}
                </AdminCard>
            )}

            {page === "progress" && (
                <AdminCard>
                    <h2 className="mb-5 font-bold text-foreground">Client progress records</h2>
                    <Table headers={["CLIENT", "WEIGHT", "HEIGHT", "WAIST", "CHEST", "WORKOUTS", "RECORDED"]}>
                        {db.progress.map((p) => <tr key={p.id}><TableCell className="font-semibold">{clients.find(c => c.id === p.clientId)?.fullName ?? "Unknown"}</TableCell><TableCell>{p.weight} kg</TableCell><TableCell>{p.height ?? "—"}</TableCell><TableCell>{p.waist ?? "—"}</TableCell><TableCell>{p.chest ?? "—"}</TableCell><TableCell>{p.workoutCompleted}</TableCell><TableCell>{dateLabel(p.recordedAt)}</TableCell></tr>)}
                    </Table>
                    {!db.progress.length && <AdminEmpty message="Client progress measurements will appear here." />}
                </AdminCard>
            )}

            {page === "payments" && (
                <AdminCard>
                    <div className="mb-5 grid gap-4 sm:grid-cols-3">
                        <div><p className="text-xs text-muted">Successful payments</p><p className="mt-1 text-2xl font-bold">{money(db.payments.filter(p => p.status === "successful").reduce((s, p) => s + p.amount, 0))}</p></div>
                        <div><p className="text-xs text-muted">Transactions</p><p className="mt-1 text-2xl font-bold">{db.payments.length}</p></div>
                        <div><p className="text-xs text-muted">Pending</p><p className="mt-1 text-2xl font-bold">{db.payments.filter(p => p.status === "pending").length}</p></div>
                    </div>
                    <Table headers={["REFERENCE", "CLIENT", "PACKAGE", "AMOUNT", "METHOD", "STATUS", "DATE"]}>
                        {db.payments.map((p) => <tr key={p.id}><TableCell className="font-mono text-xs">{p.transactionReference}</TableCell><TableCell>{clients.find(c => c.id === p.clientId)?.fullName ?? "Unknown"}</TableCell><TableCell>{db.packages.find(x => x.id === p.packageId)?.name ?? "Package"}</TableCell><TableCell className="font-semibold">{money(p.amount)}</TableCell><TableCell>{p.paymentMethod}</TableCell><TableCell><AdminStatus value={p.status} /></TableCell><TableCell>{dateLabel(p.createdAt)}</TableCell></tr>)}
                    </Table>
                    {!db.payments.length && <AdminEmpty message="Payment records from demo package purchases will appear here." />}
                    <p className="mt-4 text-xs text-muted">Demo records only. No real payment gateway is connected.</p>
                </AdminCard>
            )}

            {page === "testimonials" && (
                <AdminCard>
                    <h2 className="mb-5 font-bold text-foreground">Client stories</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                        {db.testimonials.map((t) => <div key={t.clientName + t.content} className="rounded-xl border border-border bg-surface p-4"><div className="flex items-start justify-between"><div><p className="font-bold text-foreground">{t.clientName}</p><p className="text-xs text-muted">{t.designation}</p></div><AdminStatus value={t.active ? "active" : "inactive"} /></div><p className="mt-4 text-sm leading-6 text-muted">{t.content}</p>{t.isDemo && <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-amber-400">Demo testimonial</p>}</div>)}
                    </div>
                    {!db.testimonials.length && <AdminEmpty message="Client testimonials will appear here." />}
                </AdminCard>
            )}

            {page === "gallery" && (
                <AdminCard>
                    <h2 className="mb-5 font-bold text-foreground">Gallery media</h2>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {db.gallery.map((g) => <div key={g.id} className="overflow-hidden rounded-xl border border-border"><div className="aspect-video bg-surface"><img src={g.image} alt={g.title} className="h-full w-full object-cover" /></div><div className="p-4"><p className="font-semibold">{g.title}</p><p className="mt-1 text-xs text-muted">{g.category}</p></div></div>)}
                    </div>
                    {!db.gallery.length && <AdminEmpty message="Gallery images will appear here." />}
                </AdminCard>
            )}

            {page === "website-content" && (
                <AdminCard>
                    <h2 className="mb-5 font-bold text-foreground">Public website settings</h2>
                    <Formik
                        enableReinitialize
                        initialValues={db.websiteContent}
                        validationSchema={Yup.object({
                            brandName: Yup.string().required(),
                            heroTitle: Yup.string().required(),
                            trainerName: Yup.string().required(),
                            email: Yup.string().email().required(),
                        })}
                        onSubmit={(values) => {
                            saveAndRefresh({ ...getDatabase(), websiteContent: values });
                            addActivity("Website content updated", "Public website details were changed.");
                            refresh();
                            toast.success("Website content updated.");
                        }}
                    >
                        {() => <Form className="grid gap-4 md:grid-cols-2">
                            {Object.keys(db.websiteContent).map((key) => (
                                <label key={key} className="space-y-2 text-xs font-semibold capitalize text-muted">
                                    {key.replace(/([A-Z])/g, " $1")}
                                    <Field name={key} as={["heroDescription", "trainerIntroduction"].includes(key) ? "textarea" : "input"} className={inputClass} rows={3} />
                                </label>
                            ))}
                            <div className="md:col-span-2"><AdminButton type="submit"><Save size={16} /> Save website content</AdminButton></div>
                        </Form>}
                    </Formik>
                </AdminCard>
            )}

            {page === "notifications" && (
                <AdminCard>
                    <h2 className="mb-5 font-bold text-foreground">Notification history</h2>
                    <div className="space-y-3">
                        {db.notifications.map((n) => <div key={n.id} className="rounded-xl border border-border bg-surface p-4"><div className="flex flex-wrap justify-between gap-2"><p className="font-semibold">{n.title}</p><AdminStatus value={n.read ? "completed" : "pending"} /></div><p className="mt-2 text-sm text-muted">{n.message}</p><p className="mt-2 text-xs text-muted">Recipient: {clients.find(c => c.id === n.userId)?.fullName ?? n.userId} · {dateLabel(n.createdAt)}</p></div>)}
                    </div>
                    {!db.notifications.length && <AdminEmpty message="Notifications sent from the admin workspace will appear here." />}
                </AdminCard>
            )}

            {page === "activity-logs" && (
                <AdminCard>
                    <h2 className="mb-5 font-bold text-foreground">Workspace activity</h2>
                    <div className="space-y-4">
                        {db.activityLogs.map((log) => <div key={log.id} className="flex gap-3 border-b border-border pb-4"><div className="rounded-xl bg-primary/10 p-2 text-primary"><Activity size={17} /></div><div><p className="text-sm font-semibold">{log.action}</p><p className="mt-1 text-sm text-muted">{log.description}</p><p className="mt-1 text-xs text-muted">{dateLabel(log.createdAt)}</p></div></div>)}
                    </div>
                    {!db.activityLogs.length && <AdminEmpty message="Admin actions will be recorded here." />}
                </AdminCard>
            )}

            {page === "reports" && (
                <>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <AdminStat label="Total clients" value={clients.length} icon={<Users />} />
                        <AdminStat label="Total bookings" value={db.bookings.length} icon={<CalendarDays />} />
                        <AdminStat label="Workout plans" value={db.workoutPlans.length} icon={<Dumbbell />} />
                        <AdminStat label="Revenue" value={money(db.payments.filter(p => p.status === "successful").reduce((s, p) => s + p.amount, 0))} icon={<Wallet />} />
                    </div>
                    <AdminCard>
                        <h2 className="mb-5 font-bold">Booking status distribution</h2>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={["pending", "approved", "completed", "rejected", "cancelled"].map(status => ({ status, count: db.bookings.filter(b => b.status === status).length }))}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                    <XAxis dataKey="status" stroke="var(--muted)" />
                                    <YAxis allowDecimals={false} stroke="var(--muted)" />
                                    <Tooltip />
                                    <Bar dataKey="count" fill="#C25A37" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </AdminCard>
                    <p className="text-xs text-muted">Analytics use the records currently stored in this browser. Revenue charts on the dashboard are illustrative demo data.</p>
                </>
            )}

            {page === "profile" && (
                <AdminCard>
                    <h2 className="mb-5 font-bold">Trainer details</h2>
                    <Formik
                        enableReinitialize
                        initialValues={{
                            trainerName: db.websiteContent.trainerName,
                            email: db.websiteContent.email,
                            phone: db.websiteContent.phone,
                            trainerIntroduction: db.websiteContent.trainerIntroduction,
                        }}
                        validationSchema={Yup.object({
                            trainerName: Yup.string().required(),
                            email: Yup.string().email().required(),
                        })}
                        onSubmit={(values) => {
                            saveAndRefresh({
                                ...getDatabase(),
                                websiteContent: { ...getDatabase().websiteContent, ...values },
                            });
                            addActivity("Trainer profile updated", "Trainer profile details were updated.");
                            refresh();
                            toast.success("Trainer profile saved.");
                        }}
                    >
                        {() => <Form className="max-w-2xl space-y-4">
                            <label className="block text-sm text-muted">Trainer name<Field name="trainerName" className={`${inputClass} mt-2`} /></label>
                            <label className="block text-sm text-muted">Email<Field name="email" className={`${inputClass} mt-2`} /></label>
                            <label className="block text-sm text-muted">Phone<Field name="phone" className={`${inputClass} mt-2`} /></label>
                            <label className="block text-sm text-muted">Introduction<Field as="textarea" rows={5} name="trainerIntroduction" className={`${inputClass} mt-2`} /></label>
                            <AdminButton type="submit"><Save size={16} /> Save profile</AdminButton>
                        </Form>}
                    </Formik>
                </AdminCard>
            )}

            {page === "settings" && (
                <div className="grid gap-5 lg:grid-cols-2">
                    <AdminCard>
                        <h2 className="font-bold">Workspace information</h2>
                        <p className="mt-2 text-sm text-muted">This is a frontend-only demo workspace. Data is stored in this browser using LocalStorage.</p>
                        <div className="mt-5 space-y-3 text-sm"><div className="flex justify-between"><span className="text-muted">Storage</span><strong>LocalStorage</strong></div><div className="flex justify-between"><span className="text-muted">Backend</span><strong>Not connected</strong></div><div className="flex justify-between"><span className="text-muted">Payment gateway</span><strong>Demo only</strong></div></div>
                    </AdminCard>
                    <AdminCard>
                        <h2 className="font-bold">Reset demo data</h2>
                        <p className="mt-2 text-sm text-muted">Resetting will restore the original seed data and remove changes made in this browser.</p>
                        <AdminButton variant="danger" onClick={() => setModal(
                            <ConfirmModal
                                title="Reset demo workspace?"
                                message="This will permanently replace the current browser demo data with the original seed data."
                                onCancel={() => setModal(null)}
                                onConfirm={() => {
                                    const { resetDatabase } = require("@/lib/storage/database");
                                    const fresh = resetDatabase();
                                    setDb(fresh);
                                    setModal(null);
                                    toast.success("Demo data reset.");
                                }}
                            />
                        )}><RefreshCw size={16} /> Reset demo data</AdminButton>
                    </AdminCard>
                </div>
            )}

            {deleteTarget && (
                <ConfirmModal
                    title="Delete this record?"
                    message="This action cannot be undone. The selected record will be removed from the demo database."
                    onCancel={() => setDeleteTarget(null)}
                    onConfirm={confirmDelete}
                />
            )}
            {modal}
        </div>
    );
}
