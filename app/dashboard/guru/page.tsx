'use client';
import { authService } from "@/api/services/auth_service";
import { AuthGuard } from "@/components/Guard/AuthGuard";
import { useAuth } from "@/hooks/auth/useAuth";

export default function GuruDashboardPage() {
  const { user } = useAuth();

  if (!user) return <div className="p-6">Loading...</div>;

  const getRoleName = (roleId: number) => {
    if (authService.isAdmin(roleId)) return 'Admin';
    if (authService.isGuru(roleId)) return 'Guru';
    if (authService.isSiswa(roleId)) return 'Siswa';
    return 'Unknown';
  };

  return (
    <AuthGuard requiredRoles={[2]}>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Guru Dashboard</h1>
          <p className="text-gray-600">
            Welcome, {user.name} ({getRoleName(user.role_id)})
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold mb-2">My Classes</h3>
            <p className="text-3xl font-bold text-blue-600">5</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Students</h3>
            <p className="text-3xl font-bold text-green-600">120</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Assignments</h3>
            <p className="text-3xl font-bold text-orange-600">15</p>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
