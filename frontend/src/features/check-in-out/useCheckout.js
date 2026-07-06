import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateBooking } from "../../services/apiBookings";

function useCheckout() {
  const queryClient = useQueryClient();

  const { mutate: checkout, isPending: isCheckingout } = useMutation({
    mutationFn: (bookingId) =>
      updateBooking(bookingId, {
        status: "checked-out",
      }),
    onSuccess: () => {
      toast.success("Booking successfuly updated");
      queryClient.invalidateQueries({ active: true });
    },
    onError: (err) => toast.error(err.message || "Could not update booking"),
  });
  return { checkout, isCheckingout };
}

export default useCheckout;
