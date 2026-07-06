import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { adminGetAllUsers } from "../../services/apiUsers";

const PAGE_SIZE = 10;

function useUsers() {
  const [searchParams] = useSearchParams();

  const page   = parseInt(searchParams.get("page"))   || 1;
  const role   = searchParams.get("role")             || "all";
  const search = searchParams.get("search")           || "";

  const {
    data: { data: users = [], total = 0 } = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["users", page, role, search],
    queryFn: () => adminGetAllUsers({ page, limit: PAGE_SIZE, role, search }),
    keepPreviousData: true,
  });

  return { users, isLoading, total, isError, page, role, search, PAGE_SIZE };
}

export default useUsers;
