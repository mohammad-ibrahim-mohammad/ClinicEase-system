import { useQuery } from "@tanstack/react-query";
import { getTimeslot } from "../../services/apiTimes";

function useTime(id) {
  const {
    data: time,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["time", id],
    queryFn: () => getTimeslot(id),
  });
  return { time, isLoading, isError };
}

export default useTime;
