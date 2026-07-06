import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import {
  HiOutlineUsers,
  HiOutlineHomeModern,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
  HiOutlineBanknotes,
  HiOutlineUserGroup,
  HiOutlineClipboardDocumentList,
  HiOutlineChartPie,
  HiOutlineStar,
  HiOutlineArrowTrendingUp,
  HiOutlineArrowTrendingDown,
  HiOutlineAcademicCap,
  HiOutlineCog6Tooth,
  HiOutlineChatBubbleLeftRight,
  HiOutlineShieldCheck,
  HiOutlineArrowUpRight,
} from "react-icons/hi2";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Cell, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { getClinics } from "../../services/apiClinics";
import { getUsers } from "../../services/apiUsers";
import {
  getClinicOverallStats,
  getClinicSpecializationStats,
} from "../../services/apiClinics";
import Spinner from "../../ui/Spinner";
import useUser from "../../features/authentication/useUser";
import { useTranslation } from "react-i18next";

/* ─────────────────────── animations ─────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

/* ─────────────────────── layout ─────────────────────── */
const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

/* ─────────────────────── hero banner ─────────────────────── */
const Hero = styled.div`
  background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, var(--color-brand-800) 100%);
  border-radius: 24px;
  padding: 3.4rem 3.8rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  position: relative;
  overflow: hidden;
  animation: ${fadeUp} 0.45s ease both;

  &::before {
    content: "";
    position: absolute;
    width: 300px; height: 300px; border-radius: 50%;
    background: rgba(255,255,255,.04);
    top: -80px; left: -80px;
    pointer-events: none;
  }
  &::after {
    content: "";
    position: absolute;
    width: 200px; height: 200px; border-radius: 50%;
    background: rgba(255,255,255,.03);
    bottom: -50px; right: 200px;
    pointer-events: none;
  }
`;
const HeroLeft = styled.div``;
const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  background: rgba(255,255,255,.12);
  color: rgba(255,255,255,.85);
  font-size: 1.2rem;
  font-weight: 600;
  padding: .4rem 1.1rem;
  border-radius: 50px;
  margin-bottom: 1rem;
  backdrop-filter: blur(4px);
  svg { width: 1.4rem; height: 1.4rem; }
`;
const HeroTitle = styled.h1`
  color: white;
  font-size: 2.6rem;
  font-weight: 900;
  margin: 0 0 .5rem;
  line-height: 1.2;
`;
const HeroSub = styled.p`
  color: rgba(255,255,255,.7);
  font-size: 1.45rem;
  margin: 0;
`;
const HeroRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1.2rem;
`;
const HeroDate = styled.div`
  background: rgba(255,255,255,.1);
  color: rgba(255,255,255,.8);
  font-size: 1.3rem;
  font-weight: 600;
  padding: .6rem 1.4rem;
  border-radius: 10px;
  backdrop-filter: blur(4px);
`;
const HeroActions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;
const HeroBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  padding: .9rem 1.8rem;
  border-radius: 10px;
  font-size: 1.35rem;
  font-weight: 700;
  text-decoration: none;
  transition: all .2s;
  white-space: nowrap;
  svg { width: 1.7rem; height: 1.7rem; }

  &.solid  { background: white; color: #1e3a5f; &:hover { transform: translateY(-2px); background: #f0f4ff; box-shadow: 0 6px 16px rgba(0,0,0,.15); } }
  &.glass  { background: rgba(255,255,255,.12); color: white; border: 1px solid rgba(255,255,255,.25); &:hover { background: rgba(255,255,255,.22); transform: translateY(-2px); } }
`;

/* ─────────────────────── section header ─────────────────────── */
const SectionHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: -.8rem;
`;
const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: .9rem;
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--color-grey-800);
  margin: 0;
  svg { width: 2rem; height: 2rem; color: var(--color-brand-600); }
`;
const SectionDivider = styled.div`
  height: 2px;
  background: linear-gradient(90deg, var(--color-brand-200), transparent);
  border-radius: 2px;
  margin-top: -.6rem;
