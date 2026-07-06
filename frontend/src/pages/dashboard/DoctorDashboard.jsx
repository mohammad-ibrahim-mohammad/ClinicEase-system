import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import {
  HiOutlineCalendarDays,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineXCircle,
  HiOutlineBanknotes,
  HiOutlineClipboardDocumentList,
  HiOutlineBuildingOffice2,
  HiOutlineArrowTrendingUp,
  HiOutlineSun,
  HiOutlineTrash,
  HiOutlinePencilSquare,
  HiOutlineUser,
} from "react-icons/hi2";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import {
  getDoctorBookings,
  approveBooking,
  rejectBooking,
  deleteBooking,
} from "../../services/apiBookings";
import useUser from "../../features/authentication/useUser";
import Spinner from "../../ui/Spinner";
import { formatCurrency } from "../../utils/helpers";
import { formatInTimeZone } from "date-fns-tz";
import { useTranslation } from "react-i18next";

/* ─────────────────────── animations ─────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ─────────────────────── shared primitives ─────────────────────── */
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
  background: ${({ $variant }) =>
    $variant === "outline" ? "rgba(255,255,255,.12)" : "white"};
  color: ${({ $variant }) =>
    $variant === "outline" ? "white" : "var(--color-brand-700)"};
  border: ${({ $variant }) =>
    $variant === "outline" ? "1px solid rgba(255,255,255,.3)" : "none"};
  &:hover {
    transform: translateY(-2px);
    background: ${({ $variant }) =>
      $variant === "outline" ? "rgba(255,255,255,.2)" : "#f0f0ff"};
  }
  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
`;

/* ─────────────────────── section label ─────────────────────── */
const SectionLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  animation: ${fadeUp} 0.55s ease both;
`;
const SectionLabelIcon = styled.div`
  width: 3.2rem;
  height: 3.2rem;
  border-radius: 10px;
  background: ${({ $bg }) => $bg || "var(--color-brand-50)"};
  display: flex;
  align-items: center;
  justify-content: center;
  svg {
    width: 1.8rem;
    height: 1.8rem;
    color: ${({ $color }) => $color || "var(--color-brand-600)"};
  }
`;
const SectionLabelText = styled.div`
  h3 {
    font-size: 1.7rem;
    font-weight: 800;
    color: var(--color-grey-800);
    margin: 0;
  }
  p {
    font-size: 1.3rem;
    color: var(--color-grey-500);
    margin: 0.2rem 0 0;
  }
`;

/* ─────────────────────── overall stats grid ─────────────────────── */
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  animation: ${fadeUp} 0.6s ease both;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 560px) {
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
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
  }
`;
const StatIcon = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: ${({ $bg }) => $bg || "var(--color-brand-50)"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  svg {
    width: 2.4rem;
    height: 2.4rem;
    color: ${({ $color }) => $color || "var(--color-brand-600)"};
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

/* ─────────────────────── TODAY section ─────────────────────── */
const TodayGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  animation: ${fadeUp} 0.62s ease both;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const TodayCard = styled.div`
  background: ${({ $gradient }) => $gradient || "var(--color-grey-0)"};
  border: none;
  border-radius: 20px;
  padding: 2.8rem 2.4rem;
  box-shadow: ${({ $shadow }) => $shadow || "var(--shadow-sm)"};
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  position: relative;
  overflow: hidden;

  /* decorative circle */
  &::after {
    content: "";
    position: absolute;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    top: -30px;
    left: -30px;
  }
`;

const TodayCardIcon = styled.div`
  width: 4.4rem;
  height: 4.4rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  svg {
    width: 2.2rem;
    height: 2.2rem;
    color: white;
  }
`;
const TodayCardNum = styled.div`
  font-size: 3.4rem;
  font-weight: 900;
  color: white;
  line-height: 1;
`;
const TodayCardLabel = styled.div`
  font-size: 1.35rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
