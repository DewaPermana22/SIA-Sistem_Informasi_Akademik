import Link from "next/link";

// app/dashboard/unauthorized/page.tsx
export default function UnauthorizedPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold">Access Denied</h1>
            <p>You don't have permission to access this page.</p>
            <Link href="/dashboard">Back to Dashboard</Link>
        </div>
    )
}