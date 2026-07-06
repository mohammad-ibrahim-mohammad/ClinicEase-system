import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { formatInTimeZone } from "date-fns-tz";
import {
  HiOutlineCalendarDays,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineEye,
  HiOutlineTrash,
  HiOutlineArrowUpOnSquare,
  HiOutlineFunnel,
  HiChevronLeft,
  HiChevronRight,
  HiOutlineClock,
  HiOutlineClipboardDocumentList,
  HiOutlineBanknotes,
} from "react-icons/hi2";
import useBookings from "../../features/bookings/useBookings";
import {
  approveBooking,
  rejectBooking,
  deleteBooking,
} from "../../services/apiBookings";
import { formatCurrency } from "../../utils/helpers";
import Spinner from "../../ui/Spinner";
import useUser from "../../features/authentication/useUser";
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

/* ─────────────────────── layout ─────────────────────── */
const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  animation: ${fadeUp} 0.45s ease both;
`;

/* ─────────────────────── header banner ─────────────────────── */
const Header = styled.div`
  background: linear-gradient(135deg, var(--color-brand-600) 0%, var(--color-brand-800) 100%);
  border-radius: 20px;
  padding: 2.8rem 3.2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
`;
const HeaderLeft = styled.div``;
const HeaderTitle = styled.h1`
  color: white;
  font-size: 2.2rem;
  font-weight: 800;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 1rem;
  svg { width: 2.4rem; height: 2.4rem; }
`;
const HeaderSub = styled.p`
  color: rgba(255,255,255,.75);
  font-size: 1.4rem;
  margin: .5rem 0 0;
`;
const HeaderStats = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
`;
const HeaderStat = styled.div`
  background: rgba(255,255,255,.15);
  border-radius: 14px;
  padding: 1rem 1.8rem;
  text-align: center;
  backdrop-filter: blur(4px);
`;
const HeaderStatNum = styled.div`
  font-size: 2.2rem;
  font-weight: 900;
  color: white;
  line-height: 1;
`;
const HeaderStatLabel = styled.div`
  font-size: 1.1rem;
  color: rgba(255,255,255,.75);
  margin-top: .3rem;
  font-weight: 500;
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
  display: flex;
  gap: .6rem;
  flex-wrap: wrap;
`;

const FilterTab = styled.button`
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  padding: .7rem 1.6rem;
  border-radius: 50px;
  font-size: 1.3rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  border: 1.5px solid;
  transition: all .18s ease;
  white-space: nowrap;

  border-color: ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  background:   ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-0)"};
  color:        ${({ $active }) => $active ? "#fff" : "var(--color-grey-600)"};
  box-shadow:   ${({ $active }) => $active ? "0 2px 8px rgba(99,102,241,.3)" : "none"};

  &:hover {
    border-color: var(--color-brand-400);
    color: ${({ $active }) => $active ? "#fff" : "var(--color-brand-600)"};
    background: ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-brand-50)"};
  }
`;

const TabCount = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.9rem;
  height: 1.9rem;
  border-radius: 50%;
  font-size: 1.1rem;
  font-weight: 700;
  background: ${({ $active }) => $active ? "rgba(255,255,255,.25)" : "var(--color-grey-100)"};
  color: ${({ $active }) => $active ? "#fff" : "var(--color-grey-600)"};
`;

const SortSelect = styled.select`
  padding: .75rem 1.4rem;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  background: var(--color-grey-0);
  color: var(--color-grey-700);
  font-size: 1.35rem;
  font-family: inherit;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  transition: border-color .2s;
  &:focus { border-color: var(--color-brand-400); }
`;

/* ─────────────────────── table card ─────────────────────── */
const TableCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
`;

const ColGrid = `
  grid-template-columns: 2.4fr 1.8fr 2.2fr 1.4fr 1.1fr auto;
`;

const THead = styled.div`
  display: grid;
  ${ColGrid}
  padding: 1.4rem 2.4rem;
  background: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  gap: 1.2rem;
  align-items: center;
`;
const TH = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .4px;
  color: var(--color-grey-400);
`;

const TRow = styled.div`
  display: grid;
  ${ColGrid}
  padding: 1.6rem 2.4rem;
  border-bottom: 1px solid var(--color-grey-100);
  gap: 1.2rem;
  align-items: center;
  transition: background .15s;
  animation: ${fadeIn} .25s ease both;

  &:last-child { border-bottom: none; }
  &:hover { background: var(--color-grey-50); }
