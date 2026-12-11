
export type UserRole = "admin" | "client";

export type AccountStatus = "active" | "inactive" | "pending";

export type FitnessGoal =
    | "Weight Loss"
    | "Muscle Building"
    | "Strength Improvement"
    | "General Fitness"
    | "Flexibility"
    | "Endurance";

export type ThemeMode = "light" | "dark";

export type TrainingService = {
    id: string;
    title: string;
    slug: string;
    description: string;
    image: string;
    benefits: string[];
    active: boolean;
};

export type TrainingPackage = {
    id: string;
    name: string;
    slug: string;
    description: string;
    durationDays: number;
    sessions: number;
    price: number;
    features: string[];
    popular: boolean;
    active: boolean;
};

export type User = {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    role: UserRole;
    status: AccountStatus;
    fitnessGoal?: FitnessGoal;
    preferredTime?: string;
    packageId?: string;
    joinedAt: string;
};

export type BookingStatus =
    | "pending"
    | "approved"
    | "rejected"
    | "completed"
    | "cancelled";

export type Booking = {
    id: string;
    clientId: string;
    sessionType: string;
    date: string;
    time: string;
    status: BookingStatus;
    trainerNotes?: string;
    createdAt: string;
};

export type PaymentStatus =
    | "pending"
    | "successful"
    | "failed";

export type Payment = {
    id: string;
    clientId: string;
    packageId: string;
    amount: number;
    transactionReference: string;
    paymentMethod: string;
    status: PaymentStatus;
    createdAt: string;
};

export type Exercise = {
    id: string;
    name: string;
    sets: number;
    repetitions: string;
    instructions: string;
};

export type WorkoutPlan = {
    id: string;
    clientId: string;
    title: string;
    description: string;
    exercises: Exercise[];
    workoutDays: string[];
    status: "active" | "completed" | "draft";
    createdAt: string;
};

export type NutritionMeal = {
    id: string;
    time: string;
    title: string;
    guidance: string;
};

export type NutritionPlan = {
    id: string;
    clientId: string;
    title: string;
    meals: NutritionMeal[];
    dailyWaterTarget: string;
    trainerNotes: string;
    status: "active" | "completed" | "draft";
};

export type FitnessProgress = {
    id: string;
    clientId: string;
    weight: number;
    height?: number;
    waist?: number;
    chest?: number;
    workoutCompleted: number;
    notes: string;
    recordedAt: string;
};

export type Notification = {
    id: string;
    userId: string;
    title: string;
    message: string;
    read: boolean;
    createdAt: string;
};

export type Testimonial = {
    id: string;
    clientName: string;
    content: string;
    designation: string;
    image: string;
    isDemo: boolean;
    active: boolean;
};

export type GalleryImage = {
    id: string;
    image: string;
    title: string;
    category: string;
};

export type WebsiteContent = {
    brandName: string;
    heroTitle: string;
    heroDescription: string;
    trainerName: string;
    trainerIntroduction: string;
    email: string;
    phone: string;
    whatsapp: string;
    facebook: string;
    tiktok: string;
    businessHours: string;
};

export type ActivityLog = {
    id: string;
    action: string;
    description: string;
    userId?: string;
    createdAt: string;
};

export type AppDatabase = {
    users: User[];
    services: TrainingService[];
    packages: TrainingPackage[];
    bookings: Booking[];
    payments: Payment[];
    workoutPlans: WorkoutPlan[];
    nutritionPlans: NutritionPlan[];
    progress: FitnessProgress[];
    notifications: Notification[];
    testimonials: Testimonial[];
    gallery: GalleryImage[];
    websiteContent: WebsiteContent;
    activityLogs: ActivityLog[];
};
