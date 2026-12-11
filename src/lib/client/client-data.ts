"use client";

import type {
    AppDatabase,
    FitnessProgress,
    User,
    Booking,
    Payment,
} from "@/types";
import { getDatabase, saveDatabase } from "@/lib/storage/database";
import { getCurrentUser } from "@/lib/auth/auth-service";
import {
    getStorageItem,
    setStorageItem,
} from "@/lib/storage/local-storage";
import { STORAGE_KEYS } from "@/lib/storage/storage-keys";

export type WorkoutChecks = Record<string, boolean>;

export function getClientUser(): User | null {
    const user = getCurrentUser();

    if (!user || user.role !== "client") return null;

    return user;
}

/**
 * Demo content sirf tab add hoga jab client-001 ke liye
 * workout aur nutrition plans abhi available nahi hain.
 */
export function ensureClientDemoData(clientId: string) {
    const database = getDatabase();

    if (clientId !== "client-001") return database;

    let updated = false;

    const workoutExists = database.workoutPlans.some(
        (plan) => plan.clientId === clientId
    );

    const nutritionExists = database.nutritionPlans.some(
        (plan) => plan.clientId === clientId
    );

    if (!workoutExists) {
        database.workoutPlans.push({
            id: "workout-demo-alex",
            clientId,
            title: "Foundation Strength Programme",
            description:
                "A demonstration training routine covering strength, mobility and general fitness.",
            workoutDays: ["Monday", "Tuesday", "Thursday", "Saturday"],
            status: "active",
            createdAt: new Date().toISOString(),
            exercises: [
                {
                    id: "exercise-001",
                    name: "Bodyweight Squats",
                    sets: 3,
                    repetitions: "12 reps",
                    instructions: "Maintain a comfortable range of motion and controlled movement.",
                },
                {
                    id: "exercise-002",
                    name: "Push-ups",
                    sets: 3,
                    repetitions: "8–10 reps",
                    instructions: "Use a variation that matches your current ability.",
                },
                {
                    id: "exercise-003",
                    name: "Plank",
                    sets: 3,
                    repetitions: "20–30 seconds",
                    instructions: "Maintain a comfortable, stable position.",
                },
                {
                    id: "exercise-004",
                    name: "Walking",
                    sets: 1,
                    repetitions: "15 minutes",
                    instructions: "Choose a comfortable pace and suitable route.",
                },
            ],
        });

        updated = true;
    }

    if (!nutritionExists) {
        database.nutritionPlans.push({
            id: "nutrition-demo-alex",
            clientId,
            title: "Balanced Daily Meal Guide",
            dailyWaterTarget: "As advised by your qualified professional",
            trainerNotes:
                "This is demonstration guidance, not a medical diet. Individual nutrition requirements can vary.",
            status: "active",
            meals: [
                {
                    id: "meal-001",
                    time: "7:30 AM",
                    title: "Breakfast",
                    guidance: "A balanced breakfast with a protein source and fruit.",
                },
                {
                    id: "meal-002",
                    time: "10:30 AM",
                    title: "Mid-morning",
                    guidance: "A light snack based on your preferences.",
                },
                {
                    id: "meal-003",
                    time: "1:30 PM",
                    title: "Lunch",
                    guidance: "A balanced meal with vegetables, protein and carbohydrates.",
                },
                {
                    id: "meal-004",
                    time: "5:00 PM",
                    title: "Evening Snack",
                    guidance: "A suitable snack to fit your daily routine.",
                },
                {
                    id: "meal-005",
                    time: "8:00 PM",
                    title: "Dinner",
                    guidance: "A balanced dinner with a variety of food groups.",
                },
            ],
        });

        updated = true;
    }

    if (
        !database.progress.some((item) => item.clientId === clientId)
    ) {
        const today = new Date();

        database.progress.push(
            {
                id: "progress-demo-001",
                clientId,
                weight: 82,
                waist: 92,
                workoutCompleted: 2,
                notes: "Demonstration starting measurement.",
                recordedAt: new Date(
                    today.getFullYear(),
                    today.getMonth() - 2,
                    5
                ).toISOString(),
            },
            {
                id: "progress-demo-002",
                clientId,
                weight: 81.5,
                waist: 91,
                workoutCompleted: 3,
                notes: "Demonstration progress entry.",
                recordedAt: new Date(
                    today.getFullYear(),
                    today.getMonth() - 1,
                    5
                ).toISOString(),
            },
            {
                id: "progress-demo-003",
                clientId,
                weight: 80.8,
                waist: 90,
                workoutCompleted: 4,
                notes: "Demonstration latest entry.",
                recordedAt: new Date().toISOString(),
            }
        );

        updated = true;
    }

    if (
        !database.notifications.some(
            (item) => item.userId === clientId
        )
    ) {
        database.notifications.push({
            id: "notification-demo-001",
            userId: clientId,
            title: "Welcome to your fitness portal",
            message:
                "Your demonstration workout and nutrition plans are ready to explore.",
            read: false,
            createdAt: new Date().toISOString(),
        });

        updated = true;
    }

    if (updated) {
        saveDatabase(database);
    }

    return database;
}

