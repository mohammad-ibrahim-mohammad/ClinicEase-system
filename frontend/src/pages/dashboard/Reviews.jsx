import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import styled, { keyframes } from "styled-components";
import {
  HiOutlineStar,
  HiOutlineBuildingOffice2,
  HiOutlineArrowRight,
  HiOutlineTrash,
  HiOutlinePencil,
  HiOutlineChatBubbleLeftEllipsis,
} from "react-icons/hi2";
import { HiStar } from "react-icons/hi2";
import { format } from "date-fns";
import toast from "react-hot-toast";
import {
  getClinicsSummary,
  getClinicReviews,
  deleteReview,
} from "../../services/apiReviews";
import Spinner from "../../ui/Spinner";
import ReviewForm from "../../features/reviews/ReviewForm";
import { useTranslation } from "react-i18next";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";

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
  gap: 1.6rem;
`;

const BackBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 1.6rem;
  border-radius: 10px;
  font-size: 1.4rem;
  font-weight: 600;
  border: 1.5px solid var(--color-grey-200);
  background: transparent;
  color: var(--color-grey-700);
  cursor: pointer;
  transition: 0.18s;
  &:hover {
    border-color: var(--color-brand-500);
    color: var(--color-brand-600);
  }
  svg {
    width: 1.7rem;
    height: 1.7rem;
  }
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

const ClinicsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(28rem, 1fr));
  gap: 2rem;
`;

const ClinicCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    box-shadow 0.2s,
    transform 0.2s;
  animation: ${fadeUp} 0.4s ease both;

  &:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }
`;

const ClinicCover = styled.div`
  height: 130px;
  background: ${({ $img }) =>
    $img ? `url(/img/clinics/${$img}) center/cover` : "var(--color-brand-50)"};
  position: relative;
`;

const ClinicCoverFallback = styled.div`
  height: 130px;
  background: linear-gradient(
    135deg,
    var(--color-brand-100),
    var(--color-brand-50)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  svg {
    width: 4rem;
    height: 4rem;
    color: var(--color-brand-300);
  }
`;

const ClinicBody = styled.div`
  padding: 1.8rem 2rem;
`;

const ClinicName = styled.div`
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-grey-900);
  margin-bottom: 0.3rem;
`;

const ClinicSpec = styled.div`
  font-size: 1.25rem;
  color: var(--color-grey-500);
  margin-bottom: 1.2rem;
`;

const RatingRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Stars = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
`;

const RatingNum = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-grey-800);
  margin-right: 0.6rem;
`;

const ReviewCount = styled.span`
  font-size: 1.25rem;
  color: var(--color-grey-500);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
`;

const ClinicHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 16px;
  padding: 2rem 2.4rem;
`;

const ClinicHeaderImg = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--color-brand-50);
  display: flex;
  align-items: center;
  justify-content: center;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-brand-400);
  }
`;

const ClinicHeaderInfo = styled.div`
  flex: 1;
`;

const ClinicHeaderName = styled.div`
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-grey-900);
`;

const ClinicHeaderMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  margin-top: 0.4rem;
  font-size: 1.3rem;
  color: var(--color-grey-500);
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

const ReviewUser = styled.div`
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

const UserInfo = styled.div``;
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

const ReviewActions = styled.div`
  display: flex;
  gap: 0.8rem;
`;