`;

/* ─────────────────────── KPI gradient cards ─────────────────────── */
const KpiGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  animation: ${fadeUp} 0.5s ease both;

  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 500px) { grid-template-columns: 1fr; }
`;

const KpiCard = styled.div`
  background: ${({ $gradient }) => $gradient || "var(--color-grey-0)"};
  border-radius: 20px;
  padding: 2.4rem 2.6rem;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  position: relative;
  overflow: hidden;
  box-shadow: ${({ $shadow }) => $shadow || "var(--shadow-sm)"};
  transition: transform .2s, box-shadow .2s;
  &:hover { transform: translateY(-3px); box-shadow: ${({ $hoverShadow }) => $hoverShadow || "var(--shadow-md)"}; }

  &::after {
    content: "";
    position: absolute;
    width: 90px; height: 90px; border-radius: 50%;
    background: rgba(255,255,255,.09);
    bottom: -20px; left: -20px;
    pointer-events: none;
  }
`;
const KpiTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const KpiIcon = styled.div`
  width: 4.8rem; height: 4.8rem; border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  background: ${({ $bg }) => $bg || "rgba(255,255,255,.2)"};
  svg { width: 2.4rem; height: 2.4rem; color: ${({ $color }) => $color || "white"}; }
`;
const KpiChange = styled.div`
  display: inline-flex;
  align-items: center;
  gap: .3rem;
  font-size: 1.15rem;
  font-weight: 700;
  color: ${({ $up }) => $up ? "#4ade80" : "rgba(255,255,255,.6)"};
  svg { width: 1.3rem; height: 1.3rem; }
`;
const KpiNum = styled.div`
  font-size: 3.4rem;
  font-weight: 900;
  color: white;
  line-height: 1;
`;
const KpiLabel = styled.div`
  font-size: 1.3rem;
  color: rgba(255,255,255,.8);
  font-weight: 600;
`;

/* ─────────────────────── flat stat cards ─────────────────────── */
const FlatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  animation: ${fadeUp} 0.55s ease both;

  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 500px) { grid-template-columns: 1fr; }
`;
const FlatCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 18px;
  padding: 2.2rem 2.4rem;
  display: flex;
  align-items: center;
  gap: 1.6rem;
  box-shadow: var(--shadow-sm);
  transition: transform .2s, box-shadow .2s;
  &:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
`;
const FlatIcon = styled.div`
  width: 5rem; height: 5rem; border-radius: 14px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  background: ${({ $bg }) => $bg || "var(--color-brand-50)"};
  svg { width: 2.4rem; height: 2.4rem; color: ${({ $color }) => $color || "var(--color-brand-600)"}; }
`;
const FlatInfo = styled.div``;
const FlatNum = styled.div`
  font-size: 2.6rem; font-weight: 900; color: var(--color-grey-900); line-height: 1; margin-bottom: .3rem;
`;
const FlatLabel = styled.div`
  font-size: 1.25rem; color: var(--color-grey-500); font-weight: 500;
`;

/* ─────────────────────── charts ─────────────────────── */
const ChartsRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.4rem;
  animation: ${fadeUp} 0.6s ease both;

  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;
const ChartCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 20px;
  padding: 2.4rem 2.6rem;
  box-shadow: var(--shadow-sm);
`;
const ChartCardFull = styled(ChartCard)`
  animation: ${fadeUp} 0.65s ease both;
`;
const ChartTitle = styled.h3`
  font-size: 1.5rem; font-weight: 700; color: var(--color-grey-700);
  margin-bottom: 2rem;
  display: flex; align-items: center; gap: .8rem;
  svg { width: 1.8rem; height: 1.8rem; color: var(--color-brand-600); }
`;

/* ─────────────────────── table ─────────────────────── */
const TableWrap = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  animation: ${fadeUp} 0.7s ease both;
`;
const TableHead = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
  padding: 1.4rem 2.4rem;
  background: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  gap: 1rem;
