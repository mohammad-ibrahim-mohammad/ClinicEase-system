import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { formatInTimeZone } from "date-fns-tz";
import {
  HiOutlineCalendarDays,
  HiOutlineBuildingOffice2,
  HiOutlineMagnifyingGlass,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineEye,
  HiOutlineTrash,
  HiOutlineArrowUpOnSquare,
  HiOutlineClock,
  HiOutlineClipboardDocumentList,
  HiOutlineFunnel,
  HiChevronLeft,
  HiChevronRight,
  HiOutlineTag,
  HiOutlineUsers,
} from "react-icons/hi2";
import { getClinics } from "../../services/apiClinics";
import {
  approveBooking,
  rejectBooking,
  deleteBooking,
} from "../../services/apiBookings";
import { formatCurrency } from "../../utils/helpers";
import Spinner from "../../ui/Spinner";
import useClinicBookings from "../../features/bookings/useClinicBookings";
import useCheckout from "../../features/check-in-out/useCheckout";
import { PAGE_SIZE } from "../../utils/constants";

/* ─────────────────────── animations ─────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

/* ─────────────────────── shared layout ─────────────────────── */
const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
  animation: ${fadeUp} 0.4s ease both;
`;

/* ─────────────────────── header banner ─────────────────────── */
const Banner = styled.div`
  background: ${({ $gradient }) =>
    $gradient || "linear-gradient(135deg, var(--color-brand-600) 0%, var(--color-brand-800) 100%)"};
  border-radius: 20px;
  padding: 2.8rem 3.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    width: 240px; height: 240px; border-radius: 50%;
    background: rgba(255,255,255,.05);
    top: -60px; left: -60px;
    pointer-events: none;
  }
`;
const BannerLeft = styled.div``;
const BannerTitle = styled.h1`
  color: white;
  font-size: 2.2rem;
  font-weight: 900;
  margin: 0 0 .5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  svg { width: 2.4rem; height: 2.4rem; }
`;
const BannerSub = styled.p`
  color: rgba(255,255,255,.75);
  font-size: 1.4rem;
  margin: 0;
`;
const BannerStats = styled.div`
  display: flex;
  gap: 1.6rem;
  flex-wrap: wrap;
`;
const BannerStat = styled.div`
  background: rgba(255,255,255,.15);
  border-radius: 14px;
  padding: .9rem 1.6rem;
  text-align: center;
  backdrop-filter: blur(4px);
  min-width: 7rem;
`;
const BannerStatNum = styled.div`
  font-size: 2rem;
  font-weight: 900;
  color: white;
  line-height: 1;
`;
const BannerStatLabel = styled.div`
  font-size: 1.1rem;
  color: rgba(255,255,255,.75);
  margin-top: .3rem;
  font-weight: 500;
`;

/* ─────────────────────── search bar ─────────────────────── */
const SearchRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  flex-wrap: wrap;
`;
const SearchWrap = styled.div`
  position: relative;
  flex: 1;
  min-width: 22rem;
  svg {
    position: absolute;
    top: 50%; right: 1.4rem;
    transform: translateY(-50%);
    width: 1.8rem; height: 1.8rem;
    color: var(--color-grey-400);
    pointer-events: none;
  }
`;
const SearchInput = styled.input`
  width: 100%;
  padding: 1.1rem 4.4rem 1.1rem 1.6rem;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 14px;
  font-size: 1.4rem;
  font-family: inherit;
  color: var(--color-grey-800);
  background: var(--color-grey-0);
  outline: none;
  transition: border-color .2s;
  &:focus { border-color: var(--color-brand-400); }
  &::placeholder { color: var(--color-grey-400); }
`;
const FilterChips = styled.div`
  display: flex;
  gap: .6rem;
  flex-wrap: wrap;
`;
const Chip = styled.button`
  padding: .6rem 1.3rem;
  border-radius: 50px;
  font-size: 1.25rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  border: 1.5px solid;
  transition: all .15s;
  white-space: nowrap;
  border-color: ${({ $active }) => $active ? "var(--color-brand-500)" : "var(--color-grey-200)"};
  background:   ${({ $active }) => $active ? "var(--color-brand-50)" : "var(--color-grey-0)"};
  color:        ${({ $active }) => $active ? "var(--color-brand-700)" : "var(--color-grey-500)"};
  &:hover { border-color: var(--color-brand-400); color: var(--color-brand-600); background: var(--color-brand-50); }
`;

