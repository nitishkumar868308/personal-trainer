
"use client";

import type {
    AppDatabase,
    User,
    TrainingPackage,
    Booking,
    WorkoutPlan,
    NutritionPlan,
    Testimonial,
    GalleryImage,
    Notification,
} from "@/types";
import { getDatabase, saveDatabase } from "@/lib/storage/database";

export function getAdminDatabase(): AppDatabase {
    return getDatabase();
}

export function updateAdminDatabase(
    updater: (db: AppDatabase) => AppDatabase
): AppDatabase {
    const updated = updater(getDatabase());
    saveDatabase(updated);
    return updated;
}

export function createAdminId(prefix: string): string {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function addActivity(
    action: string,
    description: string,
    userId?: string
) {
    updateAdminDatabase((db) => ({
        ...db,
        activityLogs: [
            {
                id: createAdminId("activity"),
                action,
                description,
                userId,
                createdAt: new Date().toISOString(),
            },
            ...db.activityLogs,
        ],
    }));
}

export function saveAdminClient(client: User) {
    updateAdminDatabase((db) => {
        const exists = db.users.some((u) => u.id === client.id);
        return {
            ...db,
            users: exists
                ? db.users.map((u) => u.id === client.id ? client : u)
                : [...db.users, client],
        };
    });
    addActivity("Client updated", `${client.fullName} client record saved.`);
}

export function deleteAdminClient(id: string) {
    const db = getDatabase();
    const client = db.users.find((u) => u.id === id);

    updateAdminDatabase((current) => ({
        ...current,
        users: current.users.filter((u) => u.id !== id),
    }));

    addActivity("Client deleted", `${client?.fullName ?? "Client"} was deleted.`);
}

export function saveAdminPackage(item: TrainingPackage) {
    updateAdminDatabase((db) => {
        const exists = db.packages.some((p) => p.id === item.id);
        return {
            ...db,
            packages: exists
                ? db.packages.map((p) => p.id === item.id ? item : p)
                : [...db.packages, item],
        };
    });
    addActivity("Package saved", `${item.name} package was saved.`);
}

export function deleteAdminPackage(id: string) {
    const item = getDatabase().packages.find((p) => p.id === id);
    updateAdminDatabase((db) => ({
        ...db,
        packages: db.packages.filter((p) => p.id !== id),
    }));
    addActivity("Package deleted", `${item?.name ?? "Package"} was deleted.`);
}

export function updateBookingStatus(
    id: string,
    status: Booking["status"]
) {
    updateAdminDatabase((db) => ({
        ...db,
        bookings: db.bookings.map((b) =>
            b.id === id ? { ...b, status } : b
        ),
    }));
    addActivity("Booking updated", `Booking ${id} marked ${status}.`);
}

export function saveWorkoutPlan(item: WorkoutPlan) {
    updateAdminDatabase((db) => {
        const exists = db.workoutPlans.some((p) => p.id === item.id);
        return {
            ...db,
            workoutPlans: exists
                ? db.workoutPlans.map((p) => p.id === item.id ? item : p)
                : [...db.workoutPlans, item],
        };
    });
    addActivity("Workout plan saved", `${item.title} was saved.`);
}

export function deleteWorkoutPlan(id: string) {
    updateAdminDatabase((db) => ({
        ...db,
        workoutPlans: db.workoutPlans.filter((p) => p.id !== id),
    }));
    addActivity("Workout plan deleted", `Workout plan ${id} was deleted.`);
}

export function saveNutritionPlan(item: NutritionPlan) {
    updateAdminDatabase((db) => {
        const exists = db.nutritionPlans.some((p) => p.id === item.id);
        return {
            ...db,
            nutritionPlans: exists
                ? db.nutritionPlans.map((p) => p.id === item.id ? item : p)
                : [...db.nutritionPlans, item],
        };
    });
    addActivity("Nutrition plan saved", `${item.title} was saved.`);
}

export function saveTestimonial(item: Testimonial) {
    updateAdminDatabase((db) => {
        const exists = db.testimonials.some((t) => t.id === item.id);
        return {
            ...db,
            testimonials: exists
                ? db.testimonials.map((t) => t.id === item.id ? item : t)
                : [...db.testimonials, item],
        };
    });
    addActivity("Testimonial saved", `${item.clientName}'s testimonial was saved.`);
}

export function saveGalleryImage(item: GalleryImage) {
    updateAdminDatabase((db) => {
        const exists = db.gallery.some((g) => g.id === item.id);
        return {
            ...db,
            gallery: exists
                ? db.gallery.map((g) => g.id === item.id ? item : g)
                : [...db.gallery, item],
        };
    });
    addActivity("Gallery updated", `${item.title} was saved.`);
}

export function sendAdminNotification(
    userId: string,
    title: string,
    message: string
) {
    const notification: Notification = {
        id: createAdminId("notification"),
        userId,
        title,
        message,
        read: false,
        createdAt: new Date().toISOString(),
    };

    updateAdminDatabase((db) => ({
        ...db,
        notifications: [notification, ...db.notifications],
    }));

    addActivity("Notification sent", `${title} was sent to ${userId}.`);
}
