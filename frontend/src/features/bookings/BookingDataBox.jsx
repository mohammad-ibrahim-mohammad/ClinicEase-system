import styled from "styled-components";
import { format } from "date-fns";
import { useTranslation } from "react-i18next";
import {
  HiOutlineUser,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineIdentification,
  HiOutlineHomeModern,
  HiOutlineBeaker,
  HiOutlineCurrencyDollar,
  HiOutlineCheckBadge,
  HiOutlineExclamationCircle,
  HiOutlineCalendarDays,
  HiOutlineClock,
} from "react-icons/hi2";

import { formatCurrency } from "../../utils/helpers";

/* ── Outer wrapper ─────────────────────────────────────────── */
const Box = styled.section`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
`;

/* ── Coloured banner at the top ────────────────────────────── */
const Banner = styled.header`
  background: linear-gradient(
    135deg,
    var(--color-brand-600),
    var(--color-brand-800)
  );
  padding: 2.4rem 3.2rem;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
`;

const BannerLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;

  svg {
    width: 3rem;
    height: 3rem;
    opacity: 0.85;
    flex-shrink: 0;
  }
`;

const BannerTitle = styled.div`
  h2 {
    font-size: 2rem;
    font-weight: 700;
    margin: 0 0 0.2rem;
  }
  p {
    font-size: 1.3rem;
    opacity: 0.8;
    margin: 0;
  }
`;

const BannerDate = styled.div`
  text-align: end;
  font-size: 1.3rem;
  opacity: 0.85;
  line-height: 1.7;
`;

/* ── Two-column info grid ──────────────────────────────────── */
const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const InfoPanel = styled.div`
  padding: 2.8rem 3.2rem;

  &:first-child {
    border-inline-end: 1px solid var(--color-grey-100);
  }

  @media (max-width: 700px) {
    &:first-child {
      border-inline-end: none;
      border-bottom: 1px solid var(--color-grey-100);
    }
  }
`;

const PanelLabel = styled.p`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-grey-400);
  margin: 0 0 1.6rem;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem 0;
  color: var(--color-grey-700);
  font-size: 1.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-50);
  }

  svg {
    width: 1.8rem;
    height: 1.8rem;
    color: var(--color-brand-500);
    flex-shrink: 0;
  }

  span.val {
    font-weight: 500;
    color: var(--color-grey-800);
  }
`;

/* ── Appointment timeline ──────────────────────────────────── */
const Timeline = styled.div`
  display: flex;
  align-items: stretch;
  padding: 2.4rem 3.2rem;
  border-top: 1px solid var(--color-grey-100);
  background: var(--color-grey-50);
  gap: 0;
`;

const TimePoint = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;

  &:last-child {
    align-items: flex-end;
    text-align: end;
  }
`;

const TimeLabel = styled.span`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-grey-400);
  display: flex;
  align-items: center;
  gap: 0.4rem;

  svg {
    width: 1.4rem;
    height: 1.4rem;
  }
`;

const TimeValue = styled.span`
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-grey-800);
`;

const TimeDate = styled.span`
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;

const TimeArrow = styled.div`
  display: flex;
  align-items: center;
  padding: 0 2.4rem;
  color: var(--color-brand-400);
  font-size: 2.4rem;
  padding-top: 1.4rem;
`;

/* ── Payment footer ────────────────────────────────────────── */
const PaymentBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.8rem 3.2rem;
  border-top: 1px solid var(--color-grey-100);
  background: ${(p) =>
    p.$paid ? "var(--color-green-100)" : "var(--color-yellow-100)"};
  color: ${(p) =>
    p.$paid ? "var(--color-green-700)" : "var(--color-yellow-700)"};
  flex-wrap: wrap;
  gap: 1rem;
`;

const PriceGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  svg {
    width: 2.2rem;
    height: 2.2rem;
  }
`;

const PriceAmount = styled.span`
  font-size: 2rem;
  font-weight: 700;
`;

const PriceLabel = styled.span`
  font-size: 1.3rem;
  opacity: 0.75;
`;

const PaidBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.4rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;

  svg {
    width: 2rem;
    height: 2rem;
  }
`;

/* ── Booked-on footer ──────────────────────────────────────── */
const BookedOn = styled.footer`
  padding: 1.2rem 3.2rem;
  font-size: 1.2rem;
  color: var(--color-grey-400);
  text-align: end;
  border-top: 1px solid var(--color-grey-50);
`;

