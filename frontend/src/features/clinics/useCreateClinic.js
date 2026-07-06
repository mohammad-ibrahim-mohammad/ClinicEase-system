import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createClinic } from "../../services/apiClinics";

function useCreateClinic() {
  const queryClient = useQueryClient();

  const {
    mutate: createOneClinic,
    isLoading: isCreating,
    isError,
  } = useMutation({
    mutationFn: createClinic,
    onSuccess: () => {
      toast.success("Clinic created successfully");
      queryClient.invalidateQueries({ queryKey: ["clinics"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { createOneClinic, isCreating, isError };
}

export default useCreateClinic;
