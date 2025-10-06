'use client';
import { useAuth } from '@/hooks/auth/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, ReactNode } from 'react';

interface ProtectedRouteProps {
    children: ReactNode;
    allowedRoles?: number[];
    fallback?: ReactNode;
}

export function ProtectedRoute({
    children,
    allowedRoles,
    fallback = <div>Loading...</div>
}: ProtectedRouteProps) {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
            return;
        }

        if (user && allowedRoles && !allowedRoles.includes(user.role_id)) {
            router.push('/dashboard/unauthorized');
            return;
        }
    }, [user, isLoading, allowedRoles, router]);

    if (isLoading) return <>{fallback}</>;
    if (!user) return null;
    if (allowedRoles && !allowedRoles.includes(user.role_id)) return null;

    return <>{children}</>;
}
