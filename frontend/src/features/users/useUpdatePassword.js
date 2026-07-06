import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { updateCurrentUserPassword } from "../../services/apiUsers";

function useUpdatePassword() {
  const { mutate: updatePassword, isPending: isUpdating } = useMutation({
    mutationFn: updateCurrentUserPassword,

    onSuccess: () => {
      toast.success("Password updated successfully");
    },

    onError: (err) => {
      toast.error(err.message || "Could not update password");
    },
  });

  return {
    updatePassword,
    isUpdating,
  };
}

export default useUpdatePassword;
