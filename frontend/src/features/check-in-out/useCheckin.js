import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateBooking } from "../../services/apiBookings";
import { useNavigate } from "react-router-dom";

function useCheckin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: checkin, isLoading: isCheckingIn } = useMutation({
    mutationFn: (bookingId) =>
      updateBooking(bookingId, {
        status: "checked-in",
        paid: true,
      }),
    onSuccess: () => {
      toast.success("Booking successfuly updated");
      queryClient.invalidateQueries({ active: true });
      navigate("/dashboard");
    },
    onError: (err) => toast.error(err.message || "Could not update booking"),
  });
  return { checkin, isCheckingIn };
}

export default useCheckin;
