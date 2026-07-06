import { useQuery } from "@tanstack/react-query";
import { getReview } from "../../services/apiReviews";

function useReview(id) {
  const { data, isLoading } = useQuery({
    queryKey: ["review", id],
    queryFn: () => getReview(id),
    enabled: !!id,
  });
  return { review: data, isLoading };
}

export default useReview;
