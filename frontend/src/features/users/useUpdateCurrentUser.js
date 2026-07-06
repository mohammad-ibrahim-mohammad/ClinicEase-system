import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateCurrentUser } from "../../services/apiUsers";

function useUpdateCurrentUser() {
  const queryClient = useQueryClient();

  const { mutate: updateUser, isPending: isUpdating } = useMutation({
    mutationFn: updateCurrentUser,

    onSuccess: (data) => {
      toast.success("User data successfully updated");

      queryClient.setQueryData(["user"], data.user);

      queryClient.invalidateQueries({
        queryKey: ["user"],
      });
    },

    onError: (err) => {
      toast.error(err.message || "Something went wrong!");
    },
  });

  return { updateUser, isUpdating };
}

export default useUpdateCurrentUser;
