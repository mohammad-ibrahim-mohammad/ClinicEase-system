import { useQuery } from "@tanstack/react-query";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import {
  HiOutlineCalendarDays,
  HiOutlineStar,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineXCircle,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineBuildingOffice2,
} from "react-icons/hi2";
import { getMyBookings } from "../../services/apiBookings";
import { getMyReviews } from "../../services/apiReviews";
import useUser from "../../features/authentication/useUser";
import Spinner from "../../ui/Spinner";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../context/LanguageContext";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

const WelcomeBanner = styled.div`
  background: linear-gradient(
    135deg,
    var(--color-brand-600) 0%,
    var(--color-brand-800) 100%
  );
  border-radius: 20px;
  padding: 3.2rem 3.6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  animation: ${fadeUp} 0.5s ease both;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const WelcomeText = styled.div``;

const WelcomeTitle = styled.h1`
  color: white;
  font-size: 2.4rem;
  font-weight: 800;
  margin-bottom: 0.6rem;
`;

const WelcomeSub = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.5rem;
`;

const WelcomeActions = styled.div`
  display: flex;
  gap: 1.2rem;
  flex-wrap: wrap;
`;

const WelcomeBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-size: 1.4rem;
  font-weight: 600;
  text-decoration: none;
  transition: 0.2s;
  white-space: nowrap;

  background: ${({ variant }) =>
    variant === "outline" ? "rgba(255,255,255,0.12)" : "white"};
  color: ${({ variant }) =>
    variant === "outline" ? "white" : "var(--color-brand-700)"};
  border: ${({ variant }) =>
    variant === "outline" ? "1px solid rgba(255,255,255,0.3)" : "none"};

  &:hover {
    transform: translateY(-2px);
    background: ${({ variant }) =>
      variant === "outline" ? "rgba(255,255,255,0.2)" : "#f0f0ff"};
  }

  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  animation: ${fadeUp} 0.6s ease both;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 16px;
  padding: 2.4rem 2.8rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  gap: 1.8rem;
`;

const StatIcon = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: ${({ color }) => color || "var(--color-brand-50)"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 2.4rem;
    height: 2.4rem;
    color: ${({ iconColor }) => iconColor || "var(--color-brand-600)"};
  }
`;

const StatInfo = styled.div``;

const StatNum = styled.div`
  font-size: 2.8rem;
  font-weight: 900;
  color: var(--color-grey-900);
  line-height: 1;
  margin-bottom: 0.4rem;
`;

const StatLabel = styled.div`
  font-size: 1.3rem;
  color: var(--color-grey-500);
  font-weight: 500;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  animation: ${fadeUp} 0.7s ease both;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-grey-800);
  display: flex;
  align-items: center;
  gap: 1rem;

  svg {
    width: 2rem;
    height: 2rem;
    color: var(--color-brand-600);
  }
`;

const ViewAllLink = styled(Link)`
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-brand-600);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Card = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
`;

const EmptyState = styled.div`
  padding: 4rem 2rem;
  text-align: center;
  color: var(--color-grey-400);

  p {
    font-size: 1.5rem;
    margin-top: 1rem;
  }
`;

const EmptyIcon = styled.div`
  font-size: 3.6rem;
  margin-bottom: 1rem;
`;

const BookingItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  padding: 1.8rem 2.4rem;
  border-bottom: 1px solid var(--color-grey-100);
  transition: 0.2s;

  &:last-child {
    border-bottom: none;
  }
  &:hover {
    background: var(--color-grey-50);
  }
`;

const ClinicThumb = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  flex-shrink: 0;
  overflow: hidden;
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
    color: var(--color-brand-600);
  }
`;

const BookingInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const BookingClinic = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-grey-900);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const BookingMeta = styled.div`
  font-size: 1.2rem;
  color: var(--color-grey-500);
  margin-top: 0.3rem;
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 1.2rem;
  border-radius: 999px;
  font-size: 1.2rem;
  font-weight: 600;
  white-space: nowrap;

  ${({ $status }) => {
    if ($status === "checked-in")
      return "background: var(--color-green-100); color: var(--color-green-700);";
    if ($status === "checked-out")
      return "background: var(--color-blue-100); color: var(--color-blue-700);";
    if ($status === "cancelled")
      return "background: var(--color-red-100); color: var(--color-red-700);";
    return "background: var(--color-yellow-100); color: var(--color-yellow-700);";
  }}
`;

