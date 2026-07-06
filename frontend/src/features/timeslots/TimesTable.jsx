import styled, { keyframes, css } from "styled-components";
import { useState } from "react";
import useTimes from "./useTimes";
import TimesRow from "./TimesRow";
import Modal from "../../ui/Modal";
import TimeForm from "./TimeForm";
import Spinner from "../../ui/Spinner";
import { HiOutlineClock, HiOutlinePlus } from "react-icons/hi2";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  animation: ${fadeUp} 0.4s ease both;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.2rem;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

const IconCircle = styled.div`
  width: 4.4rem;
  height: 4.4rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
  svg {
    width: 2.2rem;
    height: 2.2rem;
    color: #fff;
  }
`;

const TitleText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-grey-900);
  margin: 0;
`;

const Subtitle = styled.span`
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
  color: #fff;
  font-size: 1.4rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
  transition: all 0.18s;
  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(99, 102, 241, 0.45);
  }
`;

const FilterBar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: var(--color-grey-50);
  border: 1px solid var(--color-grey-100);
  border-radius: 14px;
  padding: 0.5rem;
  width: fit-content;
`;

const FilterTab = styled.button`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 1.6rem;
  border: none;
  border-radius: 10px;
  font-size: 1.3rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.18s;

  ${({ $active, $color }) =>
    $active
      ? css`
          background: ${$color || "#4f46e5"};
          color: #fff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
        `
      : css`
          background: transparent;
          color: var(--color-grey-600);
          &:hover {
            background: var(--color-grey-100);
            color: var(--color-grey-800);
          }
        `}
`;

const TabCount = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2rem;
  height: 2rem;
  padding: 0 0.5rem;
  border-radius: 6px;
  font-size: 1.1rem;
  font-weight: 700;

  ${({ $active }) =>
    $active
      ? css`
          background: rgba(255, 255, 255, 0.25);
          color: #fff;
        `
      : css`
          background: var(--color-grey-200);
          color: var(--color-grey-600);
        `}
`;

const SlotsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

const EmptyBox = styled.div`
  background: var(--color-grey-0);
  border: 1.5px dashed var(--color-grey-200);
  border-radius: 18px;
  padding: 6rem 2rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
`;

const EmptyIcon = styled.div`
  width: 6rem;
  height: 6rem;
  border-radius: 50%;
  background: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
  svg {
    width: 2.8rem;
    height: 2.8rem;
    color: var(--color-grey-300);
  }
`;

const EmptyText = styled.p`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-grey-500);
  margin: 0;
`;

const EmptySub = styled.p`
  font-size: 1.3rem;
  color: var(--color-grey-400);
  margin: 0;
`;

const StatsRow = styled.div`
  display: flex;
  gap: 1.2rem;
  flex-wrap: wrap;
`;

const StatCard = styled.div`
  flex: 1;
  min-width: 14rem;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 14px;
  padding: 1.6rem 2rem;
  display: flex;
  align-items: center;
  gap: 1.2rem;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: all 0.18s;

  &:hover {
    border-color: var(--color-grey-200);
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
  }

  ${({ $active, $activeColor }) =>
    $active &&
    css`
      border-color: ${$activeColor || "#4f46e5"};
      box-shadow: 0 0 0 3px ${$activeColor ? $activeColor + "22" : "#4f46e511"};
    `}
