import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateUser as updateUserApi } from "../../services/apiUsers";

function useUpdateUser() {
  const queryClient = useQueryClient();
  const { mutate: updateUser, isLoading: isUpdating } = useMutation({
    mutationFn: ({ id, updatedData }) => updateUserApi(id, updatedData),
    onSuccess: () => {
      toast.success("User data successfuly updated");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => toast.error(err.message || "Something went wrong!"),
  });
  return { updateUser, isUpdating };
}

export default useUpdateUser;
