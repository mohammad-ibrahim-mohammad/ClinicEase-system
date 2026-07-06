import styled, { keyframes, css } from "styled-components";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import TimeForm from "./TimeForm";
import useDeleteTime from "./useDeleteTime";
import {
  HiOutlineClock,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineCalendarDays,
} from "react-icons/hi2";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Card = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 16px;
  padding: 1.8rem 2.2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.05);
  animation: ${fadeUp} 0.3s ease both;
  transition: box-shadow 0.18s, border-color 0.18s;

  &:hover {
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.09);
    border-color: var(--color-grey-200);
  }

  @media (max-width: 640px) {
    flex-wrap: wrap;
    gap: 1.2rem;
  }
`;

const DateSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex: 1;
  min-width: 0;
`;

const CalIcon = styled.div`
  width: 4.8rem;
  height: 4.8rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #eef2ff, #e0e7ff);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  svg {
    width: 2.2rem;
    height: 2.2rem;
    color: #4f46e5;
  }
`;

const DateInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
`;

const DateMain = styled.span`
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-grey-800);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const DateSub = styled.span`
  font-size: 1.2rem;
  color: var(--color-grey-500);
  font-weight: 500;
`;

const TimeBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: var(--color-grey-50);
  border: 1.5px solid var(--color-grey-200);
  border-radius: 10px;
  padding: 0.7rem 1.4rem;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--color-grey-700);
  white-space: nowrap;
  flex-shrink: 0;

  svg {
    width: 1.5rem;
    height: 1.5rem;
    color: var(--color-grey-500);
  }
`;

const Divider = styled.span`
  color: var(--color-grey-400);
  font-weight: 400;
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.4rem;
  border-radius: 999px;
  font-size: 1.25rem;
  font-weight: 700;
  flex-shrink: 0;

  &::before {
    content: "";
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 50%;
    flex-shrink: 0;
  }

  ${({ $booked }) =>
    $booked
      ? css`
          background: #fef2f2;
          color: #dc2626;
          border: 1.5px solid #fecaca;
          &::before {
            background: #dc2626;
          }
        `
      : css`
          background: #f0fdf4;
          color: #16a34a;
          border: 1.5px solid #bbf7d0;
          &::before {
            background: #16a34a;
          }
        `}
`;

const Actions = styled.div`
  display: flex;
  gap: 0.6rem;
  flex-shrink: 0;
`;

const ActionBtn = styled.button`
  width: 3.6rem;
  height: 3.6rem;
  border-radius: 10px;
  border: 1.5px solid;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.18s;
  flex-shrink: 0;

  svg {
    width: 1.7rem;
    height: 1.7rem;
  }

  ${({ $variant }) =>
    $variant === "danger"
      ? css`
          border-color: #fecaca;
          color: #dc2626;
          background: transparent;
          &:hover {
            background: #fef2f2;
            border-color: #f87171;
          }
        `
      : css`
          border-color: var(--color-grey-200);
          color: var(--color-grey-600);
          background: transparent;
          &:hover {
            border-color: #a5b4fc;
            color: #4f46e5;
            background: #eef2ff;
          }
        `}

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

function TimesRow({ time }) {
  const { deleteTime, isLoading: isDeleting } = useDeleteTime();

  const startDate = new Date(time.startTime);
  const endDate = new Date(time.endTime);

  const dateLabel = startDate.toLocaleDateString("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const weekday = startDate.toLocaleDateString("en-US", { weekday: "long" });

  const startStr = startDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const endStr = endDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <Modal>
      <Card>
        <DateSection>
          <CalIcon>
            <HiOutlineCalendarDays />
          </CalIcon>
          <DateInfo>
            <DateMain>{dateLabel}</DateMain>
            <DateSub>{weekday}</DateSub>
          </DateInfo>
        </DateSection>

        <TimeBadge>
          <HiOutlineClock />
          {startStr}
          <Divider>—</Divider>
          {endStr}
        </TimeBadge>

        <StatusBadge $booked={time.isBooked}>
          {time.isBooked ? "محجوز" : "متاح"}
        </StatusBadge>

        <Actions>
          <Modal.Open opens="editTime">
            <ActionBtn title="Edit">
              <HiOutlinePencilSquare />
            </ActionBtn>
          </Modal.Open>
          <Modal.Open opens="deleteTime">
            <ActionBtn $variant="danger" title="Delete" disabled={isDeleting}>
              <HiOutlineTrash />
            </ActionBtn>
          </Modal.Open>
        </Actions>
      </Card>

      <Modal.Window name="editTime">
        <TimeForm timeToEdit={time} />
      </Modal.Window>

      <Modal.Window name="deleteTime">
        <ConfirmDelete
          resourceName="timeslot"
          onConfirm={() => deleteTime(time._id)}
          disabled={isDeleting}
        />
      </Modal.Window>
    </Modal>
  );
}

export default TimesRow;
