import { Fragment, useState } from "react";
import styled, { keyframes, css } from "styled-components";
import { format, isSameDay } from "date-fns";
import { ar } from "date-fns/locale";
import { HiCalendarDays, HiCheck, HiArrowRight, HiArrowLeft } from "react-icons/hi2";
import { LuClock3 } from "react-icons/lu";
import { FiMessageSquare, FiCreditCard } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";

/* ─── animations ─── */
const slideIn = keyframes`
  from { opacity: 0; transform: translateX(24px); }
  to   { opacity: 1; transform: translateX(0); }
`;
const slideOut = keyframes`
  from { opacity: 0; transform: translateX(-24px); }
  to   { opacity: 1; transform: translateX(0); }
`;
const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.05); }
`;
const spin = keyframes`to { transform: rotate(360deg); }`;

/* ─── checkout helper ─── */
async function handleCheckout(clinicId, timeslotId, errorMsg) {
  const res = await fetch(
    `/api/v1/bookings/checkout-session/${clinicId}/${timeslotId}`,
    { method: "GET", credentials: "include" }
  );
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || errorMsg || "Failed to create payment session");
  }
  const data = await res.json();
  window.location.href = data.session.url;
}

/* ─── styled components ─── */
const Wrap = styled.section`
  background: var(--color-grey-0);
  border-radius: 20px;
  border: 1px solid var(--color-grey-100);
  padding: 3.2rem;
  margin-top: 6.4rem;
  box-shadow: 0 4px 24px rgba(0,0,0,0.04);
`;

/* Progress bar */
const ProgressWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 0;
  margin-bottom: 3.6rem;
`;

const StepCircle = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: 700;
  flex-shrink: 0;
  transition: 0.3s;

  ${p => p.$done && css`
    background: var(--color-brand-600);
    color: #fff;
  `}
  ${p => p.$active && !p.$done && css`
    background: var(--color-brand-600);
    color: #fff;
    box-shadow: 0 0 0 4px rgba(96,99,238,0.2);
  `}
  ${p => !p.$active && !p.$done && css`
    background: var(--color-grey-100);
    color: var(--color-grey-500);
  `}
`;

const StepLabel = styled.span`
  font-size: 1.2rem;
  font-weight: 600;
  margin-top: 4px;
  color: ${p => (p.$active || p.$done) ? "var(--color-brand-600)" : "var(--color-grey-400)"};
  white-space: nowrap;
`;

const StepItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
`;

const StepLine = styled.div`
  flex: 1;
  height: 2px;
  background: ${p => p.$done ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  transition: background 0.4s;
  margin: 0 6px;
  margin-bottom: 20px;
`;

/* Stage wrapper */
const Stage = styled.div`
  animation: ${p => p.$dir === "forward" ? slideIn : slideOut} 0.3s ease;
`;

/* ── Stage 1: date + time ── */
const SectionLabel = styled.p`
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-grey-400);
  margin-bottom: 1.2rem;
`;

const DateRow = styled.div`
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 0.8rem;
  margin-bottom: 2.8rem;
  &::-webkit-scrollbar { display: none; }
`;

