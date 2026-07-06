import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import styled, { keyframes } from "styled-components";
import { HiOutlineStar, HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { HiStar } from "react-icons/hi2";
import { format } from "date-fns";
import { getDoctorReviews } from "../../services/apiReviews";
import Spinner from "../../ui/Spinner";
import { useTranslation } from "react-i18next";

const PAGE_SIZE = 12;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
  animation: ${fadeUp} 0.4s ease both;
`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.2rem;
`;

const Title = styled.h1`
  font-size: 2.4rem;
  font-weight: 800;
  color: var(--color-grey-900);
  display: flex;
  align-items: center;
  gap: 1rem;
  svg {
    width: 2.6rem;
    height: 2.6rem;
    color: var(--color-brand-600);
  }
`;

const TotalBadge = styled.span`
  padding: 0.5rem 1.4rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 600;
  background: var(--color-brand-50);
  color: var(--color-brand-600);
`;

const ReviewCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 16px;
  padding: 2rem 2.4rem;
  box-shadow: var(--shadow-sm);
  animation: ${fadeUp} 0.35s ease both;
`;

const ReviewHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.2rem;
  margin-bottom: 1.2rem;
`;

const LeftInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

const Avatar = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  border: 2px solid var(--color-grey-100);
  background: var(--color-brand-50);
  display: flex;
  align-items: center;
  justify-content: center;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const UserDetails = styled.div``;
const UserName = styled.div`
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--color-grey-900);
`;
const ReviewDate = styled.div`
  font-size: 1.2rem;
  color: var(--color-grey-400);
  margin-top: 0.2rem;
`;

const ClinicTag = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 1.2rem;
  border-radius: 8px;
  background: var(--color-grey-50);
  border: 1px solid var(--color-grey-100);
  font-size: 1.25rem;
  color: var(--color-grey-600);
  font-weight: 500;
  svg {
    width: 1.4rem;
    height: 1.4rem;
  }
`;

const StarsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin-bottom: 0.8rem;
  svg {
    width: 1.7rem;
    height: 1.7rem;
  }
`;

const ReviewText = styled.p`
  font-size: 1.4rem;
  color: var(--color-grey-600);
  line-height: 1.6;
`;

const EmptyBox = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 18px;
  padding: 5rem 2rem;
  text-align: center;
  color: var(--color-grey-400);
  .icon {
    font-size: 3.6rem;
    margin-bottom: 1rem;
  }
  p {
    font-size: 1.5rem;
  }
`;

const PaginationRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
`;
const PageBtn = styled.button`
  padding: 0.7rem 1.6rem;
  border-radius: 10px;
  font-size: 1.4rem;
  font-weight: 600;
  border: 1.5px solid var(--color-grey-200);
  background: var(--color-grey-0);
  color: var(--color-grey-700);
  cursor: pointer;
  transition: 0.18s;
  &:hover:not(:disabled) {
    border-color: var(--color-brand-500);
    color: var(--color-brand-600);
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;
const PageInfo = styled.span`
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;

function StarDisplay({ rating }) {
  return (
    <StarsRow>
      {[1, 2, 3, 4, 5].map((s) => (
        <HiStar
          key={s}
          style={{
            color:
              s <= Math.round(rating)
                ? "var(--color-star,#f59e0b)"
                : "var(--color-grey-200)",
          }}
        />
      ))}
    </StarsRow>
  );
}

function DoctorReviews() {
  const [page, setPage] = useState(1);
  const { t } = useTranslation();

  const { data, isLoading } = useQuery({
    queryKey: ["doctor-reviews", page],
    queryFn: () =>
      getDoctorReviews({
        pagination: { page, limit: PAGE_SIZE },
        sortBy: { field: "createdAt", direction: "desc" },
      }),
    keepPreviousData: true,
  });

  const reviews = data?.data || [];
  const total = data?.total || 0;
  const pageCount = Math.ceil(total / PAGE_SIZE);

  return (
    <Page>
      <PageHeader>
        <Title>
          <HiOutlineStar />
          {t("patientReviews")}
        </Title>
        {total > 0 && (
          <TotalBadge>{t("reviewCount", { count: total })}</TotalBadge>
        )}
      </PageHeader>

      {isLoading ? (
        <Spinner />
      ) : reviews.length === 0 ? (
        <EmptyBox>
          <div className="icon">⭐</div>
          <p>{t("noReviewsYet")}</p>
        </EmptyBox>
      ) : (
        <>
          {reviews.map((r) => (
            <ReviewCard key={r._id}>
              <ReviewHeader>
                <LeftInfo>
                  <Avatar>
                    {r.user?.photo && (
                      <img
                        src={`http://localhost:8000/img/users/${r.user.photo}`}
                        alt={r.user?.name}
                      />
                    )}
                  </Avatar>
                  <UserDetails>
                    <UserName>{r.user?.name || t("userFallback")}</UserName>
                    <ReviewDate>
                      {format(new Date(r.createdAt), "dd MMM yyyy")}
                    </ReviewDate>
                  </UserDetails>
                </LeftInfo>
                {r.clinic && (
                  <ClinicTag>
                    <HiOutlineBuildingOffice2 />
                    {r.clinic.name}
                  </ClinicTag>
                )}
              </ReviewHeader>
              <StarDisplay rating={r.rating} />
              <ReviewText>{r.review}</ReviewText>
            </ReviewCard>
          ))}

          {pageCount > 1 && (
            <PaginationRow>
              <PageBtn
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 1}
              >
                {t("previous")}
              </PageBtn>
              <PageInfo>
                {t("pageOfReviews", { page, pageCount, total })}
              </PageInfo>
              <PageBtn
                onClick={() => setPage((p) => p + 1)}
                disabled={page === pageCount}
              >
                {t("next")}
              </PageBtn>
            </PaginationRow>
          )}
        </>
      )}
    </Page>
  );
}

export default DoctorReviews;