`;

/* ─────────────────────── row cells ─────────────────────── */
const PatientCell = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  min-width: 0;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${({ $color }) => $color || "var(--color-brand-100)"};
  color: ${({ $textColor }) => $textColor || "var(--color-brand-700)"};
  font-size: 1.4rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  letter-spacing: -.5px;
`;

const PatientInfo = styled.div`
  min-width: 0;
  div:first-child {
    font-size: 1.45rem;
    font-weight: 700;
    color: var(--color-grey-800);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  div:last-child {
    font-size: 1.2rem;
    color: var(--color-grey-400);
    margin-top: .15rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const ClinicBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  background: var(--color-brand-50);
  color: var(--color-brand-700);
  border-radius: 8px;
  padding: .45rem 1rem;
  font-size: 1.3rem;
  font-weight: 600;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const TimeCell = styled.div`
  div:first-child {
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--color-grey-800);
    display: flex;
    align-items: center;
    gap: .5rem;
    svg { width: 1.4rem; height: 1.4rem; color: var(--color-grey-400); }
  }
  div:last-child {
    font-size: 1.2rem;
    color: var(--color-grey-400);
    margin-top: .25rem;
  }
`;

const STATUS_CONFIG = {
  unconfirmed:  { label: "قيد الانتظار", bg: "#fef3c7", color: "#92400e", dot: "#f59e0b" },
  "checked-in": { label: "مؤكد",         bg: "#dcfce7", color: "#14532d", dot: "#22c55e" },
  "checked-out":{ label: "مكتمل",        bg: "#dbeafe", color: "#1e3a8a", dot: "#3b82f6" },
  cancelled:    { label: "ملغي",          bg: "#fee2e2", color: "#7f1d1d", dot: "#ef4444" },
};

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  padding: .5rem 1.1rem;
  border-radius: 50px;
  font-size: 1.25rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({ $cfg }) => $cfg?.bg || "#f1f5f9"};
  color:      ${({ $cfg }) => $cfg?.color || "#475569"};
`;
const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ $cfg }) => $cfg?.dot || "#94a3b8"};
  flex-shrink: 0;
`;

const PriceCell = styled.div`
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--color-brand-600);
`;

/* ─────────────────────── inline actions ─────────────────────── */
const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: .5rem;
`;

const IconBtn = styled.button`
  width: 3.2rem;
  height: 3.2rem;
  border-radius: 9px;
  border: 1.5px solid;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: inherit;
  transition: all .15s;
  flex-shrink: 0;

  svg { width: 1.6rem; height: 1.6rem; }

  &:disabled { opacity: .45; cursor: not-allowed; }

  &.view   { border-color: var(--color-grey-200); background: var(--color-grey-50); color: var(--color-grey-500); &:hover:not(:disabled) { background: var(--color-grey-100); color: var(--color-grey-700); } }
  &.approve { border-color: #bbf7d0; background: #f0fdf4; color: #16a34a; &:hover:not(:disabled) { background: #16a34a; color: white; border-color: #16a34a; box-shadow: 0 2px 8px rgba(22,163,74,.3); } }
  &.reject  { border-color: #fecaca; background: #fff1f2; color: #dc2626; &:hover:not(:disabled) { background: #dc2626; color: white; border-color: #dc2626; box-shadow: 0 2px 8px rgba(220,38,38,.3); } }
  &.complete { border-color: #bfdbfe; background: #eff6ff; color: #2563eb; &:hover:not(:disabled) { background: #2563eb; color: white; border-color: #2563eb; box-shadow: 0 2px 8px rgba(37,99,235,.3); } }
  &.delete  { border-color: #fecaca; background: #fff1f2; color: #dc2626; &:hover:not(:disabled) { background: #dc2626; color: white; border-color: #dc2626; } }
`;

/* ─────────────────────── empty state ─────────────────────── */
const EmptyWrap = styled.div`
  padding: 6rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.4rem;
  color: var(--color-grey-400);
  text-align: center;
`;
const EmptyIcon = styled.div`
  width: 6rem;
  height: 6rem;
  border-radius: 50%;
  background: var(--color-grey-100);
  display: flex;
  align-items: center;
  justify-content: center;
  svg { width: 3rem; height: 3rem; color: var(--color-grey-300); }
`;
const EmptyText = styled.p`font-size: 1.5rem; font-weight: 500;`;

