import { useAuthCheck, useLogoutMutation } from '../mutation/authtentication-mutation';

export const useAuth = () => {
  const { data: user, isLoading, refetch } = useAuthCheck();
  const logoutMutation = useLogoutMutation();

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    logout: logoutMutation.mutate,
    refetch,
  };
};