const BookingPrice = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-brand-600);
  flex-shrink: 0;
  white-space: nowrap;
`;

const ReviewItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.6rem;
  padding: 1.8rem 2.4rem;
  border-bottom: 1px solid var(--color-grey-100);
  transition: 0.2s;

  &:last-child {
    border-bottom: none;
  }
  &:hover {
    background: var(--color-grey-50);
  }
`;

const ReviewClinicImg = styled.img`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  object-fit: cover;
  flex-shrink: 0;
  border: 2px solid var(--color-grey-100);
`;

const ReviewClinicPlaceholder = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--color-brand-50);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  svg {
    width: 2rem;
    height: 2rem;
    color: var(--color-brand-400);
  }
`;

const ReviewInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const ReviewClinicName = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-grey-900);
`;

const ReviewStars = styled.div`
  color: var(--color-star);
  font-size: 1.4rem;
  margin: 0.3rem 0;
`;

const ReviewText = styled.div`
  font-size: 1.3rem;
  color: var(--color-grey-500);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ReviewDate = styled.div`
  font-size: 1.2rem;
  color: var(--color-grey-400);
  flex-shrink: 0;
`;

function useStatusLabels() {
  const { t } = useTranslation();
  return {
    unconfirmed: t("statusPending"),
    "checked-in": t("statusConfirmed"),
    "checked-out": t("statusCompleted"),
    cancelled: t("statusCancelled"),
  };
}

function StatusIcon({ status }) {
  if (status === "checked-in" || status === "checked-out")
    return <HiOutlineCheckCircle />;
  if (status === "cancelled") return <HiOutlineXCircle />;
  return <HiOutlineClock />;
}

function formatBookingTime(timeslot, locale = "ar") {
  if (!timeslot?.startTime) return "";
  const start = new Date(timeslot.startTime).toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = new Date(timeslot.startTime).toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
  });
  const end = timeslot.endTime
    ? " – " +
      new Date(timeslot.endTime).toLocaleTimeString(locale, {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";
  return `${start}${end} · ${date}`;
}

function UserDashboard() {
  const { user } = useUser();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const STATUS_LABELS = useStatusLabels();

  const { data: bookingsData, isLoading: bookingsLoading } = useQuery({
    queryKey: ["my-bookings-dashboard"],
    queryFn: () => getMyBookings({ pagination: { page: 1, limit: 5 } }),
  });

  const { data: completedData } = useQuery({
    queryKey: ["my-bookings-completed-count"],
    queryFn: () =>
      getMyBookings({
        filter: "checked-out",
        pagination: { page: 1, limit: 1 },
      }),
  });

  const { data: reviewsData, isLoading: reviewsLoading } = useQuery({
    queryKey: ["my-reviews"],
    queryFn: () => getMyReviews({ pagination: { page: 1, limit: 5 } }),
  });

  const bookings = bookingsData?.data || [];
  const reviews = reviewsData?.data || [];
  const totalBookings = bookingsData?.total || 0;
  const totalCompleted = completedData?.total || 0;
  const totalReviews = reviewsData?.total || 0;

  return (
    <Page>
      <WelcomeBanner>
        <WelcomeText>
          <WelcomeTitle>
            {t("welcomeUser", { name: user?.name?.split(" ")[0] })} 👋
          </WelcomeTitle>
          <WelcomeSub>{t("dashboardSub")}</WelcomeSub>
        </WelcomeText>
        <WelcomeActions>
          <WelcomeBtn to="/allclinics">
            <HiOutlineBuildingOffice2 />
            {t("bookNew")}
          </WelcomeBtn>
          <WelcomeBtn to="/dashboard/account" variant="outline">
            <HiOutlineArrowTopRightOnSquare />
            {t("accountSettings")}
          </WelcomeBtn>
        </WelcomeActions>
      </WelcomeBanner>

      <StatsRow>
        <StatCard>
          <StatIcon
            color="var(--color-brand-50)"
            iconColor="var(--color-brand-600)"
          >
            <HiOutlineCalendarDays />
          </StatIcon>
          <StatInfo>
            <StatNum>{bookingsLoading ? "—" : totalBookings}</StatNum>
            <StatLabel>{t("totalBookings")}</StatLabel>
          </StatInfo>
        </StatCard>

        <StatCard>
          <StatIcon
            color="var(--color-green-100)"
            iconColor="var(--color-green-600)"
          >
            <HiOutlineCheckCircle />
          </StatIcon>
          <StatInfo>
            <StatNum>{bookingsLoading ? "—" : totalCompleted}</StatNum>
            <StatLabel>{t("completedVisits")}</StatLabel>
          </StatInfo>
        </StatCard>

        <StatCard>
          <StatIcon
            color="var(--color-yellow-100)"
            iconColor="var(--color-yellow-700)"
          >
            <HiOutlineStar />
          </StatIcon>
          <StatInfo>
            <StatNum>{reviewsLoading ? "—" : totalReviews}</StatNum>
            <StatLabel>{t("myReviews")}</StatLabel>
          </StatInfo>
        </StatCard>
      </StatsRow>

      <Section>
        <SectionHeader>
          <SectionTitle>
            <HiOutlineCalendarDays />
            {t("recentBookings")}
          </SectionTitle>
          <ViewAllLink to="/dashboard/my-bookings">{t("viewAll")}</ViewAllLink>
        </SectionHeader>

        <Card>
          {bookingsLoading ? (
            <Spinner />
          ) : bookings.length === 0 ? (
            <EmptyState>
              <EmptyIcon>📅</EmptyIcon>
              <p>{t("noBookingsYet")}</p>
            </EmptyState>
          ) : (
            bookings.map((b) => (
              <BookingItem key={b._id}>
                <ClinicThumb>
                  {b.clinic?.imageCover ? (
                    <img
                      src={`http://localhost:8000/img/clinics/${b.clinic.imageCover}`}
                      alt={b.clinic.name}
                    />
                  ) : (
                    <HiOutlineBuildingOffice2 />
                  )}
                </ClinicThumb>
                <BookingInfo>
                  <BookingClinic>{b.clinic?.name || t("clinic")}</BookingClinic>
                  <BookingMeta>
                    {b.clinic?.specialization &&
                      `${b.clinic.specialization} · `}
                    {formatBookingTime(
                      b.timeslot,
                      language === "ar" ? "ar-SA" : "en-GB",
                    )}
                  </BookingMeta>
                </BookingInfo>
                <StatusBadge $status={b.status}>
                  <StatusIcon status={b.status} />
                  {STATUS_LABELS[b.status] || b.status}
                </StatusBadge>
                <BookingPrice>
                  {b.price} {t("currency")}
                </BookingPrice>
              </BookingItem>
            ))
          )}
        </Card>
      </Section>

      <Section>
        <SectionHeader>
          <SectionTitle>
            <HiOutlineStar />
            {t("myReviews")}
          </SectionTitle>
          {totalReviews > 5 && (
            <ViewAllLink to="/dashboard/my-reviews">{t("viewAll")}</ViewAllLink>
          )}
        </SectionHeader>

        <Card>
          {reviewsLoading ? (
            <Spinner />
          ) : reviews.length === 0 ? (
            <EmptyState>
              <EmptyIcon>⭐</EmptyIcon>
              <p>{t("noReviewsYet")}</p>
            </EmptyState>
          ) : (
            reviews.map((r) => (
              <ReviewItem key={r._id}>
                {r.clinic?.imageCover ? (
                  <ReviewClinicImg
                    src={`http://localhost:8000/img/clinics/${r.clinic.imageCover}`}
                    alt={r.clinic?.name}
                  />
                ) : (
                  <ReviewClinicPlaceholder>
                    <HiOutlineBuildingOffice2 />
                  </ReviewClinicPlaceholder>
                )}
                <ReviewInfo>
                  <ReviewClinicName>
                    {r.clinic?.name || t("clinic")}
                  </ReviewClinicName>
                  <ReviewStars>
                    {"★".repeat(r.rating)}
                    {"☆".repeat(5 - r.rating)}
                  </ReviewStars>
                  <ReviewText>{r.review}</ReviewText>
                </ReviewInfo>
                <ReviewDate>
                  {new Date(r.createdAt).toLocaleDateString(
                    language === "ar" ? "ar-SA" : "en-GB",
                  )}
                </ReviewDate>
              </ReviewItem>
            ))
          )}
        </Card>
      </Section>
    </Page>
  );
}

export default UserDashboard;
