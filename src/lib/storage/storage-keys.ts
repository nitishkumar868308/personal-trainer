export const STORAGE_KEYS = {
    database: "pt-platform-database-v1",

    auth: {
        admin: "pt-admin-session-v1",
        client: "pt-client-session-v1",
        session: "pt-auth-session-v1",
        credentials: "pt-auth-credentials-v1",
    },

    themes: {
        public: "pt-public-theme-v1",
        client: "pt-client-theme-v1",
        admin: "pt-admin-theme-v1",
    },

    clientWorkoutChecks: "pt-client-workout-checks-v1",
} as const;