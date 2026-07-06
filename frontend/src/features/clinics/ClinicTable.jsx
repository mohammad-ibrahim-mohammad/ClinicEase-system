import styled from "styled-components";
import Spinner from "../../ui/Spinner";
import ClinicRow from "./ClinicRow";
import Menus from "../../ui/Menus";
import Table from "../../ui/Table";
import useClinics from "./useClinics";
import Pagination from "../../ui/Pagination";

const EmptyState = styled.div`
  padding: 6rem 2rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const EmptyIcon = styled.div`
  font-size: 4.5rem;
  line-height: 1;
`;

const EmptyText = styled.p`
  font-size: 1.7rem;
  font-weight: 700;
  color: var(--color-grey-600);
  margin: 0;
`;

const EmptyHint = styled.p`
  font-size: 1.35rem;
  color: var(--color-grey-400);
  margin: 0;
`;

const SpinnerWrap = styled.div`
  padding: 5rem;
  display: flex;
  justify-content: center;
`;

function ClinicTable() {
  const { clinics, isError, isLoading, total } = useClinics();

  if (isLoading)
    return (
      <SpinnerWrap>
        <Spinner />
      </SpinnerWrap>
    );

  if (!clinics?.length)
    return (
      <EmptyState>
        <EmptyIcon>🏥</EmptyIcon>
        <EmptyText>لا توجد عيادات مطابقة</EmptyText>
        <EmptyHint>جرب تغيير معايير البحث أو الفلتر</EmptyHint>
      </EmptyState>
    );

  return (
    <Menus>
      <Table columns="6rem 2.5fr 1fr 1fr 1fr 4rem">
        <Table.Header>
          <div></div>
          <div>العيادة</div>
          <div>التقييم</div>
          <div>رسوم الكشف</div>
          <div>الحالة</div>
          <div></div>
        </Table.Header>

        <Table.Body
          data={clinics}
          render={(clinic) => <ClinicRow clinic={clinic} key={clinic.id} />}
        />

        <Table.Footer>
          <Pagination count={total} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}

export default ClinicTable;