const ActionBtn = styled.button`
  padding: 0.5rem 1.2rem;
  border-radius: 8px;
  font-size: 1.25rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  transition: 0.18s;
  svg {
    width: 1.5rem;
    height: 1.5rem;
  }

  ${({ $variant }) =>
    $variant === "delete"
      ? `border: 1.5px solid var(--color-red-200); color: var(--color-red-600); background: transparent;
         &:hover { background: var(--color-red-50); border-color: var(--color-red-400); }`
      : `border: 1.5px solid var(--color-grey-200); color: var(--color-grey-600); background: transparent;
         &:hover { border-color: var(--color-brand-400); color: var(--color-brand-600); }`}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const StarsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin-bottom: 1rem;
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
                ? "var(--color-star, #f59e0b)"
                : "var(--color-grey-200)",
          }}
        />
      ))}
    </StarsRow>
  );
}

function ReviewEditWrapper({ reviewToEdit, clinicId, onCloseModal }) {
  const queryClient = useQueryClient();

  function handleClose() {
    queryClient.invalidateQueries({ queryKey: ["clinic-reviews", clinicId] });
    queryClient.invalidateQueries({ queryKey: ["clinics-summary"] });
    onCloseModal?.();
  }

  return <ReviewForm reviewToEdit={reviewToEdit} onCloseModal={handleClose} />;
}

function ClinicReviewsView({ clinic, reviews, total, page, setPage, onBack }) {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const PAGE_SIZE = 10;
  const pageCount = Math.ceil(total / PAGE_SIZE);

  const { mutate: doDelete, isPending: isDeleting } = useMutation({
    mutationFn: deleteReview,
    onSuccess: () => {
      toast.success(t("reviewDeleted"));
      queryClient.invalidateQueries({
        queryKey: ["clinic-reviews", clinic._id],
      });
      queryClient.invalidateQueries({ queryKey: ["clinics-summary"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return (
    <>
      <PageHeader>
        <BackBtn onClick={onBack}>
          <HiOutlineArrowRight />
          {t("back")}
        </BackBtn>
        <Title>
          <HiOutlineStar />
          {t("clinicReviewsTitle")}
        </Title>
      </PageHeader>

      <ClinicHeader>
        <ClinicHeaderImg>
          {clinic.imageCover ? (
            <img
              src={`http://localhost:8000/img/clinics/${clinic.imageCover}`}
              alt={clinic.name}
            />
          ) : (
            <HiOutlineBuildingOffice2 />
          )}
        </ClinicHeaderImg>
        <ClinicHeaderInfo>
          <ClinicHeaderName>{clinic.name}</ClinicHeaderName>
          <ClinicHeaderMeta>
            <span>{clinic.specialization}</span>
            <span>
              <HiStar
                style={{
                  color: "var(--color-star,#f59e0b)",
                  display: "inline",
                  verticalAlign: "middle",
                }}
              />{" "}
              {(clinic.ratingsAverage || 0).toFixed(1)} ·{" "}
              {t("reviewCount", { count: clinic.ratingsQuantity || 0 })}
            </span>
          </ClinicHeaderMeta>
        </ClinicHeaderInfo>
      </ClinicHeader>

      {reviews.length === 0 ? (
        <EmptyBox>
          <div className="icon">💬</div>
          <p>{t("noReviewsForClinic")}</p>
        </EmptyBox>
      ) : (
        <>
          {reviews.map((r) => (
            <Modal key={r._id}>
              <ReviewCard>
                <ReviewHeader>
                  <ReviewUser>
                    <Avatar>
                      {r.user?.photo ? (
                        <img
                          src={`http://localhost:8000/img/users/${r.user.photo}`}
                          alt={r.user.name}
                        />
                      ) : null}
                    </Avatar>
                    <UserInfo>
                      <UserName>{r.user?.name || t("userFallback")}</UserName>
                      <ReviewDate>
                        {format(new Date(r.createdAt), "dd MMM yyyy")}
                      </ReviewDate>
                    </UserInfo>
                  </ReviewUser>
                  <ReviewActions>
                    <Modal.Open opens="editReview">
                      <ActionBtn>
                        <HiOutlinePencil /> {t("edit")}
                      </ActionBtn>
                    </Modal.Open>
                    <Modal.Open opens="deleteReview">
                      <ActionBtn $variant="delete">
                        <HiOutlineTrash /> {t("delete")}
                      </ActionBtn>
                    </Modal.Open>
                  </ReviewActions>
                </ReviewHeader>
                <StarDisplay rating={r.rating} />
                <ReviewText>{r.review}</ReviewText>
              </ReviewCard>

              <Modal.Window name="editReview">
                <ReviewEditWrapper reviewToEdit={r} clinicId={clinic._id} />
              </Modal.Window>
              <Modal.Window name="deleteReview">
                <ConfirmDelete
                  resourceName="review"
                  onConfirm={() => doDelete(r._id)}
                  disabled={isDeleting}
                />
              </Modal.Window>
            </Modal>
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
    </>
  );
}

function Reviews() {
  const { t } = useTranslation();
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [clinicsPage, setClinicsPage] = useState(1);
  const [reviewsPage, setReviewsPage] = useState(1);
  const CLINICS_PER_PAGE = 12;
  const REVIEWS_PER_PAGE = 10;

  const { data: clinicsData, isLoading: clinicsLoading } = useQuery({
    queryKey: ["clinics-summary", clinicsPage],
    queryFn: () =>
      getClinicsSummary({ page: clinicsPage, limit: CLINICS_PER_PAGE }),
    keepPreviousData: true,
  });

  const { data: reviewsData, isLoading: reviewsLoading } = useQuery({
    queryKey: ["clinic-reviews", selectedClinic?._id, reviewsPage],
    queryFn: () =>
      getClinicReviews(selectedClinic._id, {
        page: reviewsPage,
        limit: REVIEWS_PER_PAGE,
      }),
    enabled: Boolean(selectedClinic),
    keepPreviousData: true,
  });

  const clinics = clinicsData?.data || [];
  const clinicsTotal = clinicsData?.total || 0;
  const clinicsPageCount = Math.ceil(clinicsTotal / CLINICS_PER_PAGE);

  const reviews = reviewsData?.data?.reviews || [];
  const reviewsTotal = reviewsData?.total || 0;
  const clinicDetail = reviewsData?.data?.clinic || selectedClinic;

  if (selectedClinic) {
    if (reviewsLoading) {
      return (
        <Page>
          <PageHeader>
            <BackBtn onClick={() => setSelectedClinic(null)}>
              <HiOutlineArrowRight /> {t("back")}
            </BackBtn>
          </PageHeader>
          <Spinner />
        </Page>
      );
    }
    return (
      <Page>
        <ClinicReviewsView
          clinic={clinicDetail}
          reviews={reviews}
          total={reviewsTotal}
          page={reviewsPage}
          setPage={setReviewsPage}
          onBack={() => {
            setSelectedClinic(null);
            setReviewsPage(1);
          }}
        />
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader>
        <Title>
          <HiOutlineStar />
          {t("reviewsAllClinics")}
        </Title>
      </PageHeader>

      {clinicsLoading ? (
        <Spinner />
      ) : clinics.length === 0 ? (
        <EmptyBox>
          <div className="icon">🏥</div>
          <p>{t("noClinicsYet")}</p>
        </EmptyBox>
      ) : (
        <>
          <ClinicsGrid>
            {clinics.map((c) => (
              <ClinicCard
                key={c._id}
                onClick={() => {
                  setSelectedClinic(c);
                  setReviewsPage(1);
                }}
              >
                {c.imageCover ? (
                  <ClinicCover $img={c.imageCover} />
                ) : (
                  <ClinicCoverFallback>
                    <HiOutlineBuildingOffice2 />
                  </ClinicCoverFallback>
                )}
                <ClinicBody>
                  <ClinicName>{c.name}</ClinicName>
                  <ClinicSpec>{c.specialization}</ClinicSpec>
                  <RatingRow>
                    <Stars>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <HiStar
                          key={s}
                          style={{
                            color:
                              s <= Math.round(c.ratingsAverage || 0)
                                ? "var(--color-star,#f59e0b)"
                                : "var(--color-grey-200)",
                          }}
                        />
                      ))}
                      <RatingNum>
                        {(c.ratingsAverage || 0).toFixed(1)}
                      </RatingNum>
                    </Stars>
                    <ReviewCount>
                      <HiOutlineChatBubbleLeftEllipsis />
                      {t("reviewCount", { count: c.ratingsQuantity || 0 })}
                    </ReviewCount>
                  </RatingRow>
                </ClinicBody>
              </ClinicCard>
            ))}
          </ClinicsGrid>

          {clinicsPageCount > 1 && (
            <PaginationRow>
              <PageBtn
                onClick={() => setClinicsPage((p) => p - 1)}
                disabled={clinicsPage === 1}
              >
                {t("previous")}
              </PageBtn>
              <PageInfo>
                {t("pageOfReviews", {
                  page: clinicsPage,
                  pageCount: clinicsPageCount,
                  total: clinicsTotal,
                })}
              </PageInfo>
              <PageBtn
                onClick={() => setClinicsPage((p) => p + 1)}
                disabled={clinicsPage === clinicsPageCount}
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

export default Reviews;
