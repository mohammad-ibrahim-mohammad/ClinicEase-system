import { useQuery } from "@tanstack/react-query";
import { getTimeslots } from "../../services/apiTimes";

function useTimes() {
  const {
    data: { data: times, total, results } = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["times"],
    queryFn: () => getTimeslots(),
  });
  return { times, isLoading, isError, total, results };
}

export default useTimes;
