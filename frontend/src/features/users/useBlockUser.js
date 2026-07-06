import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { blockUser as blockUserApi, unblockUser as unblockUserApi } from "../../services/apiUsers";

export function useBlockUser() {
  const queryClient = useQueryClient();
  const { mutate: blockUser, isLoading: isBlocking } = useMutation({
    mutationFn: blockUserApi,
    onSuccess: () => {
      toast.success("User has been blocked");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => toast.error(err.message || "Could not block user"),
  });
  return { blockUser, isBlocking };
}

export function useUnblockUser() {
  const queryClient = useQueryClient();
  const { mutate: unblockUser, isLoading: isUnblocking } = useMutation({
    mutationFn: unblockUserApi,
    onSuccess: () => {
      toast.success("User has been unblocked");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => toast.error(err.message || "Could not unblock user"),
  });
  return { unblockUser, isUnblocking };
}
