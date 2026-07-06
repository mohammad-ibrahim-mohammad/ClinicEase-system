import styled from "styled-components";
import {
  AllClinicsSvg,
  ActiveCircleSvg,
  FilterBadgeSvg,
  MoneyBillSvg,
} from "./Icons";

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-slate-200);
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.02);
`;

const StatIconBox = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background-color: ${(props) => props.$color}12;
  color: ${(props) => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const StatContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const StatValue = styled.span`
  font-size: 18px;
  font-weight: 700;
  color: var(--color-slate-900);
  line-height: 22px;
`;

const StatLabel = styled.span`
  font-size: 12px;
  color: var(--color-slate-500);
  margin-top: 4px;
`;

export default function Stats({
  totalCount,
  availableCount,
  uniqueSpecialtiesCount,
  minFee,
}) {
  return (
    <StatsRow>
      <StatCard>
        <StatIconBox $color="var(--color-sky-500)">
          <AllClinicsSvg />
        </StatIconBox>
        <StatContent>
          <StatValue>{totalCount} عيادات</StatValue>
          <StatLabel>إجمالي العيادات</StatLabel>
        </StatContent>
      </StatCard>

      <StatCard>
        <StatIconBox $color="var(--color-green-600)">
          <ActiveCircleSvg />
        </StatIconBox>
        <StatContent>
          <StatValue>{availableCount} متاحين</StatValue>
          <StatLabel>المواعيد المتاحة</StatLabel>
        </StatContent>
      </StatCard>

      <StatCard>
        <StatIconBox $color="var(--color-violet-700)">
          <FilterBadgeSvg />
        </StatIconBox>
        <StatContent>
          <StatValue>{uniqueSpecialtiesCount} تخصصات</StatValue>
          <StatLabel>أطباء متاحون</StatLabel>
        </StatContent>
      </StatCard>

      <StatCard>
        <StatIconBox $color="var(--color-star)">
          <MoneyBillSvg />
        </StatIconBox>
        <StatContent>
          <StatValue>{minFee} ج.م</StatValue>
          <StatLabel>أقل سعر كشف</StatLabel>
        </StatContent>
      </StatCard>
    </StatsRow>
  );
}
