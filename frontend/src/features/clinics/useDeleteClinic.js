import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteClinic } from "../../services/apiClinics";

function useDeleteClinic() {
  const queryClient = useQueryClient();
  const {
    mutate: deleteOneClinic,
    isLoading: isDeleting,
    isError,
  } = useMutation({
    queryKey: ["clinics"],
    mutationFn: deleteClinic,
    onSuccess: () => {
      toast.success("clinic successfuly deleted");
      queryClient.invalidateQueries({ queryKey: ["clinics"] });
    },
    onDelete: (err) => toast.error(err.message),
  });
  return { deleteOneClinic, isDeleting, isError };
}

export default useDeleteClinic;
