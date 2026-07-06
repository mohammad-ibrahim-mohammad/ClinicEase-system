import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateBooking } from "../../services/apiBookings";
import { useNavigate } from "react-router-dom";

function useUpdateBooking() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate, isPending: isUpdating } = useMutation({
    mutationFn: ({ bookingId, newBooking }) =>
      updateBooking(bookingId, newBooking),
    onSuccess: () => {
      toast.success("Booking successfuly updated");
      queryClient.invalidateQueries({ active: true });
      navigate("/dashboard");
    },
    onError: (err) => toast.error(err.message || "Could not update booking"),
  });
  return { mutate, isUpdating };
}

export default useUpdateBooking;