function BookingDataBox({ booking = {} }) {
  const { t } = useTranslation();

  const {
    createdAt,
    price,
    paid,
    clinic: { name: clinicName, specialization } = {},
    timeslot: { startTime, endTime } = {},
    user: { name: userName, email, phone, gender } = {},
  } = booking;

  return (
    <Box>
      {/* Banner */}
      <Banner>
        <BannerLeft>
          <HiOutlineHomeModern />
          <BannerTitle>
            <h2>{clinicName || t("clinic")}</h2>
            <p>{specialization || t("appointment")}</p>
          </BannerTitle>
        </BannerLeft>

        <BannerDate>
          {startTime ? (
            <>
              <div>{format(new Date(startTime), "EEEE, MMMM dd yyyy")}</div>
              <div>
                {format(new Date(startTime), "hh:mm a")}
                {" — "}
                {endTime ? format(new Date(endTime), "hh:mm a") : "--"}
              </div>
            </>
          ) : (
            t("noAppointmentDate")
          )}
        </BannerDate>
      </Banner>

      {/* Patient + Clinic panels */}
      <Grid>
        {/* Patient */}
        <InfoPanel>
          <PanelLabel>{t("patientInformation")}</PanelLabel>

          <InfoRow>
            <HiOutlineUser />
            <span>{t("nameLabel")}&nbsp;</span>
            <span className="val">{userName || "—"}</span>
          </InfoRow>
          <InfoRow>
            <HiOutlineEnvelope />
            <span>{t("emailLabel")}&nbsp;</span>
            <span className="val">{email || "—"}</span>
          </InfoRow>
          <InfoRow>
            <HiOutlinePhone />
            <span>{t("phoneLabel")}&nbsp;</span>
            <span className="val">{phone || "—"}</span>
          </InfoRow>
          <InfoRow>
            <HiOutlineIdentification />
            <span>{t("genderLabel")}&nbsp;</span>
            <span className="val" style={{ textTransform: "capitalize" }}>
              {gender || "—"}
            </span>
          </InfoRow>
        </InfoPanel>

        {/* Clinic */}
        <InfoPanel>
          <PanelLabel>{t("clinicInformation")}</PanelLabel>

          <InfoRow>
            <HiOutlineHomeModern />
            <span>{t("clinic")}&nbsp;</span>
            <span className="val">{clinicName || "—"}</span>
          </InfoRow>
          <InfoRow>
            <HiOutlineBeaker />
            <span>{t("specializationLabel")}&nbsp;</span>
            <span className="val">{specialization || "—"}</span>
          </InfoRow>
          <InfoRow>
            <HiOutlineCalendarDays />
            <span>{t("dateLabel")}&nbsp;</span>
            <span className="val">
              {startTime
                ? format(new Date(startTime), "MMM dd, yyyy")
                : "—"}
            </span>
          </InfoRow>
        </InfoPanel>
      </Grid>

      {/* Timeline */}
      {(startTime || endTime) && (
        <Timeline>
          <TimePoint>
            <TimeLabel>
              <HiOutlineClock />
              {t("startLabel")}
            </TimeLabel>
            <TimeValue>
              {startTime ? format(new Date(startTime), "hh:mm a") : "--"}
            </TimeValue>
            <TimeDate>
              {startTime
                ? format(new Date(startTime), "EEE, MMM dd")
                : ""}
            </TimeDate>
          </TimePoint>

          <TimeArrow>→</TimeArrow>

          <TimePoint>
            <TimeLabel>
              <HiOutlineClock />
              {t("endLabel")}
            </TimeLabel>
            <TimeValue>
              {endTime ? format(new Date(endTime), "hh:mm a") : "--"}
            </TimeValue>
            <TimeDate>
              {endTime ? format(new Date(endTime), "EEE, MMM dd") : ""}
            </TimeDate>
          </TimePoint>
        </Timeline>
      )}

      {/* Payment */}
      <PaymentBar $paid={paid}>
        <PriceGroup>
          <HiOutlineCurrencyDollar />
          <PriceAmount>{formatCurrency(price ?? 0)}</PriceAmount>
          <PriceLabel>{t("consultationFeeSmall")}</PriceLabel>
        </PriceGroup>

        <PaidBadge>
          {paid ? (
            <>
              <HiOutlineCheckBadge />
              {t("paidStatus")}
            </>
          ) : (
            <>
              <HiOutlineExclamationCircle />
              {t("awaitingPayment")}
            </>
          )}
        </PaidBadge>
      </PaymentBar>

      {/* Booked on */}
      <BookedOn>
        {t("bookedOn", {
          date: createdAt
            ? format(new Date(createdAt), "EEE, MMM dd yyyy, p")
            : "—",
        })}
      </BookedOn>
    </Box>
  );
}

export default BookingDataBox;
