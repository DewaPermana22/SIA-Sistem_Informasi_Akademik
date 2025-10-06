import { authService } from "@/api/services/auth_service";

const getRoleName = (roleId: number) => {
  if (authService.isAdmin(roleId)) return "Admin";
  if (authService.isGuru(roleId)) return "Guru";
  if (authService.isSiswa(roleId)) return "Siswa";
  return "Unknown";
};

export default getRoleName;