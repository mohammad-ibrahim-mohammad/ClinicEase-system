import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import styled, { keyframes } from "styled-components";
import {
  HiOutlineStar,
  HiOutlineBuildingOffice2,
  HiOutlinePencil,
  HiOutlineTrash,
} from "react-icons/hi2";
import { HiStar } from "react-icons/hi2";
import { format } from "date-fns";
import { useForm, Controller } from "react-hook-form";
import toast from "react-hot-toast";
import {
  getMyReviews,
  editMyReview,
  deleteMyReview,
} from "../../services/apiReviews";
import Spinner from "../../ui/Spinner";
import StarRating from "../../helpers/StarRating";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";

const PAGE_SIZE = 10;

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
  transition: box-shadow 0.2s;
  &:hover {
    box-shadow: var(--shadow-md);
  }
`;

const ReviewHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.2rem;
  margin-bottom: 1.2rem;
`;

const ClinicInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

const ClinicImg = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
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
  svg {
    width: 2rem;
    height: 2rem;
    color: var(--color-brand-400);
  }
`;

const ClinicMeta = styled.div``;
const ClinicName = styled.div`
  font-size: 1.5rem;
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
  a {
    display: inline-block;
    margin-top: 1.6rem;
    padding: 1rem 2.4rem;
    background: var(--color-brand-600);
    color: white;
    border-radius: 10px;
    font-size: 1.4rem;
    font-weight: 600;
    text-decoration: none;
    &:hover {
      background: var(--color-brand-700);
    }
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

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-bottom: 1.6rem;
`;
const FormLabel = styled.label`
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--color-grey-700);
`;
const TextArea = styled.textarea`
  width: 100%;
  min-height: 9rem;
  padding: 1rem 1.2rem;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 10px;
  font-size: 1.4rem;
  font-family: inherit;
  resize: vertical;
  &:focus {
    outline: none;
    border-color: var(--color-brand-500);
  }
`;
const ErrorMsg = styled.span`
  font-size: 1.25rem;
  color: var(--color-red-600);
`;
const FormActions = styled.div`
  display: flex;
  gap: 1.2rem;
  justify-content: flex-end;
  margin-top: 0.8rem;
`;
const BtnPrimary = styled.button`
  padding: 1rem 2.4rem;
  border-radius: 10px;
  font-size: 1.4rem;
  font-weight: 600;
  border: none;
  background: var(--color-brand-600);
  color: white;
  cursor: pointer;
  &:hover {
    background: var(--color-brand-700);
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
const BtnGhost = styled.button`
  padding: 1rem 2.4rem;
  border-radius: 10px;
  font-size: 1.4rem;
  font-weight: 600;
  border: 1.5px solid var(--color-grey-200);
  background: transparent;
  color: var(--color-grey-700);
  cursor: pointer;
  &:hover {
    border-color: var(--color-grey-400);
  }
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

function EditReviewForm({ reviewToEdit, onCloseModal }) {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: { rating: reviewToEdit.rating, review: reviewToEdit.review },
  });

  const { mutate: doEdit, isPending } = useMutation({
    mutationFn: ({ id, data }) => editMyReview(id, data),
    onSuccess: () => {
      toast.success(t("reviewEditedSuccess"));
      queryClient.invalidateQueries({ queryKey: ["my-reviews"] });
      onCloseModal?.();
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <form
      onSubmit={handleSubmit((data) => doEdit({ id: reviewToEdit._id, data }))}
    >
      <FormGroup>
        <FormLabel>{t("ratingLabel")}</FormLabel>
        <Controller
          name="rating"
          control={control}
          rules={{ required: t("enterRating") }}
          render={({ field }) => (
            <StarRating
              size={28}
              defaultRating={field.value}
              onSetRating={field.onChange}
            />
          )}
        />
        {errors.rating && <ErrorMsg>{errors.rating.message}</ErrorMsg>}
      </FormGroup>
      <FormGroup>
        <FormLabel>{t("yourComment")}</FormLabel>
        <TextArea
          {...register("review", { required: t("enterComment") })}
          placeholder={t("shareExperience")}
        />
        {errors.review && <ErrorMsg>{errors.review.message}</ErrorMsg>}
      </FormGroup>
      <FormActions>
        <BtnGhost type="button" onClick={onCloseModal}>
          {t("cancel")}
        </BtnGhost>
        <BtnPrimary type="submit" disabled={isPending}>
          {isPending ? t("saving") : t("saveChanges")}
        </BtnPrimary>
      </FormActions>
    </form>
  );
}

function MyReviews() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["my-reviews", page],
    queryFn: () =>
      getMyReviews({
        pagination: { page, limit: PAGE_SIZE },
        sortBy: { field: "createdAt", direction: "desc" },
      }),
    keepPreviousData: true,
  });

  const reviews = data?.data || [];
  const total = data?.total || 0;
  const pageCount = Math.ceil(total / PAGE_SIZE);

  const { mutate: doDelete, isPending: isDeleting } = useMutation({
    mutationFn: deleteMyReview,
    onSuccess: () => {
      toast.success(t("reviewDeletedSuccess"));
      queryClient.invalidateQueries({ queryKey: ["my-reviews"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return (
    <Page>
      <PageHeader>
        <Title>
          <HiOutlineStar />
          {t("myReviews")}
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
          <Link to="/allclinics">{t("exploreClinics")}</Link>
        </EmptyBox>
      ) : (
        <>
          {reviews.map((r) => (
            <Modal key={r._id}>
              <ReviewCard>
                <ReviewHeader>
                  <ClinicInfo>
                    <ClinicImg>
                      {r.clinic?.imageCover ? (
                        <img
                          src={`http://localhost:8000/img/clinics/${r.clinic.imageCover}`}
                          alt={r.clinic.name}
                        />
                      ) : (
                        <HiOutlineBuildingOffice2 />
                      )}
                    </ClinicImg>
                    <ClinicMeta>
                      <ClinicName>{r.clinic?.name || t("clinic")}</ClinicName>
                      <ReviewDate>
                        {format(new Date(r.createdAt), "dd MMM yyyy")}
                      </ReviewDate>
                    </ClinicMeta>
                  </ClinicInfo>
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
                <EditReviewForm reviewToEdit={r} />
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
    </Page>
  );
}

export default MyReviews;