/* ─────────────────────── clinic cards grid ─────────────────────── */
const ClinicsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(28rem, 1fr));
  gap: 2rem;
`;

const CLINIC_PALETTES = [
  { bg: "#ede9fe", color: "#7c3aed", light: "#f5f3ff" },
  { bg: "#dbeafe", color: "#1d4ed8", light: "#eff6ff" },
  { bg: "#dcfce7", color: "#15803d", light: "#f0fdf4" },
  { bg: "#fef3c7", color: "#92400e", light: "#fffbeb" },
  { bg: "#fce7f3", color: "#be185d", light: "#fdf2f8" },
  { bg: "#ffedd5", color: "#9a3412", light: "#fff7ed" },
  { bg: "#dbeafe", color: "#1e40af", light: "#eff6ff" },
  { bg: "#dcfce7", color: "#166534", light: "#f0fdf4" },
];
function clinicPalette(name = "") {
  return CLINIC_PALETTES[(name.charCodeAt(0) || 0) % CLINIC_PALETTES.length];
}
function clinicInitials(name = "") {
  return name.split(" ").slice(0,2).map(w => w[0] || "").join("").toUpperCase() || "؟";
}

const ClinicCard = styled.div`
  background: var(--color-grey-0);
  border: 1.5px solid var(--color-grey-100);
  border-radius: 20px;
  padding: 0;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: all .2s;
  display: flex;
  flex-direction: column;
  animation: ${fadeIn} .3s ease both;

  &:hover {
    border-color: var(--color-brand-400);
    box-shadow: 0 8px 24px rgba(99,102,241,.14);
    transform: translateY(-3px);
  }
`;
const ClinicCardTop = styled.div`
  background: ${({ $light }) => $light};
  padding: 2rem 2.2rem 1.6rem;
  display: flex;
  align-items: center;
  gap: 1.4rem;
  border-bottom: 1px solid rgba(0,0,0,.05);
`;
const ClinicAvatar = styled.div`
  width: 5rem; height: 5rem; border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.8rem; font-weight: 900;
  flex-shrink: 0;
  background: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color};
`;
const ClinicInfo = styled.div``;
const ClinicName = styled.div`
  font-size: 1.6rem; font-weight: 800; color: var(--color-grey-900);
  margin-bottom: .3rem;
`;
const ClinicSpec = styled.div`
  display: inline-flex;
  align-items: center;
  padding: .3rem .9rem;
  border-radius: 6px;
  font-size: 1.2rem;
  font-weight: 700;
  background: ${({ $bg }) => $bg + "44"};
  color: ${({ $color }) => $color};
`;
const ClinicCardBody = styled.div`
  padding: 1.6rem 2.2rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;
const ClinicMetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: .8rem;
  font-size: 1.3rem;
  color: var(--color-grey-500);
  font-weight: 500;
  svg { width: 1.5rem; height: 1.5rem; flex-shrink: 0; }
`;
const ViewBtn = styled.div`
  margin-top: .6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .9rem 1.4rem;
  border-radius: 12px;
  background: var(--color-brand-50);
  color: var(--color-brand-700);
  font-size: 1.35rem;
  font-weight: 700;
  transition: background .15s;
  svg { width: 1.6rem; height: 1.6rem; }
  ${ClinicCard}:hover & { background: var(--color-brand-100); }
`;

/* ─────────────────────── empty state ─────────────────────── */
const EmptyWrap = styled.div`
  padding: 6rem 2rem;
  display: flex; flex-direction: column; align-items: center; gap: 1.4rem;
  color: var(--color-grey-400); text-align: center;
`;
const EmptyIcon = styled.div`
  width: 7rem; height: 7rem; border-radius: 50%;
  background: var(--color-grey-100);
  display: flex; align-items: center; justify-content: center;
  svg { width: 3.4rem; height: 3.4rem; color: var(--color-grey-300); }
