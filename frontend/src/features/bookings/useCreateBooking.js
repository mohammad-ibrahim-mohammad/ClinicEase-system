import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createBooking as createBookingApi } from "../../services/apiBookings";

function useCreateBooking() {
  const queryClient = useQueryClient();

  const { mutate: createBooking, isLoading: isCreating } = useMutation({
    mutationFn: ({ clinicId, userId, timeslotId, price }) =>
      createBookingApi({ clinicId, userId, timeslotId, price }),
    onSuccess: () => {
      toast.success("booking successfuly created");
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { createBooking, isCreating };
}

export default useCreateBooking;
