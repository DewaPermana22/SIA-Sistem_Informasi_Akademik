export const TABLE_CONFIG = {
  ROWS_PER_PAGE: 10,
  AVATAR_FALLBACK_SIZE: 20,
  ICON_SIZE: {
    SMALL: 16,
    MEDIUM: 20,
  },
  API_URL: process.env.NEXT_PUBLIC_API_URL,
} as const;

export const CHIP_COLORS = {
  MALE: "primary",
  FEMALE: "secondary",
  CLASS: "success",
} as const;

export const DEFAULT_VALUES = {
  NO_PHONE: "Nomor HP tidak tersedia",
  EMPTY_PLACEHOLDER: "-",
} as const;
