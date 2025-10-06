import { ROLE_MAPPING } from "./role";

export const resolveMenuPath = (
  path: string | undefined,
  roleId: number,
  isDynamic?: boolean
): string => {
  if (!path) return "#";

  if (isDynamic) {
    return path.replace(":role", ROLE_MAPPING[roleId] || "unknown");
  }

  return path;
};