`;

const StatIcon = styled.div`
  width: 3.8rem;
  height: 3.8rem;
  border-radius: 10px;
  background: ${({ $color }) => $color || "#eef2ff"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  svg {
    width: 1.8rem;
    height: 1.8rem;
    color: ${({ $iconColor }) => $iconColor || "#4f46e5"};
  }
`;

const StatInfo = styled.div``;
const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-grey-900);
  line-height: 1;
`;
const StatLabel = styled.div`
  font-size: 1.2rem;
  color: var(--color-grey-500);
  margin-top: 0.3rem;
`;

const FILTERS = {
  all: "all",
  available: "available",
  booked: "booked",
};

function TimesTable() {
  const { times, isLoading, total } = useTimes();
  const [filter, setFilter] = useState(FILTERS.all);

  const allTimes = times || [];
  const available = allTimes.filter((t) => !t.isBooked).length;
  const booked = allTimes.filter((t) => t.isBooked).length;

  const filtered =
    filter === FILTERS.available
      ? allTimes.filter((t) => !t.isBooked)
      : filter === FILTERS.booked
        ? allTimes.filter((t) => t.isBooked)
        : allTimes;

  const emptyMessages = {
    all: { text: "لا توجد فترات زمنية مسجلة", sub: "أضف فترة جديدة لبدء استقبال الحجوزات" },
    available: { text: "لا توجد فترات متاحة", sub: "جميع الفترات محجوزة حالياً" },
    booked: { text: "لا توجد فترات محجوزة", sub: "لم يتم حجز أي فترة بعد" },
  };

  return (
    <Wrapper>
      <TopBar>
        <TitleRow>
          <IconCircle>
            <HiOutlineClock />
          </IconCircle>
          <TitleText>
            <Title>الفترات الزمنية</Title>
            <Subtitle>
              {total > 0 ? `${total} فترة مسجلة` : "لا توجد فترات بعد"}
            </Subtitle>
          </TitleText>
        </TitleRow>

        <Modal>
          <Modal.Open opens="addTime">
            <AddButton>
              <HiOutlinePlus />
              إضافة فترة جديدة
            </AddButton>
          </Modal.Open>
          <Modal.Window name="addTime">
            <TimeForm />
          </Modal.Window>
        </Modal>
      </TopBar>

      {allTimes.length > 0 && (
        <StatsRow>
          <StatCard
            $active={filter === FILTERS.available}
            $activeColor="#16a34a"
            onClick={() =>
              setFilter((f) =>
                f === FILTERS.available ? FILTERS.all : FILTERS.available
              )
            }
          >
            <StatIcon $color="#f0fdf4" $iconColor="#16a34a">
              <HiOutlineClock />
            </StatIcon>
            <StatInfo>
              <StatValue>{available}</StatValue>
              <StatLabel>متاح</StatLabel>
            </StatInfo>
          </StatCard>

          <StatCard
            $active={filter === FILTERS.booked}
            $activeColor="#dc2626"
            onClick={() =>
              setFilter((f) =>
                f === FILTERS.booked ? FILTERS.all : FILTERS.booked
              )
            }
          >
            <StatIcon $color="#fef2f2" $iconColor="#dc2626">
              <HiOutlineClock />
            </StatIcon>
            <StatInfo>
              <StatValue>{booked}</StatValue>
              <StatLabel>محجوز</StatLabel>
            </StatInfo>
          </StatCard>

          <StatCard
            $active={filter === FILTERS.all}
            $activeColor="#4f46e5"
            onClick={() => setFilter(FILTERS.all)}
          >
            <StatIcon $color="#eef2ff" $iconColor="#4f46e5">
              <HiOutlineClock />
            </StatIcon>
            <StatInfo>
              <StatValue>{total ?? 0}</StatValue>
              <StatLabel>الإجمالي</StatLabel>
            </StatInfo>
          </StatCard>
        </StatsRow>
      )}

      {allTimes.length > 0 && (
        <FilterBar>
          <FilterTab
            $active={filter === FILTERS.all}
            $color="#4f46e5"
            onClick={() => setFilter(FILTERS.all)}
          >
            الكل
            <TabCount $active={filter === FILTERS.all}>{total ?? 0}</TabCount>
          </FilterTab>
          <FilterTab
            $active={filter === FILTERS.available}
            $color="#16a34a"
            onClick={() => setFilter(FILTERS.available)}
          >
            متاح
            <TabCount $active={filter === FILTERS.available}>{available}</TabCount>
          </FilterTab>
          <FilterTab
            $active={filter === FILTERS.booked}
            $color="#dc2626"
            onClick={() => setFilter(FILTERS.booked)}
          >
            محجوز
            <TabCount $active={filter === FILTERS.booked}>{booked}</TabCount>
          </FilterTab>
        </FilterBar>
      )}

      {isLoading ? (
        <Spinner />
      ) : filtered.length === 0 ? (
        <EmptyBox>
          <EmptyIcon>
            <HiOutlineClock />
          </EmptyIcon>
          <EmptyText>{emptyMessages[filter].text}</EmptyText>
          <EmptySub>{emptyMessages[filter].sub}</EmptySub>
        </EmptyBox>
      ) : (
        <SlotsList>
          {filtered.map((time) => (
            <TimesRow key={time._id} time={time} />
          ))}
        </SlotsList>
      )}
    </Wrapper>
  );
}

export default TimesTable;
