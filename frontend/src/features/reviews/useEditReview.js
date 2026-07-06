import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editReview } from "../../services/apiReviews";
import toast from "react-hot-toast";

function useEditReview() {
  const queryClient = useQueryClient();
  const { mutate: editUserReview, isLoading: isEditing } = useMutation({
    mutationFn: ({ id, newReview }) => editReview(id, newReview),
    onSuccess: () => {
      toast.success("review successfuly edited");
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { editUserReview, isEditing };
}

export default useEditReview;