`;
const TodayDateBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: rgba(255, 255, 255, 0.18);
  color: white;
  font-size: 1.2rem;
  font-weight: 600;
  padding: 0.4rem 1rem;
  border-radius: 50px;
  align-self: flex-start;
`;

/* ─────────────────────── charts ─────────────────────── */
const ChartsRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 2.4rem;
  animation: ${fadeUp} 0.65s ease both;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 16px;
  padding: 2.4rem;
  box-shadow: var(--shadow-sm);
`;
const ChartTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-grey-700);
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  svg {
    width: 1.8rem;
    height: 1.8rem;
    color: var(--color-brand-600);
  }
`;

/* ─────────────────────── recent bookings ─────────────────────── */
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

const BookingItem = styled.div`
  display: grid;
  grid-template-columns: 2.4rem 1fr 14rem 10rem 9rem auto;
  align-items: center;
  gap: 1.4rem;
  padding: 1.6rem 2.4rem;
  border-bottom: 1px solid var(--color-grey-100);
  transition: background 0.15s;
  &:last-child {
    border-bottom: none;
  }
  &:hover {
    background: var(--color-grey-50);
  }

  @media (max-width: 1100px) {
    grid-template-columns: 2.4rem 1fr 10rem auto;
  }
`;

const BookingNumber = styled.div`
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 50%;
  background: var(--color-grey-100);
  color: var(--color-grey-500);
  font-size: 1.1rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const PatientCell = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 0;
`;

const PatientAvatar = styled.div`
  width: 3.8rem;
  height: 3.8rem;
  border-radius: 12px;
  background: var(--color-brand-50);
  color: var(--color-brand-600);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  svg {
    width: 2rem;
    height: 2rem;
  }
`;

const PatientInfo = styled.div`
  min-width: 0;
`;
const PatientName = styled.div`
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-grey-900);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
const BookingMeta = styled.div`
  font-size: 1.15rem;
  color: var(--color-grey-400);
  margin-top: 0.15rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const TimeCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  @media (max-width: 1100px) {
    display: none;
  }
`;
const TimePrimary = styled.div`
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--color-grey-800);
`;
const TimeSecondary = styled.div`
  font-size: 1.15rem;
  color: var(--color-grey-400);
`;

const PriceCell = styled.div`
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--color-brand-600);
  white-space: nowrap;
  @media (max-width: 1100px) {
    display: none;
  }
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 1.2rem;
  border-radius: 999px;
  font-size: 1.2rem;
  font-weight: 600;
  white-space: nowrap;
  ${({ $status }) => {
    if ($status === "checked-in")
      return "background:var(--color-green-100);color:var(--color-green-700);";
    if ($status === "checked-out")
      return "background:var(--color-blue-100);color:var(--color-blue-700);";
    if ($status === "cancelled")
      return "background:var(--color-red-100);color:var(--color-red-700);";
    return "background:var(--color-yellow-100);color:var(--color-yellow-700);";
  }}
`;

const EmptyState = styled.div`
  padding: 5rem 2rem;
  text-align: center;
  color: var(--color-grey-400);
  p {
    font-size: 1.5rem;
    margin-top: 1rem;
  }
`;

const ActionRow = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
`;