/* ─────────────────────── footer / pagination ─────────────────────── */
const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.6rem 2.4rem;
  border-top: 1px solid var(--color-grey-100);
  background: var(--color-grey-50);
  gap: 1.2rem;
  flex-wrap: wrap;
`;
const FooterInfo = styled.div`
  font-size: 1.3rem;
  color: var(--color-grey-500);
  font-weight: 500;
`;
const PaginationBtns = styled.div`
  display: flex;
  align-items: center;
  gap: .6rem;
`;
const PageBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  padding: .65rem 1.4rem;
  border-radius: 10px;
  border: 1.5px solid var(--color-grey-200);
  background: var(--color-grey-0);
  color: var(--color-grey-600);
  font-size: 1.3rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all .15s;
  svg { width: 1.6rem; height: 1.6rem; }
  &:hover:not(:disabled) {
    background: var(--color-brand-50);
    border-color: var(--color-brand-300);
    color: var(--color-brand-700);
  }
  &:disabled { opacity: .4; cursor: not-allowed; }
`;
const PageNumWrap = styled.div`
  display: flex;
  gap: .4rem;
`;
const PageNum = styled.button`
  width: 3.4rem;
  height: 3.4rem;
  border-radius: 9px;
  border: 1.5px solid;
  font-size: 1.3rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: all .15s;
  display: flex;
  align-items: center;
  justify-content: center;
  border-color: ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  background:   ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-0)"};
  color:        ${({ $active }) => $active ? "#fff" : "var(--color-grey-600)"};
  &:hover { border-color: var(--color-brand-400); background: ${({ $active }) => $active ? "var(--color-brand-700)" : "var(--color-brand-50)"}; color: ${({ $active }) => $active ? "#fff" : "var(--color-brand-700)"}; }
`;

/* ─────────────────────── helpers ─────────────────────── */
const AVATAR_COLORS = [
  ["#ede9fe","#7c3aed"],["#dcfce7","#16a34a"],["#dbeafe","#1d4ed8"],
  ["#fef3c7","#92400e"],["#fce7f3","#be185d"],["#ffedd5","#9a3412"],
];
function getAvatarColors(name = "") {
  const idx = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}
function getInitials(name = "") {
  return name.split(" ").slice(0, 2).map(w => w[0] || "").join("").toUpperCase() || "؟";
}

const FILTER_TABS = [
  { value: "all",          label: "الكل",          icon: null },
  { value: "unconfirmed",  label: "قيد الانتظار",  icon: null },
  { value: "checked-in",  label: "مؤكد",           icon: null },
  { value: "checked-out", label: "مكتمل",           icon: null },
  { value: "cancelled",   label: "ملغي",             icon: null },
];

const SORT_OPTIONS = [
  { value: "createdAt-desc", label: "الأحدث أولاً" },
  { value: "startTime-desc", label: "الموعد: الأقرب أولاً" },
  { value: "startTime-asc",  label: "الموعد: الأبعد أولاً" },
  { value: "price-desc",     label: "السعر: الأعلى أولاً" },
  { value: "price-asc",      label: "السعر: الأقل أولاً" },
];

