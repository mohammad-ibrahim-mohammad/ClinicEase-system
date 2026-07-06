import { useQuery } from "@tanstack/react-query";
import { getClinic } from "../../services/apiClinics";

function useClinic({ clinicId }) {
  const {
    data: clinic,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["clinic", clinicId],
    queryFn: () => getClinic(clinicId),
  });
  return { clinic, isLoading, isError };
}

export default useClinic;
