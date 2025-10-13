export interface AuthRequestType {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user: {
    id: number;
    email: string;
    role_id: number;
  };
}

export interface UserData {
  success: boolean;
  data: {
    id: number;
    name: string;
    email: string;
    role_id: number;
  };
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface PasswordValidation {
  isValid: boolean;
  errors: string[];
}

export interface LoginFormContextType {
  formData: LoginFormData;
  setFormData: (data: LoginFormData) => void;
  isPasswordVisible: boolean;
  togglePasswordVisibility: () => void;
  passwordValidation: PasswordValidation;
  isInvalidEmail: boolean;
}
