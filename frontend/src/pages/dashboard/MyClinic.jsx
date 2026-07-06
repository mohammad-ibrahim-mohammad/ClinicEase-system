import { useQuery } from "@tanstack/react-query";
import styled, { keyframes } from "styled-components";
import { HiOutlineHomeModern, HiOutlinePencilSquare } from "react-icons/hi2";
import { getMyClinic } from "../../services/apiClinics";
import CreateUpdateClinicForm from "../../features/clinics/CreateUpdateClinicForm";
import Spinner from "../../ui/Spinner";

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
  gap: 2rem;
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
  gap: 0.5rem;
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

const ClinicNameBadge = styled.span`
  color: #4f46e5;
  font-weight: 700;
`;

const Card = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 24px;
  padding: 3.2rem;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
`;

const SectionHead = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  margin-bottom: 3rem;
  padding-bottom: 1.8rem;
  border-bottom: 2px solid #e0e7ff;
`;

const SectionIconWrap = styled.div`
  width: 3.8rem;
  height: 3.8rem;
  border-radius: 12px;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 2rem;
    height: 2rem;
    color: #4f46e5;
  }
`;

const SectionTitle = styled.div`
  h2 {
    font-size: 1.9rem;
    font-weight: 700;
    color: var(--color-grey-800);
    margin: 0;
  }
  p {
    font-size: 1.3rem;
    color: var(--color-grey-500);
    margin: 0.3rem 0 0;
  }
`;

const EmptyBox = styled.div`
  background: linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%);
  border: 2px dashed #c7d2fe;
  border-radius: 24px;
  padding: 7rem 2rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
`;

const EmptyIcon = styled.div`
  font-size: 5rem;
  line-height: 1;
  filter: grayscale(0.2);
`;

const EmptyTitle = styled.p`
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-grey-700);
  margin: 0;
`;

const EmptyHint = styled.small`
  font-size: 1.35rem;
  color: var(--color-grey-400);
  display: block;
  margin-top: 0.2rem;
`;

function MyClinic() {
  const { data: clinic, isLoading, error } = useQuery({
    queryKey: ["my-clinic"],
    queryFn: getMyClinic,
    retry: false,
  });

  return (
    <Page>
      <PageHeader>
        <IconBadge>
          <HiOutlineHomeModern />
        </IconBadge>
        <HeaderText>
          <Title>عيادتي</Title>
          <SubTitle>
            {clinic?.name ? (
              <>
                إدارة وتحديث بيانات عيادة{" "}
                <ClinicNameBadge>"{clinic.name}"</ClinicNameBadge>
              </>
            ) : (
              "بيانات عيادتك وإعداداتها"
            )}
          </SubTitle>
        </HeaderText>
      </PageHeader>

      {isLoading ? (
        <Spinner />
      ) : error || !clinic ? (
        <EmptyBox>
          <EmptyIcon>🏥</EmptyIcon>
          <EmptyTitle>لم يتم تعيين عيادة لحسابك بعد</EmptyTitle>
          <EmptyHint>تواصل مع المسؤول لإضافتك إلى عيادة</EmptyHint>
        </EmptyBox>
      ) : (
        <Card>
          <SectionHead>
            <SectionIconWrap>
              <HiOutlinePencilSquare />
            </SectionIconWrap>
            <SectionTitle>
              <h2>تعديل بيانات العيادة</h2>
              <p>أدخل المعلومات المحدّثة ثم اضغط "حفظ التعديلات"</p>
            </SectionTitle>
          </SectionHead>
          <CreateUpdateClinicForm clinicToEdit={clinic} />
        </Card>
      )}
    </Page>
  );
}

export default MyClinic;
