import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import {
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineXMark,
  HiOutlineChatBubbleLeftRight,
  HiStar,
  HiOutlineStar,
} from "react-icons/hi2";

import {
  getPublicClinicReviews,
  createClinicReview,
  deleteMyReview,
  editMyReview,
} from "../../../services/apiReviews";
import useUser from "../../../features/authentication/useUser";
import Spinner from "../../../ui/Spinner";

/* ─── Animations ─── */
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.97); }
  to   { opacity: 1; transform: scale(1); }
`;

/* ─── Layout ─── */
const Section = styled.section`
  padding: 6rem 4rem;
  direction: rtl;
  background: var(--color-grey-50);
  border-top: 1px solid var(--color-grey-200);
`;

const SectionInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

/* ─── Header ─── */
const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
`;

const HeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.8rem;
  font-weight: 800;
  color: var(--color-grey-900);
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0;
`;

const SummaryRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`;

const RatingSummary = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 6px 14px;
  background: var(--color-brand-50);
  border: 1px solid var(--color-brand-200);
  border-radius: 100px;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--color-brand-700);
`;

const TotalBadge = styled.div`
  font-size: 1.3rem;
  font-weight: 500;
  color: var(--color-grey-500);
`;

const WriteBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  background: var(--color-brand-600);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.4rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);

  &:hover {
    background: var(--color-brand-700);
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(99, 102, 241, 0.4);
  }
`;

/* ─── Write Form ─── */
const FormCard = styled.form`
  background: var(--color-grey-0);
  border: 1px solid var(--color-brand-200);
  border-radius: 20px;
  padding: 2.8rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  animation: ${scaleIn} 0.2s ease;
  box-shadow: 0 4px 24px rgba(99, 102, 241, 0.08);
`;

const FormTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-grey-800);
  margin: 0;
`;

const StarRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const StarBtn = styled.button.attrs({ type: "button" })`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: ${(p) => (p.$filled ? "var(--color-star)" : "var(--color-grey-300)")};
  transition:
    transform 0.15s,
    color 0.15s;
  line-height: 1;

  &:hover {
    transform: scale(1.2);
  }

  svg {
    width: 28px;
    height: 28px;
  }
`;

const StarLabel = styled.span`
  margin-right: 8px;
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 110px;
  padding: 1.2rem 1.6rem;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  font-size: 1.4rem;
  font-family: inherit;
  color: var(--color-grey-800);
  background: var(--color-grey-50);
  resize: vertical;
  outline: none;
  transition: border-color 0.2s;
  direction: rtl;

  &:focus {
    border-color: var(--color-brand-500);
    background: var(--color-grey-0);
  }

  &::placeholder {
    color: var(--color-grey-400);
  }
`;

const FormActions = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
`;

const CancelBtn = styled.button.attrs({ type: "button" })`
  padding: 9px 20px;
  border-radius: 10px;
  border: 1.5px solid var(--color-grey-200);
  background: transparent;
  font-size: 1.4rem;
  font-weight: 600;
  font-family: inherit;
  color: var(--color-grey-600);
  cursor: pointer;
  transition: all 0.18s;

  &:hover {
    border-color: var(--color-grey-400);
  }
`;

const SubmitBtn = styled.button`
  padding: 9px 24px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(
    135deg,
    var(--color-brand-600),
    var(--color-brand-700)
  );
  font-size: 1.4rem;
  font-weight: 700;
  font-family: inherit;
  color: white;
  cursor: pointer;
  transition: all 0.18s;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(99, 102, 241, 0.4);
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

/* ─── Reviews Grid ─── */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  animation: ${fadeIn} 0.4s ease;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 18px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  transition:
    box-shadow 0.2s,
    transform 0.2s;
  animation: ${fadeIn} 0.35s ease both;

  &:hover {
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.07);
    transform: translateY(-3px);
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
`;

const ReviewerRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const AvatarCircle = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    var(--color-brand-600),
    var(--color-brand-800)
  );
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.5rem;
  flex-shrink: 0;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ReviewerInfo = styled.div``;

const ReviewerName = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-grey-800);
`;

const ReviewDate = styled.div`
  font-size: 1.2rem;
  color: var(--color-grey-400);
  margin-top: 2px;
`;

const CardActions = styled.div`
  display: flex;
  gap: 6px;
  flex-shrink: 0;
`;

const ActionBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1.5px solid
    ${(p) => (p.$danger ? "var(--color-red-200)" : "var(--color-grey-200)")};
  background: transparent;
  color: ${(p) =>
    p.$danger ? "var(--color-red-500)" : "var(--color-grey-500)"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.18s;

  svg {
    width: 15px;
    height: 15px;
  }

  &:hover {
    background: ${(p) =>
      p.$danger ? "var(--color-red-50)" : "var(--color-grey-100)"};
    border-color: ${(p) =>
      p.$danger ? "var(--color-red-400)" : "var(--color-brand-300)"};
    color: ${(p) =>
      p.$danger ? "var(--color-red-600)" : "var(--color-brand-600)"};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const StarsDisplay = styled.div`
  display: flex;
  gap: 2px;
  svg {
    width: 15px;
    height: 15px;
    color: var(--color-star);
  }
