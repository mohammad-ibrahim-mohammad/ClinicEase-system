import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteTimeslot } from "../../services/apiTimes";

function useDeleteTime() {
  const queryClient = useQueryClient();
  const { mutate: deleteTime, isLoading } = useMutation({
    mutationFn: deleteTimeslot,
    onSuccess: () => {
      toast.success("Time successfuly deleted");
      queryClient.invalidateQueries({ queryKey: ["times"] });
    },
    onError: (err) => toast.error(err.message || "Something went wrong!"),
  });
  return { deleteTime, isLoading };
}

export default useDeleteTime;