`;

/* ─────────────────────── bookings view top bar ─────────────────────── */
const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.2rem;
`;
const BackBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: .7rem;
  padding: .9rem 1.8rem;
  border-radius: 12px;
  border: 1.5px solid var(--color-grey-200);
  background: var(--color-grey-0);
  color: var(--color-grey-600);
  font-size: 1.4rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all .18s;
  svg { width: 1.8rem; height: 1.8rem; }
  &:hover { background: var(--color-grey-100); color: var(--color-grey-800); border-color: var(--color-grey-300); }
`;

/* ─────────────────────── toolbar ─────────────────────── */
const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.4rem;
`;
const FilterTabs = styled.div`
  display: flex; gap: .6rem; flex-wrap: wrap;
`;
const FilterTab = styled.button`
  display: inline-flex; align-items: center; gap: .5rem;
  padding: .7rem 1.6rem; border-radius: 50px;
  font-size: 1.3rem; font-weight: 600; font-family: inherit;
  cursor: pointer; border: 1.5px solid; transition: all .18s; white-space: nowrap;
  border-color: ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  background:   ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-0)"};
  color:        ${({ $active }) => $active ? "#fff" : "var(--color-grey-600)"};
  box-shadow:   ${({ $active }) => $active ? "0 2px 8px rgba(99,102,241,.3)" : "none"};
  &:hover { border-color: var(--color-brand-400); color: ${({ $active }) => $active ? "#fff" : "var(--color-brand-600)"}; background: ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-brand-50)"}; }
`;
const TabCount = styled.span`
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 1.9rem; height: 1.9rem; border-radius: 50%;
  font-size: 1.1rem; font-weight: 700;
  background: ${({ $active }) => $active ? "rgba(255,255,255,.25)" : "var(--color-grey-100)"};
  color: ${({ $active }) => $active ? "#fff" : "var(--color-grey-600)"};
`;
const SortSelect = styled.select`
  padding: .75rem 1.4rem;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  background: var(--color-grey-0);
  color: var(--color-grey-700);
  font-size: 1.35rem; font-family: inherit; font-weight: 500;
  cursor: pointer; outline: none; transition: border-color .2s;
  &:focus { border-color: var(--color-brand-400); }
`;

/* ─────────────────────── bookings table ─────────────────────── */
const TableCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
`;
const ColGrid = `grid-template-columns: 2.2fr 2fr 1.4fr 1.1fr auto;`;
const THead = styled.div`
  display: grid; ${ColGrid}
  padding: 1.4rem 2.4rem;
  background: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  gap: 1.2rem; align-items: center;
`;
const TH = styled.div`
  font-size: 1.2rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .4px; color: var(--color-grey-400);
`;
const TRow = styled.div`
  display: grid; ${ColGrid}
  padding: 1.6rem 2.4rem;
  border-bottom: 1px solid var(--color-grey-100);
  gap: 1.2rem; align-items: center;
  transition: background .15s;
  animation: ${fadeIn} .25s ease both;
  &:last-child { border-bottom: none; }
  &:hover { background: var(--color-grey-50); }
`;
const PatientCell = styled.div`
  display: flex; align-items: center; gap: 1.2rem; min-width: 0;
`;
const Avatar = styled.div`
  width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.4rem; font-weight: 800; letter-spacing: -.5px;
  background: ${({ $bg }) => $bg}; color: ${({ $color }) => $color};