export function getClientDatabase(): AppDatabase {
    const user = getClientUser();

    if (!user) return getDatabase();

    return ensureClientDemoData(user.id);
}

export function updateClientProfile(
    clientId: string,
    values: Pick<User, "fullName" | "phone" | "fitnessGoal" | "preferredTime">
) {
    const database = getDatabase();

    const updatedUsers = database.users.map((user) =>
        user.id === clientId && user.role === "client"
            ? { ...user, ...values }
            : user
    );

    return saveDatabase({
        ...database,
        users: updatedUsers,
    });
}

export function createClientBooking(
    clientId: string,
    sessionType: string,
    date: string,
    time: string
): Booking {
    const database = getDatabase();

    const booking: Booking = {
        id: `booking-${Date.now()}`,
        clientId,
        sessionType,
        date,
        time,
        status: "pending",
        createdAt: new Date().toISOString(),
    };

    database.bookings.push(booking);
    saveDatabase(database);

    return booking;
}

export function cancelClientBooking(bookingId: string, clientId: string) {
    const database = getDatabase();

    database.bookings = database.bookings.map((booking) =>
        booking.id === bookingId && booking.clientId === clientId
            ? { ...booking, status: "cancelled" }
            : booking
    );

    return saveDatabase(database);
}

export function addClientProgress(
    clientId: string,
    values: Omit<FitnessProgress, "id" | "clientId" | "recordedAt">
) {
    const database = getDatabase();

    const entry: FitnessProgress = {
        ...values,
        id: `progress-${Date.now()}`,
        clientId,
        recordedAt: new Date().toISOString(),
    };

    database.progress.push(entry);
    saveDatabase(database);

    return entry;
}

export function markClientNotificationRead(notificationId: string) {
    const database = getDatabase();

    database.notifications = database.notifications.map((notification) =>
        notification.id === notificationId
            ? { ...notification, read: true }
            : notification
    );

    return saveDatabase(database);
}

export function createDemoPayment(
    clientId: string,
    packageId: string,
    amount: number
): Payment {
    const database = getDatabase();

    const payment: Payment = {
        id: `payment-${Date.now()}`,
        clientId,
        packageId,
        amount,
        transactionReference: `DEMO-${Date.now()}`,
        paymentMethod: "Demo Payment",
        status: "successful",
        createdAt: new Date().toISOString(),
    };

    database.payments.push(payment);

    saveDatabase(database);

    return payment;
}

export function getWorkoutChecks(): WorkoutChecks {
    return getStorageItem<WorkoutChecks>(
        STORAGE_KEYS.clientWorkoutChecks,
        {}
    );
}

export function toggleWorkoutCheck(checkId: string) {
    const checks = getWorkoutChecks();

    checks[checkId] = !checks[checkId];

    setStorageItem(STORAGE_KEYS.clientWorkoutChecks, checks);

    return checks;
}