const DatePill = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.2rem 1.8rem;
  border-radius: 16px;
  border: 1.5px solid ${p => p.$active ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  background: ${p => p.$active ? "var(--color-brand-600)" : "var(--color-grey-0)"};
  color: ${p => p.$active ? "#fff" : "var(--color-grey-700)"};
  cursor: pointer;
  flex-shrink: 0;
  transition: 0.2s;
  gap: 2px;

  .day-name { font-size: 1.2rem; font-weight: 500; opacity: ${p => p.$active ? 1 : 0.7}; }
  .day-num  { font-size: 2rem; font-weight: 800; line-height: 1; }
  .month    { font-size: 1.1rem; opacity: ${p => p.$active ? 0.85 : 0.6}; }

  &:hover { border-color: var(--color-brand-400); transform: translateY(-2px); }
`;

const TimesGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

const TimeBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 1rem 1.6rem;
  border-radius: 999px;
  border: 1.5px solid ${p => p.$selected ? "var(--color-brand-600)" : p.$booked ? "var(--color-grey-200)" : "var(--color-grey-200)"};
  background: ${p => p.$selected ? "var(--color-brand-600)" : p.$booked ? "var(--color-grey-50)" : "var(--color-grey-0)"};
  color: ${p => p.$selected ? "#fff" : p.$booked ? "var(--color-grey-300)" : "var(--color-grey-800)"};
  font-size: 1.4rem;
  font-weight: 600;
  cursor: ${p => p.$booked ? "not-allowed" : "pointer"};
  text-decoration: ${p => p.$booked ? "line-through" : "none"};
  transition: 0.2s;
  flex-shrink: 0;
  svg { font-size: 1.4rem; }

  &:hover:not(:disabled) {
    border-color: var(--color-brand-500);
    transform: translateY(-2px);
  }
`;

const NoSlots = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: var(--color-grey-400);
  font-size: 1.5rem;
`;

const NextBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  width: 100%;
  margin-top: 3rem;
  padding: 1.6rem;
  background: ${p => p.$disabled ? "var(--color-grey-200)" : "var(--color-brand-600)"};
  color: ${p => p.$disabled ? "var(--color-grey-400)" : "#fff"};
  border: none;
  border-radius: 16px;
  font-size: 1.6rem;
  font-weight: 700;
  cursor: ${p => p.$disabled ? "not-allowed" : "pointer"};
  transition: 0.2s;

  &:hover:not([disabled]) {
    background: var(--color-brand-700);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(96,99,238,0.3);
  }
`;

/* ── Stage 2: review ── */
const ReviewCard = styled.div`
  background: var(--color-brand-50);
  border: 1px solid var(--color-brand-200);
  border-radius: 18px;
  padding: 2.4rem;
  margin-bottom: 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`;

const ReviewRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.4rem;
`;

const ReviewIcon = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: ${p => p.$bg || "var(--color-brand-50)"};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color || "var(--color-brand-600)"};
  font-size: 2rem;
  flex-shrink: 0;
`;

const ReviewInfo = styled.div`
  flex: 1;
  .label { font-size: 1.2rem; color: var(--color-grey-400); font-weight: 600; margin-bottom: 2px; }
  .val   { font-size: 1.5rem; font-weight: 700; color: var(--color-grey-800); }
`;

const Divider = styled.div`
  height: 1px;
  background: var(--color-grey-100);
  margin: 0.4rem 0;
`;

const PriceRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.6rem 2.4rem;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 14px;
  margin-bottom: 2rem;

  .label { font-size: 1.4rem; color: var(--color-grey-500); }
  .price { font-size: 2.2rem; font-weight: 800; color: var(--color-grey-900); }
  .unit  { font-size: 1.2rem; font-weight: 400; color: var(--color-grey-400); }
`;

const NotesArea = styled.textarea`
  width: 100%;
  min-height: 100px;
  padding: 1.4rem;
  border-radius: 14px;
  border: 1.5px solid var(--color-grey-200);
  font-size: 1.4rem;
  font-family: inherit;
  color: var(--color-grey-800);
  background: var(--color-grey-0);
  resize: vertical;
  margin-bottom: 2.4rem;
  transition: border-color 0.2s;
  direction: rtl;

  &::placeholder { color: var(--color-grey-300); }
  &:focus { outline: none; border-color: var(--color-brand-400); }
`;

const NotesLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-grey-600);
  margin-bottom: 0.8rem;
  svg { color: var(--color-brand-500); }
`;

const ActionRow = styled.div`
  display: flex;
  gap: 1.2rem;
`;

const BackBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 1.4rem 2rem;
  background: var(--color-grey-0);
  border: 1.5px solid var(--color-grey-200);
  border-radius: 14px;
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--color-grey-600);
  cursor: pointer;
  transition: 0.2s;
  flex-shrink: 0;
  &:hover { border-color: var(--color-grey-400); }
`;

const PayBtn = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1.6rem;
  background: var(--color-brand-600);
  color: #fff;
  border: none;
  border-radius: 14px;
  font-size: 1.6rem;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;

  &:hover { background: var(--color-brand-700); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(96,99,238,0.3); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
`;

const Spinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
`;

/* ── Stage 3: going to payment ── */
const GoingWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  padding: 4rem 2rem;
  text-align: center;
  animation: ${slideIn} 0.4s ease;
`;

