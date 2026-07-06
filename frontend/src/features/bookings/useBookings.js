import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookings, getDoctorBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";
import useUser from "../authentication/useUser";

function useBookings() {
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();
  const { user } = useUser();
  const isDoctor = user?.role === "doctor";

  // filter
  const filterValue = searchParams.get("status") || "all";
  const filter = !filterValue || filterValue === "all" ? null : filterValue;

  // sort
  const sortByRow = searchParams.get("sortBy") || "createdAt-desc";
  const [field, direction] = sortByRow.split("-");
  const sortBy = sortByRow ? { field, direction } : null;

  // pagination
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));
  const limit = PAGE_SIZE;
  const pagination = { page, limit };

  const fetchFn = isDoctor ? getDoctorBookings : getBookings;
  const queryKey = isDoctor
    ? ["doctor-bookings", filter, sortBy, pagination]
    : ["bookings", filter, sortBy, pagination];

  const { data, isLoading, isError } = useQuery({
    queryKey,
    queryFn: () => fetchFn({ filter, sortBy, pagination }),
  });

  const bookings = data?.data || [];
  const total = data?.total || 0;
  const results = data?.results || 0;

  const pageCount = Math.ceil(total / PAGE_SIZE);

  if (page < pageCount) {
    queryClient.prefetchQuery({
      queryKey: isDoctor
        ? ["doctor-bookings", filter, sortBy, { page: page + 1, limit }]
        : ["bookings", filter, sortBy, { page: page + 1, limit }],
      queryFn: () =>
        fetchFn({ filter, sortBy, pagination: { page: page + 1, limit } }),
    });
  }
  if (page > 1) {
    queryClient.prefetchQuery({
      queryKey: isDoctor
        ? ["doctor-bookings", filter, sortBy, { page: page - 1, limit }]
        : ["bookings", filter, sortBy, { page: page - 1, limit }],
      queryFn: () =>
        fetchFn({ filter, sortBy, pagination: { page: page - 1, limit } }),
    });
  }

  return { bookings, isLoading, isError, total, results };
}

export default useBookings;
