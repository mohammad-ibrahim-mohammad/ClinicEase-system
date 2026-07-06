import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "./useLogin";

function useUser() {
  const { data: user, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
  });
  return { user, isLoading, isAuthenticated: Boolean(user) };
}

export default useUser;
