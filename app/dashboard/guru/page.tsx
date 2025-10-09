'use client';
import * as LucideIcons from "lucide-react";
import { AuthGuard } from "@/components/Guard/AuthGuard";
import CardDashboard from "@/components/moleculs/card/card-dashboard";
import { useAuth } from "@/hooks/auth/useAuth";
import TableJadwalMengajar from "@/components/organism/tables/table-jadwal-mengajar";

type LucideIconName = keyof typeof LucideIcons;

const mainCard: { id: string; title: string; icon: LucideIconName; data: number }[] = [
  {
    id: "kelas",
    title: "Jumlah Siswa",
    icon: "UsersIcon",
    data: 20
  },
  {
    id: "jurnal",
    title: "Artikel Anda",
    icon: "FilePenIcon",
    data: 20,
  },
  {
    id: "rata-rata-nilai",
    title: "Rata-Rata Nilai",
    icon: "FileBadge",
    data: 20,
  },
];


export default function GuruDashboardPage() {
  const { user } = useAuth();

  if (!user) return <div className="p-6">Loading...</div>;

  return (
    <AuthGuard requiredRoles={[2]}>
      <main>
        <div className="flex flex-col gap-6 md:grid md:grid-cols-2 lg:grid-cols-3 mb-6">
          {mainCard.map((card) => (
            <CardDashboard key={card.id} namaIcons={card.icon} data={card.data} judulCard={card.title} />
          ))}
        </div>
      </main>
      <div>
        <h1 className="text-xl text-gray-700 font-semibold mb-4">
          Jadwal Mengajar Anda hari ini!
        </h1>
        <TableJadwalMengajar />
      </div>
    </AuthGuard>
  );
}