const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 1rem;
  border-radius: 8px;
  font-size: 1.2rem;
  font-weight: 700;
  cursor: pointer;
  border: 1.5px solid transparent;
  font-family: inherit;
  transition: all 0.18s ease;
  white-space: nowrap;
  svg {
    width: 1.5rem;
    height: 1.5rem;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    transform: none !important;
  }

  &.approve {
    background: #f0fdf4;
    color: #16a34a;
    border-color: #bbf7d0;
    &:hover:not(:disabled) {
      background: #16a34a;
      color: white;
      border-color: #16a34a;
      transform: translateY(-1px);
      box-shadow: 0 3px 8px rgba(22, 163, 74, 0.3);
    }
  }
  &.reject {
    background: #fff1f2;
    color: #dc2626;
    border-color: #fecaca;
    &:hover:not(:disabled) {
      background: #dc2626;
      color: white;
      border-color: #dc2626;
      transform: translateY(-1px);
      box-shadow: 0 3px 8px rgba(220, 38, 38, 0.3);
    }
  }
  &.edit {
    background: #eff6ff;
    color: #2563eb;
    border-color: #bfdbfe;
    &:hover:not(:disabled) {
      background: #2563eb;
      color: white;
      border-color: #2563eb;
      transform: translateY(-1px);
      box-shadow: 0 3px 8px rgba(37, 99, 235, 0.3);
    }
  }
  &.delete {
    background: #fafafa;
    color: var(--color-grey-500);
    border-color: var(--color-grey-200);
    &:hover:not(:disabled) {
      background: #fee2e2;
      color: #dc2626;
      border-color: #fca5a5;
      transform: translateY(-1px);
    }
  }
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2.4rem 1fr 14rem 10rem 9rem auto;
  gap: 1.4rem;
  padding: 1rem 2.4rem;
  background: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);

  @media (max-width: 1100px) {
    grid-template-columns: 2.4rem 1fr 10rem auto;
  }
`;

const TableHeaderCell = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-grey-400);
  text-transform: uppercase;
  letter-spacing: 0.06em;

  &.hide-md {
    @media (max-width: 1100px) {
      display: none;
    }
  }
`;

