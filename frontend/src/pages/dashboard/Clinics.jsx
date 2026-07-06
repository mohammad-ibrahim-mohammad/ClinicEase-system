import styled, { keyframes } from "styled-components";
import { useNavigate } from "react-router-dom";
import { HiOutlineHomeModern, HiOutlinePlusCircle } from "react-icons/hi2";
import ClinicTable from "../../features/clinics/ClinicTable";
import ClinicTableOperations from "../../features/clinics/ClinicTableOperations";
import useClinics from "../../features/clinics/useClinics";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
  animation: ${fadeUp} 0.45s ease both;
`;

const PageHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.8rem;
`;

const IconBadge = styled.div`
  width: 5.6rem;
  height: 5.6rem;
  border-radius: 18px;
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.35);
  svg {
    width: 2.8rem;
    height: 2.8rem;
    color: #fff;
  }
`;

const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Title = styled.h1`
  font-size: 2.6rem;
  font-weight: 800;
  color: var(--color-grey-900);
  line-height: 1.2;
  margin: 0;
`;

const SubTitle = styled.p`
  font-size: 1.45rem;
  color: var(--color-grey-500);
  margin: 0;
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.1rem 2.2rem;
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
  color: #fff;
  border: none;
  border-radius: 14px;
  font-size: 1.45rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.4);
  transition: transform 0.18s, box-shadow 0.18s;
  white-space: nowrap;
  svg {
    width: 2rem;
    height: 2rem;
  }
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(99, 102, 241, 0.5);
  }
  &:active {
    transform: translateY(0);
  }
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1.6rem;
`;

const StatCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 18px;
  padding: 2rem 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
`;

const StatLabel = styled.span`
  font-size: 1.25rem;
  color: var(--color-grey-500);
  font-weight: 500;
`;

const StatValue = styled.span`
  font-size: 2.6rem;
  font-weight: 800;
  color: ${({ $color }) => $color || "var(--color-grey-900)"};
  line-height: 1;
`;

const StatSub = styled.span`
  font-size: 1.2rem;
  color: var(--color-grey-400);
`;

const TableCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.05);
`;

const FilterBar = styled.div`
  padding: 2rem 2.4rem;
  border-bottom: 1px solid var(--color-grey-100);
  background: var(--color-grey-0);
`;

function Clinics() {
  const navigate = useNavigate();
  const { clinics, isLoading, total } = useClinics();

  const available = clinics?.filter((c) => c.isAvailable)?.length ?? 0;
  const avgRating = clinics?.length
    ? (clinics.reduce((s, c) => s + (c.ratingsAverage || 0), 0) / clinics.length).toFixed(1)
    : "—";
  const avgFee = clinics?.length
    ? Math.round(clinics.reduce((s, c) => s + (c.consultationFee || 0), 0) / clinics.length)
    : "—";

  return (
    <Page>
      <PageHeader>
        <HeaderLeft>
          <IconBadge>
            <HiOutlineHomeModern />
          </IconBadge>
          <HeaderText>
            <Title>العيادات</Title>
            <SubTitle>إدارة جميع العيادات المسجلة في المنصة</SubTitle>
          </HeaderText>
        </HeaderLeft>

        <AddButton onClick={() => navigate("/dashboard/clinics/add")}>
          <HiOutlinePlusCircle />
          إضافة عيادة جديدة
        </AddButton>
      </PageHeader>

      <StatsRow>
        <StatCard>
          <StatLabel>إجمالي العيادات</StatLabel>
          <StatValue $color="#4f46e5">{isLoading ? "…" : total ?? 0}</StatValue>
          <StatSub>مسجلة في المنصة</StatSub>
        </StatCard>
        <StatCard>
          <StatLabel>العيادات النشطة</StatLabel>
          <StatValue $color="#16a34a">{isLoading ? "…" : available}</StatValue>
          <StatSub>متاحة للحجز الآن</StatSub>
        </StatCard>
        <StatCard>
          <StatLabel>متوسط التقييم</StatLabel>
          <StatValue $color="#d97706">{isLoading ? "…" : avgRating}</StatValue>
          <StatSub>من 5 نجوم</StatSub>
        </StatCard>
        <StatCard>
          <StatLabel>متوسط رسوم الكشف</StatLabel>
          <StatValue $color="#0891b2">{isLoading ? "…" : avgFee}</StatValue>
          <StatSub>جنيه مصري</StatSub>
        </StatCard>
      </StatsRow>

      <TableCard>
        <FilterBar>
          <ClinicTableOperations />
        </FilterBar>
        <ClinicTable />
      </TableCard>
    </Page>
  );
}

export default Clinics;