const SpinnerLarge = styled.div`
  width: 56px;
  height: 56px;
  border: 4px solid var(--color-grey-100);
  border-top-color: var(--color-brand-600);
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

const SectionTitle = styled.h3`
  font-size: 2.4rem;
  font-weight: 800;
  color: var(--color-grey-900);
  margin-bottom: 0.6rem;
`;

const SectionSub = styled.p`
  color: var(--color-grey-500);
  font-size: 1.5rem;
`;

/* ─── helpers ─── */
function groupByDate(slots) {
  return slots.reduce((acc, slot) => {
    const d = format(new Date(slot.startTime), "yyyy-MM-dd");
    if (!acc[d]) acc[d] = [];
    acc[d].push(slot);
    return acc;
  }, {});
}

function arabicDay(dateStr) {
  return format(new Date(dateStr), "EEEE", { locale: ar });
}

function getStages(t) {
  return [
    { label: t("stagePickDay") },
    { label: t("stageReviewBooking") },
    { label: t("stagePayment") },
  ];
}

/* ─── component ─── */
export default function AppointmentSection({ clinic }) {
  const { t } = useTranslation();
  const [stage, setStage] = useState(1);
  const [dir, setDir] = useState("forward");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [notes, setNotes] = useState("");
  const [paying, setPaying] = useState(false);

  if (!clinic?.timeSlots) return null;

  const grouped = groupByDate(clinic.timeSlots);
  const dates = Object.keys(grouped).sort();

  // auto-select first date if none chosen yet
  const activeDate = selectedDate || dates[0] || null;
  const slotsForDate = activeDate ? grouped[activeDate] || [] : [];
  const selectedSlotObj = clinic.timeSlots.find(s => s._id === selectedSlot);

  const STAGES = getStages(t);

  function goTo(nextStage) {
    setDir(nextStage > stage ? "forward" : "back");
    setStage(nextStage);
  }

  async function handlePay() {
    if (!selectedSlot) { toast.error(t("selectSlotFirst")); return; }
    setPaying(true);
    goTo(3);
    try {
      await handleCheckout(clinic._id, selectedSlot, t("checkoutFailed"));
    } catch (err) {
      toast.error(err.message || t("paymentError"));
      setPaying(false);
      goTo(2);
    }
  }

  return (
    <Wrap dir="rtl">

      {/* Progress */}
      <ProgressWrap>
        {STAGES.map((s, i) => {
          const num = i + 1;
          const done = stage > num;
          const active = stage === num;
          return (
            <Fragment key={num}>
              <StepItem>
                <StepCircle $done={done} $active={active}>
                  {done ? <HiCheck /> : num}
                </StepCircle>
                <StepLabel $done={done} $active={active}>{s.label}</StepLabel>
              </StepItem>
              {i < STAGES.length - 1 && (
                <StepLine $done={done} />
              )}
            </Fragment>
          );
        })}
      </ProgressWrap>

      {/* ─── Stage 1: Pick date & time ─── */}
      {stage === 1 && (
        <Stage $dir={dir}>
          <SectionTitle>{t("bookAppointmentTitle")}</SectionTitle>
          <SectionSub>{t("chooseDateTimeDesc")}</SectionSub>

          <div style={{ marginTop: "2.8rem" }}>
            <SectionLabel>{t("chooseDayLabel")}</SectionLabel>
            <DateRow>
              {dates.length === 0 && (
                <NoSlots>{t("noSlotsNow")}</NoSlots>
              )}
              {dates.map(d => {
                const dt = new Date(d);
                return (
                  <DatePill
                    key={d}
                    $active={activeDate === d}
                    onClick={() => {
                      setSelectedDate(d);
                      if (selectedSlotObj && !isSameDay(new Date(selectedSlotObj.startTime), dt)) {
                        setSelectedSlot(null);
                      }
                    }}
                  >
                    <span className="day-name">{format(dt, "EEE", { locale: ar })}</span>
                    <span className="day-num">{format(dt, "d")}</span>
                    <span className="month">{format(dt, "MMM", { locale: ar })}</span>
                  </DatePill>
                );
              })}
            </DateRow>

            <SectionLabel>{t("chooseTimeLabel")}</SectionLabel>
            <TimesGrid>
              {slotsForDate.length === 0 && <NoSlots>{t("noTimesForDay")}</NoSlots>}
              {slotsForDate.map(slot => (
                <TimeBtn
                  key={slot._id}
                  $selected={selectedSlot === slot._id}
                  $booked={slot.isBooked}
                  disabled={slot.isBooked}
                  onClick={() => setSelectedSlot(slot._id)}
                >
                  <LuClock3 />
                  {format(new Date(slot.startTime), "hh:mm a")}
                  {slot.isBooked && t("bookedSlotLabel")}
                </TimeBtn>
              ))}
            </TimesGrid>
          </div>

          <NextBtn
            $disabled={!selectedSlot}
            disabled={!selectedSlot}
            onClick={() => goTo(2)}
          >
            {t("reviewBookingBtn")}
            <HiArrowLeft />
          </NextBtn>
        </Stage>
      )}

      {/* ─── Stage 2: Review ─── */}
      {stage === 2 && selectedSlotObj && (
        <Stage $dir={dir}>
          <SectionTitle>{t("reviewBookingTitle")}</SectionTitle>
          <SectionSub>{t("checkBeforePay")}</SectionSub>

          <ReviewCard style={{ marginTop: "2.8rem" }}>
            <ReviewRow>
              <ReviewIcon><HiCalendarDays /></ReviewIcon>
              <ReviewInfo>
                <div className="label">{t("dateLabel")}</div>
                <div className="val">
                  {format(new Date(selectedSlotObj.startTime), "EEEE، d MMMM yyyy", { locale: ar })}
                </div>
              </ReviewInfo>
            </ReviewRow>

            <Divider />

            <ReviewRow>
              <ReviewIcon><LuClock3 /></ReviewIcon>
              <ReviewInfo>
                <div className="label">{t("timeReview")}</div>
                <div className="val">
                  {format(new Date(selectedSlotObj.startTime), "hh:mm a")}
                  {selectedSlotObj.endTime && (
                    <span style={{ color: "var(--color-grey-400)", fontWeight: 400 }}>
                      {" "}← {format(new Date(selectedSlotObj.endTime), "hh:mm a")}
                    </span>
                  )}
                </div>
              </ReviewInfo>
            </ReviewRow>

            <Divider />

            <ReviewRow>
              <ReviewIcon $bg="#f0fdf4" $color="#16a34a">🏥</ReviewIcon>
              <ReviewInfo>
                <div className="label">{t("clinicReview")}</div>
                <div className="val">{clinic.name}</div>
              </ReviewInfo>
            </ReviewRow>
          </ReviewCard>

          <PriceRow>
            <span className="label">{t("consultationFeesLabel")}</span>
            <span className="price">
              {clinic.consultationFee}
              <span className="unit"> {t("currency")}</span>
            </span>
          </PriceRow>

          <NotesLabel htmlFor="notes">
            <FiMessageSquare />
            {t("notesForDoctor")}
          </NotesLabel>
          <NotesArea
            id="notes"
            placeholder={t("notesPlaceholderApt")}
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />

          <ActionRow>
            <BackBtn onClick={() => goTo(1)}>
              <HiArrowRight />
              {t("back")}
            </BackBtn>
            <PayBtn onClick={handlePay} disabled={paying}>
              {paying ? <Spinner /> : <FiCreditCard />}
              {paying ? t("processingPayment") : t("confirmPayBtn")}
            </PayBtn>
          </ActionRow>

          <p style={{ textAlign: "center", fontSize: "1.2rem", color: "var(--color-grey-400)", marginTop: "1.4rem" }}>
            {t("secureStripeNote")}
          </p>
        </Stage>
      )}

      {/* ─── Stage 3: Going to payment ─── */}
      {stage === 3 && (
        <GoingWrap>
          <SpinnerLarge />
          <div>
            <SectionTitle>{t("redirectingPayment")}</SectionTitle>
            <SectionSub>{t("redirectingPaymentDesc")}</SectionSub>
          </div>
          <p style={{ fontSize: "1.3rem", color: "var(--color-grey-400)" }}>
            {t("encryptedByStripe")}
          </p>
        </GoingWrap>
      )}

    </Wrap>
  );
}
