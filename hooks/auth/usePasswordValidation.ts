import { MIN_PASSWORD_LENGTH } from "@/libs/constant/EmailValidation";
import { PasswordValidation } from "@/types/auth.types";
import { useMemo } from "react";

export const usePasswordValidation = (password: string): PasswordValidation => {
  return useMemo(() => {
    const errors: string[] = [];

    if (password.length < MIN_PASSWORD_LENGTH) {
      errors.push("Password must be 4 characters or more.");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }, [password]);
};
