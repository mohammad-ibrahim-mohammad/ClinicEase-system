import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteReview } from "../../services/apiReviews";
import toast from "react-hot-toast";

function useDeleteReview() {
  const queryClient = useQueryClient();
  const { mutate: deleteUserReview, isLoading: isDeleting } = useMutation({
    mutationFn: deleteReview,
    onSuccess: () => {
      toast.success("review successfuly deleted");
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { deleteUserReview, isDeleting };
}

export default useDeleteReview;
