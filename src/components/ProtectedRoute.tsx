'use client';

import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ROUTES, getDefaultDashboard } from '@/utils/routes';

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles?: UserRole[];
    redirectTo?: string;
}

export default function ProtectedRoute({
    children,
    allowedRoles,
    redirectTo = ROUTES.LOGIN
}: ProtectedRouteProps) {
    const { isAuthenticated, isLoading, user, hasAnyRole } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated) {
                router.push(redirectTo);
            } else if (allowedRoles && !hasAnyRole(allowedRoles)) {
                const dashboardPath = getDefaultDashboard(user?.role || '');
                router.push(dashboardPath);
            }
        }
    }, [isAuthenticated, isLoading, allowedRoles, hasAnyRole, router, redirectTo, user]);

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
                <div className="text-center">
                    <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-indigo-600 border-r-transparent"></div>
                    <p className="mt-4 text-lg font-medium text-gray-300">Loading...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated || (allowedRoles && !hasAnyRole(allowedRoles))) {
        return null;
    }

    return <>{children}</>;
}
