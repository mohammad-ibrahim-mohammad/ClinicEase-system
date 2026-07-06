import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createTimeslot } from "../../services/apiTimes";

function useCreateTime() {
  const queryClient = useQueryClient();
  const { mutate: createTime, isLoading } = useMutation({
    mutationFn: createTimeslot,
    onSuccess: () => {
      toast.success("Time successfuly created");
      queryClient.invalidateQueries({ queryKey: ["times"] });
    },
    onError: (err) => toast.error(err.message || "Something went wrong!"),
  });
  return { createTime, isLoading };
}

export default useCreateTime;
