import { useState, useCallback, useMemo } from "react";
import { useAuthMutation } from "@/hooks/mutation/authtentication-mutation";
import { usePasswordValidation } from "./usePasswordValidation";
import { LoginFormData } from "@/types/auth.types";

export const useLoginForm = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const loginMutation = useAuthMutation();
  const passwordValidation = usePasswordValidation(formData.password);

  const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i;

  const isInvalidEmail = useMemo(() => {
    if (formData.email === "") return false;
    return !EMAIL_REGEX.test(formData.email);
  }, [formData.email]);

  const handleInputChange = useCallback(
    (field: keyof LoginFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible((prev) => !prev);
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formDataObj = new FormData(e.currentTarget);
      const data: LoginFormData = {
        email: formDataObj.get("email")?.toString() || "",
        password: formDataObj.get("password")?.toString() || "",
      };
      loginMutation.mutate(data);
    },
    [loginMutation]
  );

  return {
    formData,
    handleInputChange,
    isPasswordVisible,
    togglePasswordVisibility,
    passwordValidation,
    isInvalidEmail,
    handleSubmit,
    isLoading: loginMutation.isPending,
  };
};
