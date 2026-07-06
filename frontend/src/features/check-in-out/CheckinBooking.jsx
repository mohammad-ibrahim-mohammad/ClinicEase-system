import styled from "styled-components";
import BookingDataBox from "../../features/bookings/BookingDataBox";

import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";

import { useMoveBack } from "../../hooks/useMoveBack";
import useBooking from "../bookings/useBooking";
import Spinner from "../../ui/Spinner";
import { format } from "date-fns";
import Checkbox from "../../ui/Checkbox";
import { useState } from "react";
import useCheckin from "./useCheckin";

const Box = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2.4rem 4rem;
`;

function CheckinBooking() {
  const [confirmed, setConfirmed] = useState(false);
  const moveBack = useMoveBack();
  const { checkin, isCheckingIn } = useCheckin();

  const { booking = {}, isLoading } = useBooking();
  const status = booking?.status;
  const bookingId = booking?._id;

  const {
    price,
    paid,

    clinic: { name: clinicName, specialization } = {},

    user: { name: patientName } = {},

    timeslot: { startTime } = {},
  } = booking;

  function handleCheckin() {
    if (!confirmed) return;
    checkin(bookingId);
  }

  if (isLoading) return <Spinner />;
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Appointment #{bookingId}</Heading>

        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />

      <Box>
        <Checkbox
          checked={confirmed}
          onChange={() => setConfirmed((checked) => !checked)}
          id="confirm"
          disabled={confirmed || isCheckingIn}
        >
          i confirm the the user in confirm his booking
        </Checkbox>
      </Box>
      <ButtonGroup>
        <Button
          onClick={handleCheckin}
          variation="primary"
          disabled={!confirmed || isCheckingIn}
        >
          check in booking
        </Button>

        <Button variation="secondary" onClick={moveBack}>
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}

export default CheckinBooking;
