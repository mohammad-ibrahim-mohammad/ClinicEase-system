import { useQuery } from "@tanstack/react-query";
import { getUser } from "../../services/apiUsers";

function useUser(id) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["user", id],

    queryFn: () => getUser(id),

    enabled: !!id,

    staleTime: 5 * 60 * 1000,

    retry: 1,
  });

  return {
    user: data,
    isLoading,
    isError,
    error,
  };
}

export default useUser;
