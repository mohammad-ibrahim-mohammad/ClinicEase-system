import styled from "styled-components";
import { useTranslation } from "react-i18next";

import BookingDataBox from "./BookingDataBox";
import Tag from "../../ui/Tag";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";

import { useMoveBack } from "../../hooks/useMoveBack";
import useBooking from "./useBooking";
import Spinner from "../../ui/Spinner";
import { useNavigate } from "react-router-dom";
import useCheckout from "../check-in-out/useCheckout";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import useDeleteBooking from "./useDeleteBooking";
import { format } from "date-fns";
import {
  HiArrowDownOnSquare,
  HiArrowUpOnSquare,
  HiOutlineTrash,
  HiOutlinePencilSquare,
  HiOutlineClock,
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
} from "react-icons/hi2";
import TimeForm from "../timeslots/TimeForm";
import { useLanguage } from "../../context/LanguageContext";

/* ── Page shell ────────────────────────────────────────────── */
const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  padding-bottom: 4rem;
`;

/* ── Page header ───────────────────────────────────────────── */
const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`;

const PageTitle = styled.h1`
  font-size: 2.4rem;
  font-weight: 700;
  color: var(--color-grey-800);
  margin: 0;
`;

/* ── Appointment card (unconfirmed only) ───────────────────── */
const AppointmentCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-inline-start: 4px solid var(--color-brand-500);
  border-radius: 16px;
  padding: 2.2rem 2.8rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
`;

const ApptLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
`;

const ApptIcon = styled.div`
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  background: var(--color-brand-50, #eef2ff);
  color: var(--color-brand-600);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 2.4rem;
    height: 2.4rem;
  }
`;

const ApptInfo = styled.div`
  h3 {
    font-size: 1.7rem;
    font-weight: 700;
    color: var(--color-grey-800);
    margin: 0 0 0.4rem;
  }
  p {
    font-size: 1.3rem;
    color: var(--color-grey-500);
    margin: 0 0 1rem;
  }
`;

const TimeBadgeRow = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const TimeBadge = styled.div`
  background: var(--color-grey-50);
  border: 1px solid var(--color-grey-200);
  padding: 0.8rem 1.4rem;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  span {
    font-size: 1.1rem;
    color: var(--color-grey-400);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 600;
  }

  strong {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-grey-800);
  }
`;

/* ── Action bar ────────────────────────────────────────────── */
const ActionBar = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
  padding: 1.6rem 2rem;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 14px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
`;

const Spacer = styled.div`
  flex: 1;
`;

const statusToTagName = {
  unconfirmed: "blue",
  "checked-in": "green",
  "checked-out": "silver",
  cancelled: "red",
};

function BookingDetail() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const { booking = {}, isLoading } = useBooking();
  const status = booking?.status;
  const bookingId = booking?._id;

  const { checkout, isCheckingout } = useCheckout();
  const { mutate: deleteBooking, isDeleting } = useDeleteBooking();

  const navigate = useNavigate();
  const moveBack = useMoveBack();

  if (isLoading) return <Spinner />;

  const BackArrow = isRTL ? HiOutlineArrowRight : HiOutlineArrowLeft;

  return (
    <Page>
      {/* Header */}
      <PageHeader>
        <TitleGroup>
          <PageTitle>
            {t("bookingWith", { clinic: booking?.clinic?.name ?? t("clinic") })}
          </PageTitle>
          {status && (
            <Tag type={statusToTagName[status] ?? "silver"}>
              {status.replace(/-/g, " ")}
            </Tag>
          )}
        </TitleGroup>

        <ButtonText onClick={moveBack}>
          <BackArrow
            style={{ display: "inline", marginInlineEnd: "4px" }}
          />
          {t("back")}
        </ButtonText>
      </PageHeader>

      {/* Booking details */}
      <BookingDataBox booking={booking} />

      {/* Appointment time card — only for unconfirmed bookings */}
      {status === "unconfirmed" && (
        <AppointmentCard>
          <ApptLeft>
            <ApptIcon>
              <HiOutlineClock />
            </ApptIcon>
            <ApptInfo>
              <h3>{t("appointmentTimeTitle")}</h3>
              <p>
                {booking?.timeslot?.startTime
                  ? format(
                      new Date(booking.timeslot.startTime),
                      "EEEE, MMMM dd yyyy",
                    )
                  : t("noAppointmentDate")}
              </p>
              <TimeBadgeRow>
                <TimeBadge>
                  <span>{t("startLabel")}</span>
                  <strong>
                    {booking?.timeslot?.startTime
                      ? format(new Date(booking.timeslot.startTime), "hh:mm a")
                      : "—"}
                  </strong>
                </TimeBadge>
                <TimeBadge>
                  <span>{t("endLabel")}</span>
                  <strong>
                    {booking?.timeslot?.endTime
                      ? format(new Date(booking.timeslot.endTime), "hh:mm a")
                      : "—"}
                  </strong>
                </TimeBadge>
              </TimeBadgeRow>
            </ApptInfo>
          </ApptLeft>

          <Modal>
            <Modal.Open opens="timeForm">
              <Button variation="secondary">
                <HiOutlinePencilSquare
                  style={{ width: "1.8rem", height: "1.8rem" }}
                />
                {t("editAppointmentBtn")}
              </Button>
            </Modal.Open>
            <Modal.Window name="timeForm">
              <TimeForm timeToEdit={booking.timeslot} />
            </Modal.Window>
          </Modal>
        </AppointmentCard>
      )}

      {/* Action bar */}
      <ActionBar>
        {status === "unconfirmed" && (
          <Button
            variation="primary"
            onClick={() => navigate(`/dashboard/checkin/${bookingId}`)}
          >
            <HiArrowDownOnSquare
              style={{ width: "1.8rem", height: "1.8rem" }}
            />
            {t("checkInBtn")}
          </Button>
        )}

        {status === "checked-in" && (
          <Button
            variation="primary"
            disabled={isCheckingout}
            onClick={() => checkout(bookingId)}
          >
            <HiArrowUpOnSquare
              style={{ width: "1.8rem", height: "1.8rem" }}
            />
            {isCheckingout ? t("checkingOutLabel") : t("checkOutBtn")}
          </Button>
        )}

        <Spacer />

        <Modal>
          <Modal.Open opens="delete">
            <Button variation="danger">
              <HiOutlineTrash style={{ width: "1.8rem", height: "1.8rem" }} />
              {t("deleteBooking")}
            </Button>
          </Modal.Open>
          <Modal.Window name="delete">
            <ConfirmDelete
              disabled={isDeleting}
              resourceName={t("bookings").toLowerCase()}
              onConfirm={() =>
                deleteBooking(bookingId, {
                  onSettled: () => navigate(-1),
                })
              }
            />
          </Modal.Window>
        </Modal>

        <Button variation="secondary" onClick={moveBack}>
          {t("back")}
        </Button>
      </ActionBar>
    </Page>
  );
}

export default BookingDetail;
