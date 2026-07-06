import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { formatInTimeZone } from "date-fns-tz";
import {
  HiArrowUpOnSquare,
  HiEye,
  HiTrash,
  HiCheckCircle,
  HiXCircle,
} from "react-icons/hi2";

import Tag from "../../ui/Tag";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import useDeleteBooking from "./useDeleteBooking";
import useCheckout from "../check-in-out/useCheckout";
import { approveBooking, rejectBooking } from "../../services/apiBookings";
import { formatCurrency } from "../../utils/helpers";

const ClinicName = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-grey-700);
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
    color: var(--color-grey-800);
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const Amount = styled.div`
  font-weight: 600;
  color: var(--color-brand-600);
`;

const STATUS_COLORS = {
  unconfirmed: "blue",
  "checked-in": "green",
  "checked-out": "silver",
  cancelled: "red",
};

const STATUS_LABELS = {
  unconfirmed: "قيد الانتظار",
  "checked-in": "مؤكد",
  "checked-out": "مكتمل",
  cancelled: "ملغي",
};

function BookingRow({ booking }) {
  const {
    _id: bookingId,
    clinic,
    timeslot,
    user,
    price,
    status,
  } = booking;

  const navigate = useNavigate();
  const { checkout, isCheckingout } = useCheckout();
  const { mutate: deleteBooking, isDeleting } = useDeleteBooking();
  const queryClient = useQueryClient();

  const { mutate: doApprove, isPending: isApproving } = useMutation({
    mutationFn: () => approveBooking(bookingId),
    onSuccess: () => {
      toast.success("تم قبول الحجز وإشعار المريض");
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      queryClient.invalidateQueries({ queryKey: ["doctor-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["clinic-bookings"] });
    },
    onError: (err) => toast.error(err.message || "تعذّر قبول الحجز"),
  });

  const { mutate: doReject, isPending: isRejecting } = useMutation({
    mutationFn: () => rejectBooking(bookingId),
    onSuccess: () => {
      toast.success("تم رفض الحجز وإشعار المريض");
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      queryClient.invalidateQueries({ queryKey: ["doctor-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["clinic-bookings"] });
    },
    onError: (err) => toast.error(err.message || "تعذّر رفض الحجز"),
  });

  const startTime = timeslot?.startTime;
  const endTime = timeslot?.endTime;
  const userName = user?.name || "—";
  const userEmail = user?.email || "";
  const clinicName = clinic?.name || "—";

  return (
    <Table.Row>
      <ClinicName>{clinicName}</ClinicName>

      <Stacked>
        <span>{userName}</span>
        <span>{userEmail}</span>
      </Stacked>

      <Stacked>
        {startTime ? (
          <>
            <span>
              {formatInTimeZone(startTime, "UTC", "hh:mm a")} &rarr;{" "}
              {endTime ? formatInTimeZone(endTime, "UTC", "hh:mm a") : ""}
            </span>
            <span>{formatInTimeZone(startTime, "UTC", "MMM dd yyyy")}</span>
          </>
        ) : (
          <span>—</span>
        )}
      </Stacked>

      <Tag type={STATUS_COLORS[status] || "blue"}>
        {STATUS_LABELS[status] || status}
      </Tag>

      <Amount>{formatCurrency(price)}</Amount>

      <Modal>
        <Menus.Menu>
          <Menus.Toggle id={bookingId} />
          <Menus.List id={bookingId}>
            <Menus.Button
              icon={<HiEye />}
              onClick={() => navigate(`/dashboard/bookings/${bookingId}`)}
            >
              عرض التفاصيل
            </Menus.Button>

            {status === "unconfirmed" && (
              <>
                <Menus.Button
                  icon={<HiCheckCircle />}
                  onClick={() => doApprove()}
                  disabled={isApproving || isRejecting}
                >
                  {isApproving ? "جارٍ القبول..." : "قبول الحجز"}
                </Menus.Button>
                <Menus.Button
                  icon={<HiXCircle />}
                  onClick={() => doReject()}
                  disabled={isApproving || isRejecting}
                >
                  {isRejecting ? "جارٍ الرفض..." : "رفض الحجز"}
                </Menus.Button>
              </>
            )}

            {status === "checked-in" && (
              <Menus.Button
                icon={<HiArrowUpOnSquare />}
                onClick={() => checkout(bookingId)}
                disabled={isCheckingout}
              >
                إنهاء الزيارة
              </Menus.Button>
            )}

            <Modal.Open opens="delete">
              <Menus.Button icon={<HiTrash />}>حذف الحجز</Menus.Button>
            </Modal.Open>
          </Menus.List>
        </Menus.Menu>

        <Modal.Window name="delete">
          <ConfirmDelete
            disabled={isDeleting}
            resourceName="الحجز"
            onConfirm={() => deleteBooking(bookingId)}
          />
        </Modal.Window>
      </Modal>
    </Table.Row>
  );
}

export default BookingRow;
