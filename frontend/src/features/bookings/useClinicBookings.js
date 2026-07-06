import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";
import { getBookingsByClinic } from "../../services/apiBookings";

function useClinicBookings(clinicId) {
  const [searchParams] = useSearchParams();

  const filterValue = searchParams.get("status") || "all";
  const filter = !filterValue || filterValue === "all" ? null : filterValue;

  const sortByRow = searchParams.get("sortBy") || "createdAt-desc";
  const [field, direction] = sortByRow.split("-");
  const sortBy = { field, direction };

  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));
  const pagination = { page, limit: PAGE_SIZE };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["clinic-bookings", clinicId, filter, sortBy, pagination],
    queryFn: () => getBookingsByClinic(clinicId, { filter, sortBy, pagination }),
    enabled: !!clinicId,
  });

  return {
    bookings: data?.data || [],
    total: data?.total || 0,
    results: data?.results || 0,
    isLoading,
    isError,
  };
}

export default useClinicBookings;