/* ═══════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════ */
function DoctorDashboard() {
  const { user } = useUser();
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  /* ── Approve mutation ── */
  const { mutate: doApprove, isPending: isApproving } = useMutation({
    mutationFn: approveBooking,
    onSuccess: () => {
      toast.success("✅ تم قبول الحجز بنجاح");
      queryClient.invalidateQueries({ queryKey: ["doctor-dashboard"] });
    },
    onError: (err) => toast.error(err.message || "فشل قبول الحجز"),
  });

  /* ── Reject mutation ── */
  const { mutate: doReject, isPending: isRejecting } = useMutation({
    mutationFn: rejectBooking,
    onSuccess: () => {
      toast.success("🚫 تم رفض الحجز");
      queryClient.invalidateQueries({ queryKey: ["doctor-dashboard"] });
    },
    onError: (err) => toast.error(err.message || "فشل رفض الحجز"),
  });

  /* ── Delete mutation ── */
  const { mutate: doDelete, isPending: isDeleting } = useMutation({
    mutationFn: deleteBooking,
    onSuccess: () => {
      toast.success("🗑️ تم حذف الحجز");
      queryClient.invalidateQueries({ queryKey: ["doctor-dashboard-all"] });
      queryClient.invalidateQueries({
        queryKey: ["doctor-dashboard-chart-data"],
      });
    },
    onError: (err) => toast.error(err.message || "فشل حذف الحجز"),
  });

  const isMutating = isApproving || isRejecting || isDeleting;

  const STATUS_LABELS = {
    unconfirmed: t("statusPending"),
    "checked-in": t("statusConfirmed"),
    "checked-out": t("statusCompleted"),
    cancelled: t("statusCancelled"),
  };

  /* ── Queries ── */
  const { data: allData, isLoading } = useQuery({
    queryKey: ["doctor-dashboard-all"],
    queryFn: () => getDoctorBookings({ pagination: { page: 1, limit: 5 } }),
  });

  const { data: pendingData } = useQuery({
    queryKey: ["doctor-dashboard-pending"],
    queryFn: () =>
      getDoctorBookings({
        filter: "unconfirmed",
        pagination: { page: 1, limit: 1 },
      }),
  });
  const { data: confirmedData } = useQuery({
    queryKey: ["doctor-dashboard-confirmed"],
    queryFn: () =>
      getDoctorBookings({
        filter: "checked-in",
        pagination: { page: 1, limit: 1 },
      }),
  });
  const { data: completedData } = useQuery({
    queryKey: ["doctor-dashboard-completed"],
    queryFn: () =>
      getDoctorBookings({
        filter: "checked-out",
        pagination: { page: 1, limit: 1 },
      }),
  });
  const { data: cancelledData } = useQuery({
    queryKey: ["doctor-dashboard-cancelled"],
    queryFn: () =>
      getDoctorBookings({
        filter: "cancelled",
        pagination: { page: 1, limit: 1 },
      }),
  });

  /* Large fetch for line chart + today stats */
  const { data: chartRaw } = useQuery({
    queryKey: ["doctor-dashboard-chart-data"],
    queryFn: () => getDoctorBookings({ pagination: { page: 1, limit: 200 } }),
  });

  /* ── Derived values ── */
  const recentBookings = allData?.data || [];
  const totalBookings = allData?.total ?? 0;
  const pendingCount = pendingData?.total ?? 0;
  const confirmedCount = confirmedData?.total ?? 0;
  const completedCount = completedData?.total ?? 0;
  const cancelledCount = cancelledData?.total ?? 0;
  const totalRevenue = recentBookings.reduce((s, b) => s + (b.price || 0), 0);

  /* Bar chart data */
  const barChartData = [
    { name: t("statusPending"), value: pendingCount, fill: "#f59e0b" },
    { name: t("statusConfirmed"), value: confirmedCount, fill: "#10b981" },
    { name: t("statusCompleted"), value: completedCount, fill: "#3b82f6" },
    { name: t("statusCancelled"), value: cancelledCount, fill: "#ef4444" },
  ];

  /* ── Today stats ── */
  const allChartBookings = chartRaw?.data || [];
  const todayStr = new Date().toISOString().split("T")[0];

  const todayBookings = allChartBookings.filter((b) => {
    if (!b.timeslot?.startTime) return false;
    return (
      new Date(b.timeslot.startTime).toISOString().split("T")[0] === todayStr
    );
  });
  const todayTotal = todayBookings.length;
  const todayConfirmed = todayBookings.filter(
    (b) => b.status === "checked-in",
  ).length;
  const todayRevenue = todayBookings.reduce((s, b) => s + (b.price || 0), 0);

  /* Today's display date */
  const todayDisplay = new Date().toLocaleDateString("ar-EG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  /* ── 7-day line chart ── */
  const lineChartData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const ds = d.toISOString().split("T")[0];
    const isToday = ds === todayStr;

    const dayBookings = allChartBookings.filter((b) => {
      if (!b.timeslot?.startTime) return false;
      return new Date(b.timeslot.startTime).toISOString().split("T")[0] === ds;
    });

    return {
      day: d.toLocaleDateString("ar-EG", { weekday: "short" }),
      date: ds,
      حجوزات: dayBookings.length,
      مؤكدة: dayBookings.filter((b) => b.status === "checked-in").length,
      isToday,
    };
  });

  if (isLoading) return <Spinner />;

  return (
    <Page>
      {/* ══ Welcome Banner ══ */}
      <WelcomeBanner>
        <WelcomeText>
          <WelcomeTitle>
            {t("doctorWelcomeTitle", { name: user?.name?.split(" ")[0] })}
          </WelcomeTitle>
          <WelcomeSub>{t("doctorDashboardSub")}</WelcomeSub>
        </WelcomeText>
        <WelcomeActions>
          <WelcomeBtn to="/dashboard/bookings">
            <HiOutlineCalendarDays />
            {t("manageBookings")}
          </WelcomeBtn>
          <WelcomeBtn to="/dashboard/my-clinic" $variant="outline">
            <HiOutlineBuildingOffice2 />
            {t("myClinic")}
          </WelcomeBtn>
        </WelcomeActions>
      </WelcomeBanner>

      {/* ══ Overall Stats ══ */}
      <StatsGrid>
        <StatCard>
          <StatIcon $bg="var(--color-brand-50)" $color="var(--color-brand-600)">
            <HiOutlineClipboardDocumentList />
          </StatIcon>
          <StatInfo>
            <StatNum>{totalBookings}</StatNum>
            <StatLabel>{t("totalBookings")}</StatLabel>
          </StatInfo>
        </StatCard>
        <StatCard>
          <StatIcon
            $bg="var(--color-yellow-100)"
            $color="var(--color-yellow-700)"
          >
            <HiOutlineClock />
          </StatIcon>
          <StatInfo>
            <StatNum>{pendingCount}</StatNum>
            <StatLabel>{t("statusPending")}</StatLabel>
          </StatInfo>
        </StatCard>
        <StatCard>
          <StatIcon
            $bg="var(--color-green-100)"
            $color="var(--color-green-700)"
          >
            <HiOutlineCheckCircle />
          </StatIcon>
          <StatInfo>
            <StatNum>{confirmedCount}</StatNum>
            <StatLabel>{t("statusConfirmed")}</StatLabel>
          </StatInfo>
        </StatCard>
        <StatCard>
          <StatIcon $bg="var(--color-blue-100)" $color="var(--color-blue-700)">
            <HiOutlineCalendarDays />
          </StatIcon>
          <StatInfo>
            <StatNum>{completedCount}</StatNum>
            <StatLabel>{t("statusCompleted")}</StatLabel>
          </StatInfo>
        </StatCard>
        <StatCard>
          <StatIcon $bg="var(--color-red-100)" $color="var(--color-red-700)">
            <HiOutlineXCircle />
          </StatIcon>
          <StatInfo>
            <StatNum>{cancelledCount}</StatNum>
            <StatLabel>{t("statusCancelled")}</StatLabel>
          </StatInfo>
        </StatCard>
        <StatCard>
          <StatIcon
            $bg="var(--color-green-100)"
            $color="var(--color-green-700)"
          >
            <HiOutlineBanknotes />
          </StatIcon>
          <StatInfo>
            <StatNum style={{ fontSize: "2rem" }}>
              {formatCurrency(totalRevenue)}
            </StatNum>
            <StatLabel>{t("revenueLastFive")}</StatLabel>
          </StatInfo>
        </StatCard>
      </StatsGrid>

      {/* ══ Today's Highlights ══ */}
      <div>
        <SectionLabel style={{ marginBottom: "1.6rem" }}>
          <SectionLabelIcon $bg="#fef3c7" $color="#d97706">
            <HiOutlineSun />
          </SectionLabelIcon>
          <SectionLabelText>
            <h3>إحصائيات اليوم</h3>
            <p>{todayDisplay}</p>
          </SectionLabelText>
        </SectionLabel>

        <TodayGrid>
          {/* Today's total */}
          <TodayCard
            $gradient="linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)"
            $shadow="0 8px 24px rgba(99,102,241,.35)"
          >
            <TodayDateBadge>📅 اليوم</TodayDateBadge>
            <TodayCardIcon>
              <HiOutlineClipboardDocumentList />
            </TodayCardIcon>
            <div>
              <TodayCardNum>{todayTotal}</TodayCardNum>
              <TodayCardLabel>إجمالي حجوزات اليوم</TodayCardLabel>
            </div>
          </TodayCard>

          {/* Today's confirmed */}
          <TodayCard
            $gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
            $shadow="0 8px 24px rgba(16,185,129,.35)"
          >
            <TodayDateBadge>✅ مؤكدة</TodayDateBadge>
            <TodayCardIcon>
              <HiOutlineCheckCircle />
            </TodayCardIcon>
            <div>
              <TodayCardNum>{todayConfirmed}</TodayCardNum>
              <TodayCardLabel>حجوزات مؤكدة اليوم</TodayCardLabel>
            </div>
          </TodayCard>

          {/* Today's revenue */}
          <TodayCard
            $gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
            $shadow="0 8px 24px rgba(245,158,11,.35)"
          >
            <TodayDateBadge>💰 إيرادات</TodayDateBadge>
            <TodayCardIcon>
              <HiOutlineBanknotes />
            </TodayCardIcon>
            <div>
              <TodayCardNum style={{ fontSize: "2.4rem" }}>
                {formatCurrency(todayRevenue)}
              </TodayCardNum>
              <TodayCardLabel>إيرادات اليوم</TodayCardLabel>
            </div>
          </TodayCard>
        </TodayGrid>
      </div>

      {/* ══ Charts Row: Bar + Line ══ */}
      <ChartsRow>
        {/* Bar: bookings by status */}
        <ChartCard>
          <ChartTitle>
            <HiOutlineClipboardDocumentList />
            {t("bookingsByStatusChart")}
          </ChartTitle>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barChartData} barSize={44}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-grey-100)"
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "var(--color-grey-500)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "var(--color-grey-500)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  fontSize: "1.3rem",
                  border: "1px solid var(--color-grey-200)",
                  background: "var(--color-grey-0)",
                  color: "var(--color-grey-800)",
                }}
                formatter={(val) => [val, t("bookingCountLabel")]}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {barChartData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Area: 7-day trend */}
        <ChartCard>
          <ChartTitle>
            <HiOutlineArrowTrendingUp />
            الحجوزات — آخر 7 أيام
          </ChartTitle>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart
              data={lineChartData}
              margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradConfirmed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-grey-100)"
              />
              <XAxis
                dataKey="day"
                tick={({ x, y, payload, index }) => {
                  const isToday = lineChartData[index]?.isToday;
                  return (
                    <text
                      x={x}
                      y={y + 12}
                      textAnchor="middle"
                      fontSize={11}
                      fontWeight={isToday ? 700 : 400}
                      fill={isToday ? "#6366f1" : "var(--color-grey-500)"}
                    >
                      {payload.value}
                      {isToday ? " ●" : ""}
                    </text>
                  );
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "var(--color-grey-500)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  fontSize: "1.3rem",
                  border: "1px solid var(--color-grey-200)",
                  background: "var(--color-grey-0)",
                }}
                labelFormatter={(label, payload) => {
                  const item = lineChartData.find((d) => d.day === label);
                  return item?.isToday ? `${label} (اليوم)` : label;
                }}
              />
              <Area
                type="monotone"
                dataKey="حجوزات"
                stroke="#6366f1"
                strokeWidth={2.5}
                fill="url(#gradTotal)"
                dot={{ r: 4, fill: "#6366f1", strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "#4f46e5" }}
              />
              <Area
                type="monotone"
                dataKey="مؤكدة"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#gradConfirmed)"
                dot={{ r: 3, fill: "#10b981", strokeWidth: 0 }}
                activeDot={{ r: 5, fill: "#059669" }}
                strokeDasharray="5 3"
              />
            </AreaChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div
            style={{
              display: "flex",
              gap: "2rem",
              marginTop: "1.4rem",
              paddingTop: "1rem",
              borderTop: "1px solid var(--color-grey-100)",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: ".6rem",
                fontSize: "1.25rem",
                color: "var(--color-grey-600)",
              }}
            >
              <span
                style={{
                  width: "2rem",
                  height: "3px",
                  background: "#6366f1",
                  display: "inline-block",
                  borderRadius: "2px",
                }}
              />
              إجمالي الحجوزات
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: ".6rem",
                fontSize: "1.25rem",
                color: "var(--color-grey-600)",
              }}
            >
              <span
                style={{
                  width: "2rem",
                  height: "3px",
                  background: "#10b981",
                  display: "inline-block",
                  borderRadius: "2px",
                  borderTop: "2px dashed #10b981",
                }}
              />
              مؤكدة
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: ".6rem",
                fontSize: "1.25rem",
                color: "#6366f1",
                fontWeight: 700,
              }}
            >
              <span>●</span>
              اليوم
            </div>
          </div>
        </ChartCard>
      </ChartsRow>

      {/* ══ Recent Bookings ══ */}
      <Section>
        <SectionHeader>
          <SectionTitle>
            <HiOutlineCalendarDays />
            {t("latestBookings")}
          </SectionTitle>
          <ViewAllLink to="/dashboard/bookings">{t("viewAll")}</ViewAllLink>
        </SectionHeader>

        <Card>
          {recentBookings.length === 0 ? (
            <EmptyState>
              <HiOutlineCalendarDays
                style={{ width: "4rem", height: "4rem", opacity: 0.3 }}
              />
              <p>{t("noBookingsYet")}</p>
            </EmptyState>
          ) : (
            <>
              <TableHeader>
                <TableHeaderCell />
                <TableHeaderCell>{t("patient") || "Patient"}</TableHeaderCell>
                <TableHeaderCell className="hide-md">
                  {t("time") || "Time"}
                </TableHeaderCell>
                <TableHeaderCell className="hide-md">
                  {t("price") || "Price"}
                </TableHeaderCell>
                <TableHeaderCell>{t("status") || "Status"}</TableHeaderCell>
                <TableHeaderCell>{t("actions") || "Actions"}</TableHeaderCell>
              </TableHeader>
              {recentBookings.map((b, idx) => {
                const startTime = b.timeslot?.startTime;
                const timeFmt = startTime
                  ? formatInTimeZone(startTime, "UTC", "hh:mm a")
                  : "—";
                const dateFmt = startTime
                  ? formatInTimeZone(startTime, "UTC", "MMM dd, yyyy")
                  : "";

                return (
                  <BookingItem key={b._id}>
                    <BookingNumber>{idx + 1}</BookingNumber>

                    <PatientCell>
                      <PatientAvatar>
                        {b.user?.photo ? (
                          <img
                            src={`http://localhost:8000/img/users/${b.user.photo}`}
                            alt=""
                          />
                        ) : (
                          <HiOutlineUser />
                        )}
                      </PatientAvatar>
                      <PatientInfo>
                        <PatientName>{b.user?.name || "—"}</PatientName>
                        <BookingMeta>{b.user?.email || ""}</BookingMeta>
                      </PatientInfo>
                    </PatientCell>

                    <TimeCell>
                      <TimePrimary>{timeFmt}</TimePrimary>
                      <TimeSecondary>{dateFmt}</TimeSecondary>
                    </TimeCell>

                    <PriceCell>{formatCurrency(b.price)}</PriceCell>

                    <StatusBadge $status={b.status}>
                      {STATUS_LABELS[b.status] || b.status}
                    </StatusBadge>

                    <ActionRow>
                      {b.status === "unconfirmed" && (
                        <>
                          <ActionBtn
                            className="approve"
                            disabled={isMutating}
                            onClick={() => doApprove(b._id)}
                            title="قبول الحجز"
                          >
                            <HiOutlineCheckCircle />
                            قبول
                          </ActionBtn>
                          <ActionBtn
                            className="reject"
                            disabled={isMutating}
                            onClick={() => doReject(b._id)}
                            title="رفض الحجز"
                          >
                            <HiOutlineXCircle />
                            رفض
                          </ActionBtn>
                        </>
                      )}
                      <ActionBtn
                        className="edit"
                        as={Link}
                        to={`/dashboard/bookings/${b._id}`}
                        title="تعديل الحجز"
                        style={{ textDecoration: "none" }}
                      >
                        <HiOutlinePencilSquare />
                      </ActionBtn>
                      <ActionBtn
                        className="delete"
                        disabled={isMutating}
                        onClick={() => {
                          if (window.confirm("هل تريد حذف هذا الحجز؟")) {
                            doDelete(b._id);
                          }
                        }}
                        title="حذف الحجز"
                      >
                        <HiOutlineTrash />
                      </ActionBtn>
                    </ActionRow>
                  </BookingItem>
                );
              })}
            </>
          )}
        </Card>
      </Section>
    </Page>
  );
}

export default DoctorDashboard;
