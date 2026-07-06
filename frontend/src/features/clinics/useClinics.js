import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getClinics } from "../../services/apiClinics";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";

function useClinics() {
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();

  const filterValue = searchParams.get("specialization") || "all";
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "specialization", value: filterValue };

  const sortByRow = searchParams.get("sortBy") || "";
  const [field, direction] = sortByRow.split("-");
  const sortBy = sortByRow ? { field, direction } : null;

  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));
  const limit = PAGE_SIZE;
  const pagination = { page, limit };

  const search = searchParams.get("search") || "";
  const ratingMin = searchParams.get("ratingMin") || "";

  const {
    data: { data: clinics = [], total } = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["clinics", filter, sortBy, page, search, ratingMin],
    queryFn: () => getClinics({ filter, sortBy, pagination, search, ratingMin }),
  });
  const pageCount = Math.ceil(total / PAGE_SIZE);

  if (page < pageCount) {
    queryClient.prefetchQuery({
      queryKey: ["clinics", filter, sortBy, { page: page + 1, limit }, search, ratingMin],
      queryFn: () =>
        getClinics({ filter, sortBy, pagination: { page: page + 1, limit }, search, ratingMin }),
    });
  }
  if (page > 1) {
    queryClient.prefetchQuery({
      queryKey: ["clinics", filter, sortBy, { page: page - 1, limit }, search, ratingMin],
      queryFn: () =>
        getClinics({ filter, sortBy, pagination: { page: page - 1, limit }, search, ratingMin }),
    });
  }
  return { clinics, isLoading, isError, total };
}

export default useClinics;
