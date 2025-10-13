export const getRedirectPathBasedOnRole = (roleId: number): string => {
  switch (roleId) {
    case 1:
      return "/dashboard/admin";
    case 2:
      return "/dashboard/guru";
    case 3:
      return "/dashboard/alumni";
    case 4:
      return "/dashboard/siswa";
    default:
      return "/dashboard";
  }
};
