'use client';
import { useAuth } from '@/hooks/auth/useAuth';
import { authService } from '@/application/services/auth_service';
import { ReactNode } from 'react';

interface AuthGuardProps {
    children: ReactNode;
    requiredRoles?: number[];
    fallback?: ReactNode;
}

export function AuthGuard({ children, requiredRoles, fallback }: AuthGuardProps) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return fallback || <div>Loading...</div>;
    }

    if (!user) {
        return <div>Please login to continue</div>;
    }

    if (requiredRoles && !authService.hasRoleAccess(user.role_id, requiredRoles)) {
        return <div>You don&apos;t have permission to view this page</div>;
    }

    return <>{children}</>;
}