/* ════════════════════════════════════════════
   COMPONENT
════════════════════════════════════════════ */
export default function Bookings() {
  const { bookings, isLoading, total } = useBookings();
  const { user } = useUser();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryClient = useQueryClient();

  const [deletingId, setDeletingId] = useState(null);

  const currentFilter = searchParams.get("status") || "all";
  const currentSort   = searchParams.get("sortBy") || "createdAt-desc";
  const currentPage   = Number(searchParams.get("page") || 1);
  const pageCount     = Math.ceil(total / PAGE_SIZE) || 1;

  /* ── param helpers ── */
  function setParam(key, value) {
    const next = new URLSearchParams(searchParams);
    next.set(key, value);
    if (key !== "page") next.set("page", "1");
    setSearchParams(next);
  }

  /* ── mutations ── */
  const { mutate: doApprove, isPending: isApproving } = useMutation({
    mutationFn: approveBooking,
    onSuccess: () => {
      toast.success("✅ تم قبول الحجز وإشعار المريض");
      queryClient.invalidateQueries({ queryKey: ["doctor-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["doctor-dashboard"] });
    },
    onError: (err) => toast.error(err.message || "تعذّر قبول الحجز"),
  });

  const { mutate: doReject, isPending: isRejecting } = useMutation({
    mutationFn: rejectBooking,
    onSuccess: () => {
      toast.success("🚫 تم رفض الحجز وإشعار المريض");
      queryClient.invalidateQueries({ queryKey: ["doctor-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["doctor-dashboard"] });
    },
    onError: (err) => toast.error(err.message || "تعذّر رفض الحجز"),
  });

  const { mutate: doDelete, isPending: isDeleting } = useMutation({
    mutationFn: deleteBooking,
    onSuccess: () => {
      toast.success("🗑 تم حذف الحجز");
      setDeletingId(null);
      queryClient.invalidateQueries({ queryKey: ["doctor-bookings"] });
    },
    onError: (err) => { toast.error(err.message || "تعذّر الحذف"); setDeletingId(null); },
  });

  const isMutating = isApproving || isRejecting || isDeleting;

  /* ── summary counts from current page ── */
  const pendingCount   = bookings.filter(b => b.status === "unconfirmed").length;
  const confirmedCount = bookings.filter(b => b.status === "checked-in").length;
  const completedCount = bookings.filter(b => b.status === "checked-out").length;

  if (isLoading) return <Spinner />;

  return (
    <Page>

      {/* ═══ Header ═══ */}
      <Header>
        <HeaderLeft>
          <HeaderTitle>
            <HiOutlineCalendarDays />
            إدارة الحجوزات
          </HeaderTitle>
          <HeaderSub>
            {total} حجز إجمالي
            {currentFilter !== "all" && ` · ${FILTER_TABS.find(t => t.value === currentFilter)?.label}`}
          </HeaderSub>
        </HeaderLeft>
        <HeaderStats>
          <HeaderStat>
            <HeaderStatNum>{pendingCount}</HeaderStatNum>
            <HeaderStatLabel>قيد الانتظار</HeaderStatLabel>
          </HeaderStat>
          <HeaderStat>
            <HeaderStatNum>{confirmedCount}</HeaderStatNum>
            <HeaderStatLabel>مؤكدة</HeaderStatLabel>
          </HeaderStat>
          <HeaderStat>
            <HeaderStatNum>{completedCount}</HeaderStatNum>
            <HeaderStatLabel>مكتملة</HeaderStatLabel>
          </HeaderStat>
        </HeaderStats>
      </Header>

      {/* ═══ Toolbar ═══ */}
      <Toolbar>
        <FilterTabs>
          {FILTER_TABS.map(tab => {
            const isActive = currentFilter === tab.value;
            const count = tab.value === "all"
              ? total
              : bookings.filter(b => b.status === tab.value).length;
            return (
              <FilterTab
                key={tab.value}
                $active={isActive}
                onClick={() => setParam("status", tab.value)}
              >
                {tab.label}
                <TabCount $active={isActive}>{count}</TabCount>
              </FilterTab>
            );
          })}
        </FilterTabs>

        <SortSelect
          value={currentSort}
          onChange={e => setParam("sortBy", e.target.value)}
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </SortSelect>
      </Toolbar>

      {/* ═══ Table ═══ */}
      <TableCard>
        <THead>
          <TH>المريض</TH>
          <TH>العيادة</TH>
          <TH>الموعد</TH>
          <TH>الحالة</TH>
          <TH>السعر</TH>
          <TH></TH>
        </THead>

        {bookings.length === 0 ? (
          <EmptyWrap>
            <EmptyIcon><HiOutlineClipboardDocumentList /></EmptyIcon>
            <EmptyText>لا توجد حجوزات{currentFilter !== "all" ? " بهذا الفلتر" : ""}</EmptyText>
          </EmptyWrap>
        ) : (
          bookings.map(booking => {
            const { _id, clinic, timeslot, user: patient, price, status } = booking;
            const name     = patient?.name || "—";
            const email    = patient?.email || "";
            const clinic_  = clinic?.name || "—";
            const start    = timeslot?.startTime;
            const end      = timeslot?.endTime;
            const cfg      = STATUS_CONFIG[status] || STATUS_CONFIG.cancelled;
            const [avatarBg, avatarText] = getAvatarColors(name);
            const isConfirming = deletingId === _id;

            return (
              <TRow key={_id}>

                {/* Patient */}
                <PatientCell>
                  <Avatar $color={avatarBg} $textColor={avatarText}>
                    {getInitials(name)}
                  </Avatar>
                  <PatientInfo>
                    <div>{name}</div>
                    <div>{email}</div>
                  </PatientInfo>
                </PatientCell>

                {/* Clinic */}
                <div>
                  <ClinicBadge>{clinic_}</ClinicBadge>
                </div>

                {/* Time */}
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

                {/* Status */}
                <div>
                  <StatusBadge $cfg={cfg}>
                    <StatusDot $cfg={cfg} />
                    {cfg.label}
                  </StatusBadge>
                </div>

                {/* Price */}
                <PriceCell>
                  {formatCurrency(price)}
                </PriceCell>

                {/* Actions */}
                <Actions>
                  {/* View */}
                  <IconBtn
                    className="view"
                    title="عرض التفاصيل"
                    onClick={() => navigate(`/dashboard/bookings/${_id}`)}
                  >
                    <HiOutlineEye />
                  </IconBtn>

                  {/* Approve / Reject — pending only */}
                  {status === "unconfirmed" && (
                    <>
                      <IconBtn
                        className="approve"
                        title="قبول الحجز"
                        disabled={isMutating}
                        onClick={() => doApprove(_id)}
                      >
                        <HiOutlineCheckCircle />
                      </IconBtn>
                      <IconBtn
                        className="reject"
                        title="رفض الحجز"
                        disabled={isMutating}
                        onClick={() => doReject(_id)}
                      >
                        <HiOutlineXCircle />
                      </IconBtn>
                    </>
                  )}

                  {/* Complete visit — confirmed only */}
                  {status === "checked-in" && (
                    <IconBtn
                      className="complete"
                      title="إنهاء الزيارة"
                      disabled={isMutating}
                      onClick={() => navigate(`/dashboard/checkin/${_id}`)}
                    >
                      <HiOutlineArrowUpOnSquare />
                    </IconBtn>
                  )}

                  {/* Delete — with inline confirm */}
                  {isConfirming ? (
                    <>
                      <IconBtn
                        className="approve"
                        title="تأكيد الحذف"
                        disabled={isDeleting}
                        onClick={() => doDelete(_id)}
                      >
                        <HiOutlineCheckCircle />
                      </IconBtn>
                      <IconBtn
                        className="view"
                        title="إلغاء"
                        onClick={() => setDeletingId(null)}
                      >
                        <HiOutlineXCircle />
                      </IconBtn>
                    </>
                  ) : (
                    <IconBtn
                      className="delete"
                      title="حذف الحجز"
                      disabled={isMutating}
                      onClick={() => setDeletingId(_id)}
                    >
                      <HiOutlineTrash />
                    </IconBtn>
                  )}
                </Actions>
              </TRow>
            );
          })
        )}

        {/* ═══ Pagination footer ═══ */}
        {bookings.length > 0 && (
          <Footer>
            <FooterInfo>
              عرض {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, total)} من {total} حجز
            </FooterInfo>
            <PaginationBtns>
              <PageBtn
                disabled={currentPage <= 1}
                onClick={() => setParam("page", String(currentPage - 1))}
              >
                <HiChevronRight />
                السابق
              </PageBtn>

              <PageNumWrap>
                {Array.from({ length: Math.min(pageCount, 5) }, (_, i) => {
                  let pageNum;
                  if (pageCount <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= pageCount - 2) {
                    pageNum = pageCount - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  return (
                    <PageNum
                      key={pageNum}
                      $active={pageNum === currentPage}
                      onClick={() => setParam("page", String(pageNum))}
                    >
                      {pageNum}
                    </PageNum>
                  );
                })}
              </PageNumWrap>

              <PageBtn
                disabled={currentPage >= pageCount}
                onClick={() => setParam("page", String(currentPage + 1))}
              >
                التالي
                <HiChevronLeft />
              </PageBtn>
            </PaginationBtns>
          </Footer>
        )}
      </TableCard>
    </Page>
  );
}
