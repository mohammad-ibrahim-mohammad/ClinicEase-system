import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateClinic as updateClinicApi } from "../../services/apiClinics";

function useUpdateClinic() {
  const queryClient = useQueryClient();
  const { mutate: updateClinic, isLoading: isUpdating } = useMutation({
    mutationFn: ({ clinicId, updatedData }) =>
      updateClinicApi(clinicId, updatedData),
    onSuccess: () => {
      toast.success("Clinic updated successfuly");
      queryClient.invalidateQueries({queryKey: ['clinics']});
    },
    onError: (err) => {
      toast.error(err.message || "Could not delete clinic");
    },
  });
  return { updateClinic, isUpdating };
}

export default useUpdateClinic;
