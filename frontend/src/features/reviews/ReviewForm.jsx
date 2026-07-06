import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { HiStar, HiOutlineStar, HiOutlineXMark } from "react-icons/hi2";
import { useTranslation } from "react-i18next";
import useCreateReview from "./useCreateReview";
import useEditReview from "./useEditReview";

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.97); }
  to   { opacity: 1; transform: scale(1); }
`;

const FormCard = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  animation: ${scaleIn} 0.2s ease;
`;

const FormTitle = styled.h3`
  font-size: 1.9rem;
  font-weight: 700;
  color: var(--color-grey-800);
  margin: 0;
  padding-bottom: 1.6rem;
  border-bottom: 1px solid var(--color-grey-100);
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const FieldLabel = styled.label`
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-grey-500);
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const StarRow = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
`;

const StarBtn = styled.button.attrs({ type: "button" })`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: ${(p) =>
    p.$filled ? "var(--color-star, #f59e0b)" : "var(--color-grey-300)"};
  transition: transform 0.15s, color 0.15s;
  line-height: 1;

  &:hover {
    transform: scale(1.2);
  }

  svg {
    width: 30px;
    height: 30px;
  }
`;

const StarHint = styled.span`
  margin-inline-start: 10px;
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-brand-600);
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 1.2rem 1.6rem;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  font-size: 1.4rem;
  font-family: inherit;
  color: var(--color-grey-800);
  background: var(--color-grey-50);
  resize: vertical;
  outline: none;
  transition: border-color 0.2s, background 0.2s;

  &:focus {
    border-color: var(--color-brand-500);
    background: var(--color-grey-0);
  }

  &::placeholder {
    color: var(--color-grey-400);
  }
`;

const ErrorMsg = styled.span`
  font-size: 1.2rem;
  color: var(--color-red-700);
  font-weight: 500;
`;

const FormActions = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  padding-top: 0.4rem;
`;

const CancelBtn = styled.button.attrs({ type: "button" })`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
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
    background: var(--color-grey-50);
  }
`;

const SubmitBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 24px;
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

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(99, 102, 241, 0.4);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

function StarPicker({ value, onChange }) {
  const { t } = useTranslation();
  const [hover, setHover] = useState(0);

  const starLabels = [
    "",
    t("starPoor"),
    t("starFair"),
    t("starGood"),
    t("starVeryGood"),
    t("starExcellent"),
  ];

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
      {(hover || value) > 0 && (
        <StarHint>{starLabels[hover || value]}</StarHint>
      )}
    </StarRow>
  );
}

function ReviewForm({ reviewToEdit = {}, onCloseModal }) {
  const { t } = useTranslation();
  const { createNewReview, isCreating } = useCreateReview();
  const { editUserReview, isEditing: isEditingReview } = useEditReview();

  const { _id: reviewId } = reviewToEdit;
  const isEditing = Boolean(reviewId);
  const isWorking = isCreating || isEditingReview;

  const [rating, setRating] = useState(reviewToEdit.rating ?? 0);
  const [review, setReview] = useState(reviewToEdit.review ?? "");
  const [errors, setErrors] = useState({});

  function validate() {
    const next = {};
    if (!rating) next.rating = t("chooseStarRating");
    if (!review.trim()) next.review = t("reviewRequired");
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const data = { rating, review: review.trim() };

    if (isEditing) {
      editUserReview(
        { id: reviewId, newReview: data },
        { onSuccess: () => onCloseModal?.() },
      );
    } else {
      createNewReview(data, { onSuccess: () => onCloseModal?.() });
    }
  }

  return (
    <FormCard onSubmit={onSubmit}>
      <FormTitle>
        {isEditing ? t("editReview") : t("writeReview")}
      </FormTitle>

      <FieldGroup>
        <FieldLabel>{t("ratingLabel")}</FieldLabel>
        <StarPicker value={rating} onChange={setRating} />
        {errors.rating && <ErrorMsg>{errors.rating}</ErrorMsg>}
      </FieldGroup>

      <FieldGroup>
        <FieldLabel>{t("yourExperience")}</FieldLabel>
        <Textarea
          placeholder={t("shareExperiencePlaceholder")}
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />
        {errors.review && <ErrorMsg>{errors.review}</ErrorMsg>}
      </FieldGroup>

      <FormActions>
        <CancelBtn onClick={onCloseModal}>
          <HiOutlineXMark style={{ width: "16px", height: "16px" }} />
          {t("cancel")}
        </CancelBtn>
        <SubmitBtn type="submit" disabled={isWorking}>
          <HiStar style={{ width: "16px", height: "16px" }} />
          {isWorking
            ? isEditing
              ? t("saving")
              : t("publishing")
            : isEditing
              ? t("saveChanges")
              : t("publishReview")}
        </SubmitBtn>
      </FormActions>
    </FormCard>
  );
}

export default ReviewForm;
