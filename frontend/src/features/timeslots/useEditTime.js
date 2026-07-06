import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

function useEditTime() {
  const { mutate: editTime, isLoading } = useMutation({
    mutationFn: () => {},
    onSuccess: () => toast.success("Time successfuly updated"),
    onError: (err) => toast.error(err.message || "Something went wrong!"),
  });
  return { editTime, isLoading };
}

export default useEditTime;