`;
const PatientInfo = styled.div`
  min-width: 0;
  div:first-child { font-size: 1.45rem; font-weight: 700; color: var(--color-grey-800); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  div:last-child  { font-size: 1.2rem; color: var(--color-grey-400); margin-top: .15rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
`;
const TimeCell = styled.div`
  div:first-child { font-size: 1.4rem; font-weight: 700; color: var(--color-grey-800); display: flex; align-items: center; gap: .5rem; svg { width: 1.4rem; height: 1.4rem; color: var(--color-grey-400); } }
  div:last-child  { font-size: 1.2rem; color: var(--color-grey-400); margin-top: .25rem; }
`;

const STATUS_CONFIG = {
  unconfirmed:   { label: "قيد الانتظار", bg: "#fef3c7", color: "#92400e", dot: "#f59e0b" },
  "checked-in":  { label: "مؤكد",          bg: "#dcfce7", color: "#14532d", dot: "#22c55e" },
  "checked-out": { label: "مكتمل",          bg: "#dbeafe", color: "#1e3a8a", dot: "#3b82f6" },
  cancelled:     { label: "ملغي",            bg: "#fee2e2", color: "#7f1d1d", dot: "#ef4444" },
};
const StatusBadge = styled.div`
  display: inline-flex; align-items: center; gap: .5rem;
  padding: .5rem 1.1rem; border-radius: 50px;
  font-size: 1.25rem; font-weight: 700; white-space: nowrap;
  background: ${({ $cfg }) => $cfg?.bg || "#f1f5f9"};
  color:      ${({ $cfg }) => $cfg?.color || "#475569"};
`;
const StatusDot = styled.span`
  width: 7px; height: 7px; border-radius: 50%;
  background: ${({ $cfg }) => $cfg?.dot || "#94a3b8"};
`;
const PriceCell = styled.div`
  font-size: 1.45rem; font-weight: 800; color: var(--color-brand-600);
`;
const Actions = styled.div`
  display: flex; align-items: center; gap: .5rem;
`;
const IconBtn = styled.button`
  width: 3.2rem; height: 3.2rem; border-radius: 9px; border: 1.5px solid;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; font-family: inherit; transition: all .15s; flex-shrink: 0;
  svg { width: 1.6rem; height: 1.6rem; }
  &:disabled { opacity: .45; cursor: not-allowed; }
  &.view    { border-color: var(--color-grey-200); background: var(--color-grey-50);  color: var(--color-grey-500); &:hover:not(:disabled) { background: var(--color-grey-100); color: var(--color-grey-700); } }
  &.approve { border-color: #bbf7d0; background: #f0fdf4; color: #16a34a;  &:hover:not(:disabled) { background: #16a34a; color: white; border-color: #16a34a; box-shadow: 0 2px 8px rgba(22,163,74,.3); } }
  &.reject  { border-color: #fecaca; background: #fff1f2; color: #dc2626;  &:hover:not(:disabled) { background: #dc2626; color: white; border-color: #dc2626; box-shadow: 0 2px 8px rgba(220,38,38,.3); } }
  &.complete{ border-color: #bfdbfe; background: #eff6ff; color: #2563eb;  &:hover:not(:disabled) { background: #2563eb; color: white; border-color: #2563eb; } }
  &.delete  { border-color: #fecaca; background: #fff1f2; color: #dc2626;  &:hover:not(:disabled) { background: #dc2626; color: white; border-color: #dc2626; } }
`;

/* ─────────────────────── pagination ─────────────────────── */
const Footer = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.6rem 2.4rem; border-top: 1px solid var(--color-grey-100);
  background: var(--color-grey-50); gap: 1.2rem; flex-wrap: wrap;
`;
const FooterInfo = styled.div`
  font-size: 1.3rem; color: var(--color-grey-500); font-weight: 500;
`;
const PaginationBtns = styled.div`
  display: flex; align-items: center; gap: .6rem;
`;
const PageBtn = styled.button`
  display: inline-flex; align-items: center; gap: .4rem;
  padding: .65rem 1.4rem; border-radius: 10px;
  border: 1.5px solid var(--color-grey-200); background: var(--color-grey-0);
  color: var(--color-grey-600); font-size: 1.3rem; font-weight: 600;
  font-family: inherit; cursor: pointer; transition: all .15s;
  svg { width: 1.6rem; height: 1.6rem; }
  &:hover:not(:disabled) { background: var(--color-brand-50); border-color: var(--color-brand-300); color: var(--color-brand-700); }
  &:disabled { opacity: .4; cursor: not-allowed; }
`;
const PageNumWrap = styled.div`display: flex; gap: .4rem;`;
const PageNum = styled.button`
  width: 3.4rem; height: 3.4rem; border-radius: 9px; border: 1.5px solid;
  font-size: 1.3rem; font-weight: 700; font-family: inherit;
  cursor: pointer; transition: all .15s;
  display: flex; align-items: center; justify-content: center;
  border-color: ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  background:   ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-0)"};
  color:        ${({ $active }) => $active ? "#fff" : "var(--color-grey-600)"};
  &:hover { border-color: var(--color-brand-400); color: ${({ $active }) => $active ? "#fff" : "var(--color-brand-700)"}; background: ${({ $active }) => $active ? "var(--color-brand-700)" : "var(--color-brand-50)"}; }
`;

/* ─────────────────────── helpers ─────────────────────── */
const AVATAR_PALETTES = [
  ["#ede9fe","#7c3aed"],["#dcfce7","#15803d"],["#dbeafe","#1d4ed8"],
  ["#fef3c7","#92400e"],["#fce7f3","#be185d"],["#ffedd5","#9a3412"],
];
function avatarColors(name = "") {
  return AVATAR_PALETTES[(name.charCodeAt(0) || 0) % AVATAR_PALETTES.length];
}
function initials(name = "") {
  return name.split(" ").slice(0,2).map(w => w[0] || "").join("").toUpperCase() || "؟";
}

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

const FILTER_TABS = [
  { value: "all", label: "الكل" },
  { value: "unconfirmed",  label: "قيد الانتظار" },
  { value: "checked-in",  label: "مؤكد" },
  { value: "checked-out", label: "مكتمل" },
  { value: "cancelled",   label: "ملغي" },
];
const SORT_OPTIONS = [
  { value: "createdAt-desc", label: "الأحدث أولاً" },
  { value: "startTime-desc", label: "الموعد: الأقرب أولاً" },
  { value: "startTime-asc",  label: "الموعد: الأبعد أولاً" },
  { value: "price-desc",     label: "السعر: الأعلى أولاً" },
  { value: "price-asc",      label: "السعر: الأقل أولاً" },
];

/* ════════════════════════════════════════════
   SUB-COMPONENT: Clinic Bookings Table
════════════════════════════════════════════ */
function ClinicBookingsView({ clinic, onBack }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const [deletingId, setDeletingId] = useState(null);
  const [patientSearch, setPatientSearch] = useState("");

  const { checkout, isCheckingout } = useCheckout();
  const { bookings, isLoading, total } = useClinicBookings(clinic._id);

  const currentFilter = searchParams.get("status") || "all";
  const currentSort   = searchParams.get("sortBy") || "createdAt-desc";
  const currentPage   = Number(searchParams.get("page") || 1);
  const pageCount     = Math.ceil(total / PAGE_SIZE) || 1;

  function setParam(key, value) {
    const next = new URLSearchParams(searchParams);
    next.set(key, value);
    if (key !== "page") next.set("page", "1");
    setSearchParams(next);
  }

  const { mutate: doApprove, isPending: isApproving } = useMutation({
    mutationFn: approveBooking,
    onSuccess: () => {
      toast.success("✅ تم قبول الحجز وإشعار المريض");
      queryClient.invalidateQueries({ queryKey: ["clinic-bookings"] });
    },
    onError: (err) => toast.error(err.message || "تعذّر قبول الحجز"),
  });
  const { mutate: doReject, isPending: isRejecting } = useMutation({
    mutationFn: rejectBooking,
    onSuccess: () => {
      toast.success("🚫 تم رفض الحجز وإشعار المريض");
      queryClient.invalidateQueries({ queryKey: ["clinic-bookings"] });
    },
    onError: (err) => toast.error(err.message || "تعذّر رفض الحجز"),
  });
  const { mutate: doDelete, isPending: isDeleting } = useMutation({
    mutationFn: deleteBooking,
    onSuccess: () => {
      toast.success("🗑 تم حذف الحجز");
      setDeletingId(null);
      queryClient.invalidateQueries({ queryKey: ["clinic-bookings"] });
    },
    onError: (err) => { toast.error(err.message || "تعذّر الحذف"); setDeletingId(null); },
  });

  const isMutating = isApproving || isRejecting || isCheckingout || isDeleting;

  const displayedBookings = patientSearch.trim()
    ? bookings.filter(b => {
        const q = patientSearch.toLowerCase();
        return (
          b.user?.name?.toLowerCase().includes(q) ||
          b.user?.email?.toLowerCase().includes(q)
        );
      })
    : bookings;

  const pendingCount   = bookings.filter(b => b.status === "unconfirmed").length;
  const confirmedCount = bookings.filter(b => b.status === "checked-in").length;
  const pal = clinicPalette(clinic.name);

  return (
    <Page>
      {/* Top bar */}
      <TopBar>
        <BackBtn onClick={onBack}>
          <HiOutlineArrowRight />
          العودة لقائمة العيادات
        </BackBtn>
      </TopBar>

      {/* Clinic-specific banner */}
      <Banner $gradient={`linear-gradient(135deg, ${pal.color}dd 0%, ${pal.color} 100%)`}>
        <BannerLeft>
          <BannerTitle>
            <HiOutlineBuildingOffice2 />
            {clinic.name}
          </BannerTitle>
          <BannerSub>
            {SPEC_MAP[clinic.specialization] || clinic.specialization || "عيادة"} · {total} حجز إجمالي
          </BannerSub>
        </BannerLeft>
        <BannerStats>
          <BannerStat>
            <BannerStatNum>{total}</BannerStatNum>
            <BannerStatLabel>إجمالي</BannerStatLabel>
          </BannerStat>
          <BannerStat>
            <BannerStatNum>{pendingCount}</BannerStatNum>
            <BannerStatLabel>انتظار</BannerStatLabel>
          </BannerStat>
          <BannerStat>
            <BannerStatNum>{confirmedCount}</BannerStatNum>
            <BannerStatLabel>مؤكدة</BannerStatLabel>
          </BannerStat>
        </BannerStats>
      </Banner>

      {/* Toolbar */}
      <Toolbar>
        <FilterTabs>
          {FILTER_TABS.map(tab => {
            const isActive = currentFilter === tab.value;
            const count = tab.value === "all"
              ? total
              : bookings.filter(b => b.status === tab.value).length;
            return (
              <FilterTab key={tab.value} $active={isActive}
                onClick={() => setParam("status", tab.value)}>
                {tab.label}
                <TabCount $active={isActive}>{count}</TabCount>
              </FilterTab>
            );
          })}
        </FilterTabs>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <SearchWrap style={{ flex: "unset" }}>
            <SearchInput
              placeholder="ابحث باسم المريض أو البريد..."
              value={patientSearch}
              onChange={e => setPatientSearch(e.target.value)}
            />
            <HiOutlineMagnifyingGlass />
          </SearchWrap>
          <SortSelect value={currentSort} onChange={e => setParam("sortBy", e.target.value)}>
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </SortSelect>
        </div>
      </Toolbar>

      {/* Table */}
      <TableCard>
        <THead>
          <TH>المريض</TH>
          <TH>الموعد</TH>
          <TH>الحالة</TH>
          <TH>السعر</TH>
          <TH></TH>
        </THead>

        {isLoading ? (
          <EmptyWrap><Spinner /></EmptyWrap>
        ) : displayedBookings.length === 0 ? (
          <EmptyWrap>
            <EmptyIcon><HiOutlineClipboardDocumentList /></EmptyIcon>
            <p style={{ fontSize: "1.5rem", fontWeight: 500 }}>
              {patientSearch ? "لا توجد نتائج مطابقة للبحث" : `لا توجد حجوزات${currentFilter !== "all" ? " بهذا الفلتر" : ""}`}
            </p>
          </EmptyWrap>
        ) : (
          displayedBookings.map(booking => {
            const { _id, user: patient, timeslot, price, status } = booking;
            const name  = patient?.name  || "—";
            const email = patient?.email || "";
            const start = timeslot?.startTime;
            const end   = timeslot?.endTime;
            const cfg   = STATUS_CONFIG[status] || STATUS_CONFIG.cancelled;
            const [avatarBg, avatarText] = avatarColors(name);
            const isConfirming = deletingId === _id;

            return (
              <TRow key={_id}>
                <PatientCell>
                  <Avatar $bg={avatarBg} $color={avatarText}>{initials(name)}</Avatar>
                  <PatientInfo>
                    <div>{name}</div>
                    <div>{email}</div>
                  </PatientInfo>
                </PatientCell>

                <TimeCell>
                  {start ? (
                    <>
                      <div>
                        <HiOutlineClock />
                        {formatInTimeZone(start, "UTC", "hh:mm a")}
                        {end && <> &rarr; {formatInTimeZone(end, "UTC", "hh:mm a")}</>}
                      </div>
                      <div>{formatInTimeZone(start, "UTC", "EEEE · dd MMM yyyy")}</div>
                    </>
                  ) : (
                    <div style={{ color: "var(--color-grey-400)" }}>—</div>
                  )}
                </TimeCell>

                <div>
                  <StatusBadge $cfg={cfg}>
                    <StatusDot $cfg={cfg} />
                    {cfg.label}
                  </StatusBadge>
                </div>

                <PriceCell>{formatCurrency(price)}</PriceCell>

                <Actions>
                  <IconBtn className="view" title="عرض التفاصيل"
                    onClick={() => navigate(`/dashboard/bookings/${_id}`)}>
                    <HiOutlineEye />
                  </IconBtn>

                  {status === "unconfirmed" && (
                    <>
                      <IconBtn className="approve" title="قبول" disabled={isMutating}
                        onClick={() => doApprove(_id)}>
                        <HiOutlineCheckCircle />
                      </IconBtn>
                      <IconBtn className="reject" title="رفض" disabled={isMutating}
                        onClick={() => doReject(_id)}>
                        <HiOutlineXCircle />
                      </IconBtn>
                    </>
                  )}

                  {status === "checked-in" && (
                    <IconBtn className="complete" title="إنهاء الزيارة" disabled={isMutating}
                      onClick={() => checkout(_id)}>
                      <HiOutlineArrowUpOnSquare />
                    </IconBtn>
                  )}

                  {isConfirming ? (
                    <>
                      <IconBtn className="approve" title="تأكيد الحذف" disabled={isDeleting}
                        onClick={() => doDelete(_id)}>
                        <HiOutlineCheckCircle />
                      </IconBtn>
                      <IconBtn className="view" title="إلغاء"
                        onClick={() => setDeletingId(null)}>
                        <HiOutlineXCircle />
                      </IconBtn>
                    </>
                  ) : (
                    <IconBtn className="delete" title="حذف" disabled={isMutating}
                      onClick={() => setDeletingId(_id)}>
                      <HiOutlineTrash />
                    </IconBtn>
                  )}
                </Actions>
              </TRow>
            );
          })
        )}

        {/* Pagination */}
        {bookings.length > 0 && (
          <Footer>
            <FooterInfo>
              عرض {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, total)} من {total} حجز
            </FooterInfo>
            <PaginationBtns>
              <PageBtn disabled={currentPage <= 1}
                onClick={() => setParam("page", String(currentPage - 1))}>
                <HiChevronRight />السابق
              </PageBtn>
              <PageNumWrap>
                {Array.from({ length: Math.min(pageCount, 5) }, (_, i) => {
                  let p;
                  if (pageCount <= 5)          p = i + 1;
                  else if (currentPage <= 3)   p = i + 1;
                  else if (currentPage >= pageCount - 2) p = pageCount - 4 + i;
                  else p = currentPage - 2 + i;
                  return (
                    <PageNum key={p} $active={p === currentPage}
                      onClick={() => setParam("page", String(p))}>
                      {p}
                    </PageNum>
                  );
                })}
              </PageNumWrap>
              <PageBtn disabled={currentPage >= pageCount}
                onClick={() => setParam("page", String(currentPage + 1))}>
                التالي<HiChevronLeft />
              </PageBtn>
            </PaginationBtns>
          </Footer>
        )}
      </TableCard>
    </Page>
  );
}

/* ════════════════════════════════════════════
   SUB-COMPONENT: Clinic Selector
════════════════════════════════════════════ */
function ClinicSelector({ onSelect }) {
  const [search, setSearch]     = useState("");
  const [specFilter, setSpecFilter] = useState("all");

  const { data: { data: clinics = [] } = {}, isLoading } = useQuery({
    queryKey: ["all-clinics-list"],
    queryFn: () => getClinics({ pagination: { page: 1, limit: 200 } }),
  });

  if (isLoading) return <Spinner />;

  /* unique specializations */
  const allSpecs = [...new Set(clinics.map(c => c.specialization).filter(Boolean))];

  /* filter */
  const filtered = clinics.filter(c => {
    const matchSearch = !search ||
      c.name?.toLowerCase().includes(search.toLowerCase()) ||
      (SPEC_MAP[c.specialization] || c.specialization || "").toLowerCase().includes(search.toLowerCase());
    const matchSpec = specFilter === "all" || c.specialization === specFilter;
    return matchSearch && matchSpec;
  });

  const pendingTotal = 0; // summary stats

  return (
    <Page>
      {/* Banner */}
      <Banner>
        <BannerLeft>
          <BannerTitle>
            <HiOutlineCalendarDays />
            حجوزات العيادات
          </BannerTitle>
          <BannerSub>اختر عيادة لعرض وإدارة حجوزاتها</BannerSub>
        </BannerLeft>
        <BannerStats>
          <BannerStat>
            <BannerStatNum>{clinics.length}</BannerStatNum>
            <BannerStatLabel>إجمالي العيادات</BannerStatLabel>
          </BannerStat>
          <BannerStat>
            <BannerStatNum>{allSpecs.length}</BannerStatNum>
            <BannerStatLabel>تخصص</BannerStatLabel>
          </BannerStat>
        </BannerStats>
      </Banner>

      {/* Search + spec chips */}
      <SearchRow>
        <SearchWrap>
          <SearchInput
            placeholder="ابحث عن عيادة أو تخصص..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <HiOutlineMagnifyingGlass />
        </SearchWrap>
        <FilterChips>
          <Chip $active={specFilter === "all"} onClick={() => setSpecFilter("all")}>
            الكل ({clinics.length})
          </Chip>
          {allSpecs.slice(0, 6).map(s => (
            <Chip key={s} $active={specFilter === s} onClick={() => setSpecFilter(s)}>
              {SPEC_MAP[s] || s}
            </Chip>
          ))}
        </FilterChips>
      </SearchRow>

      {/* Clinic grid */}
      {filtered.length === 0 ? (
        <EmptyWrap>
          <EmptyIcon><HiOutlineBuildingOffice2 /></EmptyIcon>
          <p style={{ fontSize: "1.5rem", fontWeight: 500, color: "var(--color-grey-500)" }}>
            {search || specFilter !== "all" ? "لا توجد عيادات مطابقة" : "لا توجد عيادات بعد"}
          </p>
        </EmptyWrap>
      ) : (
        <ClinicsGrid>
          {filtered.map(clinic => {
            const pal = clinicPalette(clinic.name);
            return (
              <ClinicCard key={clinic._id} onClick={() => onSelect(clinic)}>
                <ClinicCardTop $light={pal.light}>
                  <ClinicAvatar $bg={pal.bg} $color={pal.color}>
                    {clinicInitials(clinic.name)}
                  </ClinicAvatar>
                  <ClinicInfo>
                    <ClinicName>{clinic.name}</ClinicName>
                    {clinic.specialization && (
                      <ClinicSpec $bg={pal.bg} $color={pal.color}>
                        {SPEC_MAP[clinic.specialization] || clinic.specialization}
                      </ClinicSpec>
                    )}
                  </ClinicInfo>
                </ClinicCardTop>

                <ClinicCardBody>
                  {clinic.doctor?.name && (
                    <ClinicMetaRow>
                      <HiOutlineUsers />
                      د. {clinic.doctor.name}
                    </ClinicMetaRow>
                  )}
                  {clinic.clinicAddress?.address && (
                    <ClinicMetaRow>
                      <HiOutlineTag />
                      {clinic.clinicAddress.address}
                    </ClinicMetaRow>
                  )}
                  {clinic.price && (
                    <ClinicMetaRow>
                      <HiOutlineBuildingOffice2 />
                      رسوم الكشف: {formatCurrency(clinic.price)}
                    </ClinicMetaRow>
                  )}

                  <ViewBtn>
                    <span>عرض الحجوزات</span>
                    <HiOutlineCalendarDays />
                  </ViewBtn>
                </ClinicCardBody>
              </ClinicCard>
            );
          })}
        </ClinicsGrid>
      )}
    </Page>
  );
}

/* ════════════════════════════════════════════
   MAIN PAGE
════════════════════════════════════════════ */
export default function AdminClinicBookings() {
  const [selectedClinic, setSelectedClinic] = useState(null);

  if (selectedClinic) {
    return (
      <ClinicBookingsView
        clinic={selectedClinic}
        onBack={() => setSelectedClinic(null)}
      />
    );
  }

  return <ClinicSelector onSelect={setSelectedClinic} />;
}
