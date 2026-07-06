import styled, { keyframes } from "styled-components";
import { useNavigate } from "react-router-dom";
import { HiOutlineArrowRight, HiOutlinePlusCircle } from "react-icons/hi2";
import CreateUpdateClinicForm from "../../features/clinics/CreateUpdateClinicForm";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  animation: ${fadeUp} 0.45s ease both;
`;

const PageHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.8rem;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.9rem 1.8rem;
  background: var(--color-grey-0);
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--color-grey-700);
  font-family: inherit;
  cursor: pointer;
  transition: all 0.18s;
  white-space: nowrap;
  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
  &:hover {
    background: var(--color-grey-100);
    border-color: var(--color-grey-300);
  }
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

const Card = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 24px;
  padding: 3.2rem;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
`;

function AddClinicPage() {
  const navigate = useNavigate();

  function handleClose() {
    navigate("/dashboard/clinics");
  }

  return (
    <Page>
      <TopBar>
        <BackButton onClick={handleClose}>
          <HiOutlineArrowRight />
          العودة للعيادات
        </BackButton>
      </TopBar>

      <PageHeader>
        <IconBadge>
          <HiOutlinePlusCircle />
        </IconBadge>
        <HeaderText>
          <Title>إضافة عيادة جديدة</Title>
          <SubTitle>أدخل بيانات العيادة الجديدة ثم اضغط "إضافة العيادة"</SubTitle>
        </HeaderText>
      </PageHeader>

      <Card>
        <CreateUpdateClinicForm onCloseModal={handleClose} />
      </Card>
    </Page>
  );
}

export default AddClinicPage;
