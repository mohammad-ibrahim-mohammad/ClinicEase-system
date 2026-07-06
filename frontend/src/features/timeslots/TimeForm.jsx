import styled, { keyframes } from "styled-components";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  HiOutlineClock,
  HiOutlineCalendarDays,
  HiOutlineXMark,
  HiOutlineCheckCircle,
} from "react-icons/hi2";
import useCreateTime from "./useCreateTime";
import useEditTime from "./useEditTime";

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.97); }
  to   { opacity: 1; transform: scale(1); }
`;

const Wrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  animation: ${scaleIn} 0.2s ease;
`;

const FormHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding-bottom: 1.6rem;
  border-bottom: 1px solid var(--color-grey-100);
`;

const HeaderIcon = styled.div`
  width: 4.4rem;
  height: 4.4rem;
  border-radius: 12px;
  background: var(--color-brand-50, #eef2ff);
  color: var(--color-brand-600);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 2.2rem;
    height: 2.2rem;
  }
`;

const HeaderText = styled.div`
  h3 {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--color-grey-800);
    margin: 0 0 0.2rem;
  }
  p {
    font-size: 1.3rem;
    color: var(--color-grey-500);
    margin: 0;
  }
`;

const FieldsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.6rem;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const Label = styled.label`
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-grey-500);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    width: 1.4rem;
    height: 1.4rem;
    color: var(--color-brand-500);
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 1.1rem 1.4rem;
  border: 1.5px solid
    ${(p) => (p.$hasError ? "var(--color-red-400)" : "var(--color-grey-200)")};
  border-radius: 12px;
  font-size: 1.4rem;
  font-family: inherit;
  color: var(--color-grey-800);
  background: var(--color-grey-50);
  outline: none;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
  cursor: pointer;

  &:focus {
    border-color: var(--color-brand-500);
    background: var(--color-grey-0);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  &::-webkit-calendar-picker-indicator {
    cursor: pointer;
    opacity: 0.6;
  }
`;

const ErrorMsg = styled.span`
  font-size: 1.2rem;
  color: var(--color-red-700);
  font-weight: 500;
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  color: var(--color-grey-400);
  font-size: 1.2rem;
  font-weight: 600;

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--color-grey-100);
  }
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

const SaveBtn = styled.button`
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

function TimeForm({ timeToEdit = {}, onCloseModal }) {
  const { t } = useTranslation();
  const { createTime, isLoading: isCreating } = useCreateTime();
  const { editTime, isEditing: isEditingTime } = useEditTime();

  const { _id: timeId, ...editValues } = timeToEdit;
  const isEditing = Boolean(timeId);
  const isWorking = isCreating || isEditingTime;

  const {
    register,
    reset,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: isEditing
      ? {
          startTime: editValues.startTime
            ? new Date(editValues.startTime).toISOString().slice(0, 16)
            : "",
          endTime: editValues.endTime
            ? new Date(editValues.endTime).toISOString().slice(0, 16)
            : "",
        }
      : { startTime: "", endTime: "" },
  });

  const startTime = watch("startTime");

  function onSubmit(data) {
    const formattedData = {
      startTime: new Date(data.startTime).toISOString(),
      endTime: new Date(data.endTime).toISOString(),
    };

    if (isEditing) {
      editTime(
        { id: timeId, newTime: formattedData },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        },
      );
    } else {
      createTime(formattedData, {
        onSuccess: () => {
          reset();
          onCloseModal?.();
        },
      });
    }
  }

  return (
    <Wrapper onSubmit={handleSubmit(onSubmit)}>
      <FormHeader>
        <HeaderIcon>
          <HiOutlineCalendarDays />
        </HeaderIcon>
        <HeaderText>
          <h3>{isEditing ? t("editTimeSlot") : t("newTimeSlot")}</h3>
          <p>{t("timeSlotDesc")}</p>
        </HeaderText>
      </FormHeader>

      <FieldsGrid>
        <Field>
          <Label htmlFor="startTime">
            <HiOutlineClock />
            {t("startLabel")}
          </Label>
          <Input
            id="startTime"
            type="datetime-local"
            $hasError={!!errors.startTime}
            {...register("startTime", {
              required: t("startTimeRequired"),
            })}
          />
          {errors.startTime && (
            <ErrorMsg>{errors.startTime.message}</ErrorMsg>
          )}
        </Field>

        <Field>
          <Label htmlFor="endTime">
            <HiOutlineClock />
            {t("endLabel")}
          </Label>
          <Input
            id="endTime"
            type="datetime-local"
            min={startTime}
            $hasError={!!errors.endTime}
            {...register("endTime", {
              required: t("endTimeRequired"),
              validate: (value) =>
                new Date(value) > new Date(startTime) ||
                t("endAfterStart"),
            })}
          />
          {errors.endTime && (
            <ErrorMsg>{errors.endTime.message}</ErrorMsg>
          )}
        </Field>
      </FieldsGrid>

      <Divider>{t("durationAutoCalc")}</Divider>

      <FormActions>
        <CancelBtn onClick={onCloseModal}>
          <HiOutlineXMark style={{ width: "16px", height: "16px" }} />
          {t("cancel")}
        </CancelBtn>
        <SaveBtn type="submit" disabled={isWorking}>
          <HiOutlineCheckCircle style={{ width: "16px", height: "16px" }} />
          {isWorking
            ? t("saving")
            : isEditing
              ? t("updateSlot")
              : t("addSlot")}
        </SaveBtn>
      </FormActions>
    </Wrapper>
  );
}

export default TimeForm;