`;
const TH = styled.div`
  font-size: 1.1rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .4px; color: var(--color-grey-400);
`;
const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
  padding: 1.4rem 2.4rem;
  border-bottom: 1px solid var(--color-grey-100);
  gap: 1rem;
  align-items: center;
  transition: background .15s;
  &:last-child { border-bottom: none; }
  &:hover { background: var(--color-grey-50); }
`;
const TD = styled.div`
  font-size: 1.4rem; color: var(--color-grey-700); font-weight: 500;
`;
const SpecBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  padding: .4rem 1.1rem;
  border-radius: 50px;
  font-size: 1.25rem;
  font-weight: 700;
  background: ${({ $bg }) => $bg + "22"};
  color: ${({ $bg }) => $bg};
`;
const RatingBar = styled.div`
  display: flex;
  align-items: center;
  gap: .7rem;
`;
const RatingTrack = styled.div`
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: var(--color-grey-100);
  overflow: hidden;
`;
const RatingFill = styled.div`
  height: 100%;
  border-radius: 3px;
  background: linear-gradient(90deg, #f59e0b, #fbbf24);
  width: ${({ $pct }) => $pct}%;
`;

/* ─────────────────────── quick links ─────────────────────── */
const QuickGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.6rem;
  animation: ${fadeUp} 0.75s ease both;

  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 500px) { grid-template-columns: 1fr; }
`;
const QuickCard = styled(Link)`
  background: var(--color-grey-0);
  border: 1.5px solid var(--color-grey-150, #ebebeb);
  border-radius: 18px;
  padding: 2.2rem 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  text-decoration: none;
  transition: all .2s;
  group: true;

  &:hover {
    border-color: var(--color-brand-400);
    box-shadow: 0 8px 24px rgba(99,102,241,.12);
    transform: translateY(-3px);
  }
`;
const QuickIcon = styled.div`
  width: 4.4rem; height: 4.4rem; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  background: ${({ $bg }) => $bg || "var(--color-brand-50)"};
  transition: transform .2s;
  ${QuickCard}:hover & { transform: scale(1.1); }
  svg { width: 2.2rem; height: 2.2rem; color: ${({ $color }) => $color || "var(--color-brand-600)"}; }
`;
const QuickLabel = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-grey-800);
  transition: color .2s;
  ${QuickCard}:hover & { color: var(--color-brand-700); }
`;
const QuickSub = styled.div`
  font-size: 1.2rem; color: var(--color-grey-400); font-weight: 500;
`;
const QuickArrow = styled.div`
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: .4rem;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-brand-500);
  opacity: 0;
  transition: opacity .2s, transform .2s;
  svg { width: 1.4rem; height: 1.4rem; }
  ${QuickCard}:hover & { opacity: 1; transform: translateX(-4px); }
