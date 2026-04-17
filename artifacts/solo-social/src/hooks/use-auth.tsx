import { useGetMe, getGetMeQueryKey, useLogout } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { useLocation } from "wouter";

export function useAuth() {
  const queryClient = useQueryClient();
  const { data: user, isLoading, error } = useGetMe({
    query: {
      retry: false,
      queryKey: getGetMeQueryKey(),
    }
  });

  const refreshAuth = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: getGetMeQueryKey() });
  }, [queryClient]);

  return {
    user: error ? null : user,
    isLoading,
    isAuthenticated: !!user && !error,
    refreshAuth,
  };
}

export function useLogoutAction() {
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const logoutMutation = useLogout();

  const logout = useCallback(async () => {
    try {
      await logoutMutation.mutateAsync({});
    } catch {
      // ignore
    }
    localStorage.removeItem("auth_token");
    queryClient.clear();
    setLocation("/login");
  }, [logoutMutation, queryClient, setLocation]);

  return logout;
}
