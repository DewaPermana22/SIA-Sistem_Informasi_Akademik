import { AuthGuard } from "@/components/Guard/AuthGuard";

export default function AdminPage() {
  return (
    <AuthGuard requiredRoles={[1]}>
      <div>
        <h1>Admin Panel</h1>
        {/* <AdminContent /> */}
      </div>
    </AuthGuard>
  );
}