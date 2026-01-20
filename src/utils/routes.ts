
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    DASHBOARD: {
        ADMIN: '/dashboard/admin',
        MANAGER: '/dashboard/manager',
        DEVELOPER: '/dashboard/developer',
    },
} as const;

export const getDefaultDashboard = (role: string): string => {
    return `/dashboard/${role}`;
};
