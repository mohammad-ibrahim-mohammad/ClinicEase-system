import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getReviews } from "../../services/apiReviews";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";

function useReviews() {
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();
  const filterValue = searchParams.get("rating") || "all";
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "rating", value: filterValue };

  // sort
  const sortByRow = searchParams.get("sortBy") || "createdAt-desc";
  const [field, direction] = sortByRow.split("-");
  const sortBy = sortByRow ? { field, direction } : null;

  // pagination
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));
  const limit = PAGE_SIZE;
  const pagination = { page, limit };

  const {
    data: { data: reviews = [], total } = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["reviews", filter, sortBy, pagination],
    queryFn: () => getReviews({ filter, sortBy, pagination }),
  });

  const pageCount = Math.ceil(total / PAGE_SIZE);

  if (page < pageCount) {
    queryClient.prefetchQuery({
      queryKey: ["reviews", filter, sortBy, { page: page + 1, limit }],
      queryFn: () =>
        getReviews({ filter, sortBy, pagination: { page: page + 1, limit } }),
    });
  }
  if (page > 1) {
    queryClient.prefetchQuery({
      queryKey: ["reviews", filter, sortBy, { page: page - 1, limit }],
      queryFn: () =>
        getReviews({ filter, sortBy, pagination: { page: page - 1, limit } }),
    });
  }
  return { reviews, isLoading, isError, total };
}

export default useReviews;
