import { getMyClinic } from "../services/apiClinics";

export async function getClinicId() {
  const clinic = await getMyClinic();

  return clinic._id;
}