`;

/* ─────────────────────── constants ─────────────────────── */
const SPEC_COLORS = [
  "#6366f1","#0ea5e9","#10b981","#f59e0b","#ef4444",
  "#8b5cf6","#ec4899","#14b8a6","#f97316","#84cc16",
  "#06b6d4","#a855f7","#d97706","#dc2626","#16a34a",
];

const SPEC_MAP = {
  Cardiology:"أمراض القلب", Pediatrics:"طب الأطفال", Ophthalmology:"الرمد",
  Orthopedics:"العظام", Dermatology:"الجلدية", Neurology:"الأعصاب",
  Gynecology:"النساء والتوليد", GeneralSurgery:"الجراحة العامة",
  InternalMedicine:"الباطنة", ENT:"أنف وأذن وحنجرة", Dentistry:"طب الأسنان",
  Psychiatry:"الطب النفسي", Urology:"المسالك البولية",
  Gastroenterology:"الجهاز الهضمي", Endocrinology:"الغدد الصماء",
  Oncology:"الأورام", Rheumatology:"الروماتيزم", Nephrology:"الكلى",
  PlasticSurgery:"التجميل", Radiology:"الأشعة",
  PhysicalTherapy:"العلاج الطبيعي", Nutrition:"التغذية",
};

/* ════════════════════════════════════════════
   COMPONENT
════════════════════════════════════════════ */
function AdminDashboard() {
  const { user } = useUser();
  const { t } = useTranslation();
  const [sortCol, setSortCol] = useState("clinics");

  /* ── Queries ── */
  const { data: usersData,   isLoading: loadingUsers   } = useQuery({ queryKey: ["admin-stat-users"],    queryFn: () => getUsers() });
  const { data: doctorsData, isLoading: loadingDoctors } = useQuery({ queryKey: ["admin-stat-doctors"],  queryFn: () => getUsers("doctor") });
  const { data: clinicsData, isLoading: loadingClinics } = useQuery({ queryKey: ["admin-stat-clinics"],  queryFn: () => getClinics({ pagination: { page: 1, limit: 1 } }) });
  const { data: overall,     isLoading: loadingOverall } = useQuery({ queryKey: ["admin-clinic-overall-stats"], queryFn: getClinicOverallStats });
  const { data: specs = [],  isLoading: loadingSpec    } = useQuery({ queryKey: ["admin-clinic-spec-stats"],    queryFn: getClinicSpecializationStats });

  const isLoading = loadingUsers || loadingDoctors || loadingClinics || loadingOverall;
  if (isLoading) return <Spinner />;

  /* ── Derived ── */
  const totalUsers   = usersData?.total   ?? 0;
  const totalDoctors = doctorsData?.total ?? 0;
  const totalClinics = clinicsData?.total ?? 0;
  const totalPatients = totalUsers - totalDoctors;

  const specChartData = specs.map((s, i) => ({
    name:      SPEC_MAP[s._id] || s._id || "—",
    rawName:   s._id,
    clinics:   s.numClinics,
    avgFee:    Math.round(s.avgFee ?? 0),
    minFee:    s.minFee ?? 0,
    maxFee:    s.maxFee ?? 0,
    avgRating: +(s.avgRating ?? 0).toFixed(1),
    color:     SPEC_COLORS[i % SPEC_COLORS.length],
  }));

  const sortedSpecs = [...specChartData].sort((a, b) =>
    sortCol === "name" ? a.name.localeCompare(b.name, "ar")
    : (b[sortCol] ?? 0) - (a[sortCol] ?? 0)
  );

  const radarData = specChartData.slice(0, 8).map(s => ({
    subject:   s.name,
    clinics:   s.clinics,
    avgRating: s.avgRating,
  }));

  const todayAr = new Date().toLocaleDateString("ar-EG", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <Page>

      {/* ═══ Hero ═══ */}
      <Hero>
        <HeroLeft>
          <HeroBadge>
            <HiOutlineShieldCheck />
            لوحة تحكم المشرف
          </HeroBadge>
          <HeroTitle>
            مرحباً، {user?.name?.split(" ")[0] || "مشرف"} 👋
          </HeroTitle>
          <HeroSub>إليك نظرة شاملة على منصة كلينيك إيز اليوم</HeroSub>
        </HeroLeft>
        <HeroRight>
          <HeroDate>📅 {todayAr}</HeroDate>
          <HeroActions>
            <HeroBtn to="/dashboard/clinic-bookings" className="solid">
              <HiOutlineCalendarDays />
              الحجوزات
            </HeroBtn>
            <HeroBtn to="/dashboard/clinics" className="glass">
              <HiOutlineHomeModern />
              العيادات
            </HeroBtn>
            <HeroBtn to="/dashboard/users" className="glass">
              <HiOutlineUsers />
              المستخدمون
            </HeroBtn>
          </HeroActions>
        </HeroRight>
      </Hero>

      {/* ═══ KPI cards ═══ */}
      <KpiGrid>
        <KpiCard
          $gradient="linear-gradient(135deg,#6366f1 0%,#4f46e5 100%)"
          $shadow="0 8px 24px rgba(99,102,241,.35)"
          $hoverShadow="0 14px 32px rgba(99,102,241,.45)"
        >
          <KpiTop>
            <KpiIcon><HiOutlineUserGroup /></KpiIcon>
            <KpiChange $up>
              <HiOutlineArrowTrendingUp />
              مستخدم
            </KpiChange>
          </KpiTop>
          <KpiNum>{totalUsers}</KpiNum>
          <KpiLabel>إجمالي المستخدمين</KpiLabel>
        </KpiCard>

        <KpiCard
          $gradient="linear-gradient(135deg,#0ea5e9 0%,#0284c7 100%)"
          $shadow="0 8px 24px rgba(14,165,233,.35)"
          $hoverShadow="0 14px 32px rgba(14,165,233,.45)"
        >
          <KpiTop>
            <KpiIcon><HiOutlineAcademicCap /></KpiIcon>
            <KpiChange $up>
              <HiOutlineArrowTrendingUp />
              طبيب
            </KpiChange>
          </KpiTop>
          <KpiNum>{totalDoctors}</KpiNum>
          <KpiLabel>إجمالي الأطباء</KpiLabel>
        </KpiCard>

        <KpiCard
          $gradient="linear-gradient(135deg,#10b981 0%,#059669 100%)"
          $shadow="0 8px 24px rgba(16,185,129,.35)"
          $hoverShadow="0 14px 32px rgba(16,185,129,.45)"
        >
          <KpiTop>
            <KpiIcon><HiOutlineHomeModern /></KpiIcon>
            <KpiChange $up>
              <HiOutlineArrowTrendingUp />
              عيادة
            </KpiChange>
          </KpiTop>
          <KpiNum>{totalClinics}</KpiNum>
          <KpiLabel>إجمالي العيادات</KpiLabel>
        </KpiCard>

        <KpiCard
          $gradient="linear-gradient(135deg,#f59e0b 0%,#d97706 100%)"
          $shadow="0 8px 24px rgba(245,158,11,.35)"
          $hoverShadow="0 14px 32px rgba(245,158,11,.45)"
        >
          <KpiTop>
            <KpiIcon><HiOutlineStar /></KpiIcon>
          </KpiTop>
          <KpiNum>{overall?.avgRating?.toFixed(1) ?? "—"}</KpiNum>
          <KpiLabel>متوسط تقييم العيادات / 5</KpiLabel>
        </KpiCard>
      </KpiGrid>

      {/* ═══ Fee stats ═══ */}
      {overall && (
        <>
          <SectionHead>
            <SectionTitle>
              <HiOutlineBanknotes />
              إحصائيات رسوم الكشف
            </SectionTitle>
          </SectionHead>
          <SectionDivider />

          <FlatGrid>
            <FlatCard>
              <FlatIcon $bg="#ede9fe" $color="#7c3aed">
                <HiOutlineBanknotes />
              </FlatIcon>
              <FlatInfo>
                <FlatNum>{Math.round(overall.avgFee ?? 0)} ج.م</FlatNum>
                <FlatLabel>متوسط رسوم الكشف</FlatLabel>
              </FlatInfo>
            </FlatCard>

            <FlatCard>
              <FlatIcon $bg="#dcfce7" $color="#16a34a">
                <HiOutlineArrowTrendingDown />
              </FlatIcon>
              <FlatInfo>
                <FlatNum>{overall.minFee ?? 0} ج.م</FlatNum>
                <FlatLabel>أدنى رسوم كشف</FlatLabel>
              </FlatInfo>
            </FlatCard>

            <FlatCard>
              <FlatIcon $bg="#fee2e2" $color="#dc2626">
                <HiOutlineArrowTrendingUp />
              </FlatIcon>
              <FlatInfo>
                <FlatNum>{overall.maxFee ?? 0} ج.م</FlatNum>
                <FlatLabel>أعلى رسوم كشف</FlatLabel>
              </FlatInfo>
            </FlatCard>

            <FlatCard>
              <FlatIcon $bg="#fef3c7" $color="#d97706">
                <HiOutlineClipboardDocumentList />
              </FlatIcon>
              <FlatInfo>
                <FlatNum>{overall.totalRatings ?? 0}</FlatNum>
                <FlatLabel>إجمالي التقييمات</FlatLabel>
              </FlatInfo>
            </FlatCard>
          </FlatGrid>
        </>
      )}

      {/* ═══ Charts row ═══ */}
      {!loadingSpec && specChartData.length > 0 && (
        <>
          <SectionHead>
            <SectionTitle>
              <HiOutlineChartBar />
              تحليل التخصصات
            </SectionTitle>
          </SectionHead>
          <SectionDivider />

          <ChartsRow>
            {/* Clinics per spec */}
            <ChartCard>
              <ChartTitle>
                <HiOutlineHomeModern />
                عدد العيادات لكل تخصص
              </ChartTitle>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={specChartData} barSize={28} margin={{ bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-grey-100)" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: "var(--color-grey-500)" }}
                    angle={-38} textAnchor="end" interval={0} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "var(--color-grey-500)" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: "10px", fontSize: "1.3rem", border: "1px solid var(--color-grey-200)", background: "var(--color-grey-0)" }}
                    formatter={(v) => [v, "عيادة"]}
                  />
                  <Bar dataKey="clinics" radius={[6, 6, 0, 0]}>
                    {specChartData.map((s, i) => <Cell key={i} fill={s.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Avg fee per spec */}
            <ChartCard>
              <ChartTitle>
                <HiOutlineBanknotes />
                متوسط رسوم الكشف لكل تخصص
              </ChartTitle>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={specChartData} barSize={28} margin={{ bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-grey-100)" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: "var(--color-grey-500)" }}
                    angle={-38} textAnchor="end" interval={0} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--color-grey-500)" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: "10px", fontSize: "1.3rem", border: "1px solid var(--color-grey-200)", background: "var(--color-grey-0)" }}
                    formatter={(v) => [`${v} ج.م`, "متوسط الرسوم"]}
                  />
                  <Bar dataKey="avgFee" radius={[6, 6, 0, 0]} fill="#0ea5e9" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </ChartsRow>

          {/* Radar chart */}
          {radarData.length >= 3 && (
            <ChartCardFull>
              <ChartTitle>
                <HiOutlineChartPie />
                متوسط التقييم لكل تخصص
              </ChartTitle>
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--color-grey-100)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "var(--color-grey-500)" }} />
                  <PolarRadiusAxis angle={30} domain={[0, 5]} tick={{ fontSize: 10, fill: "var(--color-grey-400)" }} />
                  <Radar name="متوسط التقييم" dataKey="avgRating" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
                  <Tooltip
                    contentStyle={{ borderRadius: "10px", fontSize: "1.3rem", border: "1px solid var(--color-grey-200)", background: "var(--color-grey-0)" }}
                    formatter={(v) => [v, "التقييم"]}
                  />
                  <Legend formatter={(v) => <span style={{ fontSize: "1.25rem", color: "var(--color-grey-700)" }}>{v}</span>} />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCardFull>
          )}

          {/* Breakdown table */}
          <>
            <SectionHead>
              <SectionTitle>
                <HiOutlineClipboardDocumentList />
                جدول تفصيلي للتخصصات
              </SectionTitle>
            </SectionHead>
            <SectionDivider />

            <TableWrap>
              <TableHead>
                <TH style={{ cursor: "pointer" }} onClick={() => setSortCol("name")}>
                  التخصص {sortCol === "name" ? "↑" : ""}
                </TH>
                <TH style={{ cursor: "pointer" }} onClick={() => setSortCol("clinics")}>
                  العيادات {sortCol === "clinics" ? "↓" : ""}
                </TH>
                <TH style={{ cursor: "pointer" }} onClick={() => setSortCol("avgFee")}>
                  متوسط الرسوم {sortCol === "avgFee" ? "↓" : ""}
                </TH>
                <TH>أدنى رسوم</TH>
                <TH>أعلى رسوم</TH>
                <TH style={{ cursor: "pointer" }} onClick={() => setSortCol("avgRating")}>
                  التقييم {sortCol === "avgRating" ? "↓" : ""}
                </TH>
              </TableHead>

              {sortedSpecs.map((s, i) => (
                <TableRow key={s.rawName || i}>
                  <TD>
                    <SpecBadge $bg={s.color}>
                      {s.name}
                    </SpecBadge>
                  </TD>
                  <TD style={{ fontWeight: 700, color: "var(--color-grey-900)" }}>
                    {s.clinics}
                  </TD>
                  <TD>{s.avgFee} ج.م</TD>
                  <TD>{s.minFee} ج.م</TD>
                  <TD>{s.maxFee} ج.م</TD>
                  <TD>
                    <RatingBar>
                      <span style={{ fontSize: "1.3rem", fontWeight: 700, color: "#d97706" }}>
                        ⭐ {s.avgRating}
                      </span>
                      <RatingTrack>
                        <RatingFill $pct={(s.avgRating / 5) * 100} />
                      </RatingTrack>
                    </RatingBar>
                  </TD>
                </TableRow>
              ))}
            </TableWrap>
          </>
        </>
      )}

      {/* ═══ Quick links ═══ */}
      <SectionHead>
        <SectionTitle>
          <HiOutlineArrowUpRight />
          روابط سريعة
        </SectionTitle>
      </SectionHead>
      <SectionDivider />

      <QuickGrid>
        <QuickCard to="/dashboard/clinic-bookings">
          <QuickIcon $bg="#ede9fe" $color="#7c3aed"><HiOutlineCalendarDays /></QuickIcon>
          <QuickLabel>الحجوزات</QuickLabel>
          <QuickSub>إدارة حجوزات العيادات</QuickSub>
          <QuickArrow><HiOutlineArrowUpRight />عرض</QuickArrow>
        </QuickCard>

        <QuickCard to="/dashboard/clinics">
          <QuickIcon $bg="#dcfce7" $color="#16a34a"><HiOutlineHomeModern /></QuickIcon>
          <QuickLabel>العيادات</QuickLabel>
          <QuickSub>إدارة العيادات والأطباء</QuickSub>
          <QuickArrow><HiOutlineArrowUpRight />عرض</QuickArrow>
        </QuickCard>

        <QuickCard to="/dashboard/users">
          <QuickIcon $bg="#dbeafe" $color="#2563eb"><HiOutlineUsers /></QuickIcon>
          <QuickLabel>المستخدمون</QuickLabel>
          <QuickSub>إدارة حسابات المستخدمين</QuickSub>
          <QuickArrow><HiOutlineArrowUpRight />عرض</QuickArrow>
        </QuickCard>

        <QuickCard to="/dashboard/reviews">
          <QuickIcon $bg="#fef3c7" $color="#d97706"><HiOutlineStar /></QuickIcon>
          <QuickLabel>التقييمات</QuickLabel>
          <QuickSub>مراجعة وإدارة التقييمات</QuickSub>
          <QuickArrow><HiOutlineArrowUpRight />عرض</QuickArrow>
        </QuickCard>

        <QuickCard to="/dashboard/chat">
          <QuickIcon $bg="#fce7f3" $color="#be185d"><HiOutlineChatBubbleLeftRight /></QuickIcon>
          <QuickLabel>المحادثات</QuickLabel>
          <QuickSub>تصفح محادثات المنصة</QuickSub>
          <QuickArrow><HiOutlineArrowUpRight />عرض</QuickArrow>
        </QuickCard>

        <QuickCard to="/dashboard/settings">
          <QuickIcon $bg="#f1f5f9" $color="#64748b"><HiOutlineCog6Tooth /></QuickIcon>
          <QuickLabel>الإعدادات</QuickLabel>
          <QuickSub>إعدادات المنصة والحساب</QuickSub>
          <QuickArrow><HiOutlineArrowUpRight />عرض</QuickArrow>
        </QuickCard>
      </QuickGrid>

    </Page>
  );
}

export default AdminDashboard;
