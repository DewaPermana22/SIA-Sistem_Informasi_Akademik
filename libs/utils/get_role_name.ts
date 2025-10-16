import { authService } from "@/application/services/auth_service";

const getRoleName = (roleId: number) => {
  if (authService.isAdmin(roleId)) return "Admin";
  if (authService.isGuru(roleId)) return "Guru";
  if (authService.isAlumni(roleId)) return "Alumni";
  if (authService.isSiswa(roleId)) return "Siswa";
  return "Unknown";
};

export default getRoleName;