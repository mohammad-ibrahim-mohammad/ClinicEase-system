import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createReview } from "../../services/apiReviews";
import toast from "react-hot-toast";

function useCreateReview() {
  const queryClient = useQueryClient();

  const { mutate: createNewReview, isLoading: isCreating } = useMutation({
    mutationFn: (data) => createReview(data),
    onSuccess: () => {
      toast.success("Review created successfully");
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { createNewReview, isCreating };
}

export default useCreateReview;