`;

const ReviewText = styled.p`
  font-size: 1.4rem;
  line-height: 1.7;
  color: var(--color-grey-600);
  margin: 0;
`;

/* ─── Edit form inside card ─── */
const EditForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

/* ─── Empty state ─── */
const EmptyBox = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 20px;
  padding: 5rem 2rem;
  text-align: center;
  color: var(--color-grey-400);
`;

const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1.2rem;
`;

const EmptyText = styled.p`
  font-size: 1.5rem;
  color: var(--color-grey-500);
  margin: 0;
`;

/* ─── Star Picker Component ─── */
function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);

  const labels = ["", "ضعيف", "مقبول", "جيد", "جيد جداً", "ممتاز"];

  return (
    <StarRow>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarBtn
          key={n}
          $filled={n <= (hover || value)}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
        >
          {n <= (hover || value) ? <HiStar /> : <HiOutlineStar />}
        </StarBtn>
      ))}
      {(hover || value) > 0 && <StarLabel>{labels[hover || value]}</StarLabel>}
    </StarRow>
  );
}

/* ─── Helpers ─── */
function starsArray(rating) {
  return Array.from({ length: 5 }, (_, i) => i < rating);
}

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(" ");
  return parts.length >= 2 ? parts[0][0] + parts[1][0] : parts[0][0];
}

function formatReviewDate(dateStr) {
  try {
    return format(new Date(dateStr), "dd MMM yyyy", { locale: ar });
  } catch {
    return "";
  }
}

/* ─── Main Component ─── */
function ReviewsSection({ clinicId }) {
  const { user } = useUser();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["clinicReviews", clinicId],
    queryFn: () => getPublicClinicReviews(clinicId, { page: 1, limit: 30 }),
    enabled: !!clinicId,
    retry: 0,
  });

  const reviews = data?.data || [];
  const total = data?.total || reviews.length;

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  /* Mutations */
  const createMut = useMutation({
    mutationFn: ({ rating, review }) =>
      createClinicReview(clinicId, { rating, review }),
    onSuccess: () => {
      toast.success("تم نشر تقييمك بنجاح ✓");
      queryClient.invalidateQueries({ queryKey: ["clinicReviews", clinicId] });
      setShowForm(false);
      setNewRating(0);
      setNewText("");
    },
    onError: (err) => toast.error(err.message || "حدث خطأ"),
  });

  const deleteMut = useMutation({
    mutationFn: deleteMyReview,
    onSuccess: () => {
      toast.success("تم حذف التقييم");
      queryClient.invalidateQueries({ queryKey: ["clinicReviews", clinicId] });
    },
    onError: (err) => toast.error(err.message || "تعذّر الحذف"),
  });

  const editMut = useMutation({
    mutationFn: ({ id, rating, review }) =>
      editMyReview(id, { rating, review }),
    onSuccess: () => {
      toast.success("تم تعديل التقييم ✓");
      queryClient.invalidateQueries({ queryKey: ["clinicReviews", clinicId] });
      setEditingId(null);
    },
    onError: (err) => toast.error(err.message || "تعذّر التعديل"),
  });

  /* State */
  const [showForm, setShowForm] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [newText, setNewText] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editRating, setEditRating] = useState(0);
  const [editText, setEditText] = useState("");

  function handleCreate(e) {
    e.preventDefault();
    if (!newRating) return toast.error("الرجاء اختيار عدد النجوم");
    if (!newText.trim()) return toast.error("الرجاء كتابة نصّ التقييم");
    createMut.mutate({ rating: newRating, review: newText });
  }

  function startEdit(rev) {
    setEditingId(rev._id);
    setEditRating(rev.rating);
    setEditText(rev.review);
  }

  function handleEditSubmit(e, id) {
    e.preventDefault();
    if (!editRating) return toast.error("الرجاء اختيار عدد النجوم");
    if (!editText.trim()) return toast.error("الرجاء كتابة نصّ التقييم");
    editMut.mutate({ id, rating: editRating, review: editText });
  }

  const currentUserId =
    user?._id?.toString?.() ?? user?.id?.toString?.() ?? null;

  function isOwn(rev) {
    if (!currentUserId) return false;
    const revUserId =
      rev.user?._id?.toString?.() ?? rev.user?.id?.toString?.() ?? null;
    return revUserId === currentUserId;
  }

  const { t } = useTranslation();

  return (
    <Section>
      <SectionInner>
        {/* Header */}
        <Header>
          <HeaderLeft>
            <SectionTitle>
              <HiOutlineChatBubbleLeftRight
                style={{
                  color: "var(--color-brand-600)",
                  width: "28px",
                  height: "28px",
                }}
              />
              {t("patientReviews")}
            </SectionTitle>
            <SummaryRow>
              {avgRating && (
                <RatingSummary>
                  <HiStar
                    style={{
                      color: "var(--color-star)",
                      width: "17px",
                      height: "17px",
                    }}
                  />
                  {t("avgRatingBadge", { rating: avgRating })}
                </RatingSummary>
              )}
              <TotalBadge>{t("totalReviewsBadge", { total })}</TotalBadge>
            </SummaryRow>
          </HeaderLeft>

          {user && (
            <WriteBtn onClick={() => setShowForm((v) => !v)}>
              {showForm ? (
                <>
                  <HiOutlineXMark style={{ width: "16px", height: "16px" }} />
                  {t("cancel")}
                </>
              ) : (
                <>
                  <HiStar style={{ width: "16px", height: "16px" }} />
                  {t("writeReviewBtn")}
                </>
              )}
            </WriteBtn>
          )}
        </Header>

        {/* Write review form */}
        {showForm && (
          <FormCard onSubmit={handleCreate}>
            <FormTitle>{t("reviewFormTitle")}</FormTitle>
            <StarPicker value={newRating} onChange={setNewRating} />
            <Textarea
              placeholder={t("shareClinicsExperience")}
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
            />
            <FormActions>
              <CancelBtn onClick={() => setShowForm(false)}>
                {t("cancel")}
              </CancelBtn>
              <SubmitBtn type="submit" disabled={createMut.isLoading}>
                {createMut.isLoading ? t("publishing") : t("publishReview")}
              </SubmitBtn>
            </FormActions>
          </FormCard>
        )}

        {/* Reviews grid */}
        {isLoading && <Spinner />}

        {!isLoading && reviews.length === 0 && (
          <EmptyBox>
            <EmptyIcon>💬</EmptyIcon>
            <EmptyText>{t("noReviewsClinic")}</EmptyText>
          </EmptyBox>
        )}

        {!isLoading && reviews.length > 0 && (
          <Grid>
            {reviews.map((rev) => {
              const own = isOwn(rev);
              const isEditMode = editingId === rev._id;
              const initials = getInitials(rev.user?.name);

              return (
                <Card key={rev._id}>
                  {/* Top: reviewer + actions */}
                  <CardTop>
                    <ReviewerRow>
                      <AvatarCircle>
                        {rev.user?.photo ? (
                          <img
                            src={`http://localhost:8000/img/users/${rev.user.photo}`}
                            alt={rev.user?.name}
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        ) : null}
                        {initials}
                      </AvatarCircle>
                      <ReviewerInfo>
                        <ReviewerName>
                          {rev.user?.name || t("patientFallback")}
                        </ReviewerName>
                        <ReviewDate>
                          {formatReviewDate(rev.createdAt)}
                        </ReviewDate>
                      </ReviewerInfo>
                    </ReviewerRow>

                    {own && !isEditMode && (
                      <CardActions>
                        <ActionBtn
                          title={t("edit")}
                          onClick={() => startEdit(rev)}
                        >
                          <HiOutlinePencil />
                        </ActionBtn>
                        <ActionBtn
                          $danger
                          title={t("delete")}
                          disabled={deleteMut.isLoading}
                          onClick={() => deleteMut.mutate(rev._id)}
                        >
                          <HiOutlineTrash />
                        </ActionBtn>
                      </CardActions>
                    )}

                    {own && isEditMode && (
                      <ActionBtn
                        title={t("cancel")}
                        onClick={() => setEditingId(null)}
                      >
                        <HiOutlineXMark />
                      </ActionBtn>
                    )}
                  </CardTop>

                  {/* Stars */}
                  {!isEditMode && (
                    <StarsDisplay>
                      {starsArray(rev.rating).map((filled, i) =>
                        filled ? (
                          <HiStar key={i} />
                        ) : (
                          <HiOutlineStar
                            key={i}
                            style={{ color: "var(--color-grey-300)" }}
                          />
                        ),
                      )}
                    </StarsDisplay>
                  )}

                  {/* Review text or edit form */}
                  {isEditMode ? (
                    <EditForm onSubmit={(e) => handleEditSubmit(e, rev._id)}>
                      <StarPicker value={editRating} onChange={setEditRating} />
                      <Textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        style={{ minHeight: "80px" }}
                      />
                      <FormActions>
                        <CancelBtn onClick={() => setEditingId(null)}>
                          {t("cancel")}
                        </CancelBtn>
                        <SubmitBtn type="submit" disabled={editMut.isLoading}>
                          {editMut.isLoading
                            ? t("savingEdit")
                            : t("saveEditBtn")}
                        </SubmitBtn>
                      </FormActions>
                    </EditForm>
                  ) : (
                    <ReviewText>"{rev.review}"</ReviewText>
                  )}
                </Card>
              );
            })}
          </Grid>
        )}
      </SectionInner>
    </Section>
  );
}

export default ReviewsSection;
