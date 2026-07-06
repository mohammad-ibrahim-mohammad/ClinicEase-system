import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import {
  HiOutlineCalendarDays,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineXCircle,
  HiOutlineBuildingOffice2,
  HiOutlineCurrencyDollar,
} from "react-icons/hi2";
import toast from "react-hot-toast";
import { getMyBookings, cancelMyBooking } from "../../services/apiBookings";
import Spinner from "../../ui/Spinner";
import { PAGE_SIZE } from "../../utils/constants";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../context/LanguageContext";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
  animation: ${fadeUp} 0.4s ease both;
`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.6rem;
`;

const Title = styled.h1`
  font-size: 2.4rem;
  font-weight: 800;
  color: var(--color-grey-900);
  display: flex;
  align-items: center;
  gap: 1rem;

  svg { width: 2.6rem; height: 2.6rem; color: var(--color-brand-600); }
`;

const FilterBar = styled.div`
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
`;

const FilterBtn = styled.button`
  padding: 0.7rem 1.6rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 600;
  border: 1.5px solid ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  background: ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-0)"};
  color: ${({ $active }) => $active ? "white" : "var(--color-grey-600)"};
  cursor: pointer;
  transition: 0.18s;

  &:hover {
    border-color: var(--color-brand-500);
    color: ${({ $active }) => $active ? "white" : "var(--color-brand-600)"};
  }
`;

const BookingCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 18px;
  padding: 2rem 2.4rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  gap: 2rem;
  transition: box-shadow 0.2s;
  animation: ${fadeUp} 0.4s ease both;

  &:hover { box-shadow: var(--shadow-md); }

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const ClinicThumb = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 14px;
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

  svg { width: 2.6rem; height: 2.6rem; color: var(--color-brand-600); }
`;

const BookingInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const ClinicName = styled(Link)`
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-grey-900);
  margin-bottom: 0.4rem;
  display: block;
  text-decoration: none;
  transition: color 0.15s;

  &:hover { color: var(--color-brand-600); }
`;

const BookingMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;

const MetaItem = styled.span`
  display: flex;
  align-items: center;
  gap: 0.4rem;

  svg { width: 1.5rem; height: 1.5rem; }
`;

const BookingRight = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-shrink: 0;

  @media (max-width: 640px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const PriceBadge = styled.div`
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--color-brand-600);
  white-space: nowrap;
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.4rem;
  border-radius: 999px;
  font-size: 1.25rem;
  font-weight: 600;
  white-space: nowrap;

  ${({ $status }) => {
    if ($status === "checked-in")
      return "background: var(--color-green-100); color: var(--color-green-600);";
    if ($status === "checked-out")
      return "background: var(--color-blue-100); color: var(--color-blue-700);";
    if ($status === "cancelled")
      return "background: var(--color-red-100); color: var(--color-red-500);";
    return "background: var(--color-yellow-100); color: var(--color-yellow-700);";
  }}
`;

const CancelBtn = styled.button`
  padding: 0.6rem 1.4rem;
  border-radius: 10px;
  font-size: 1.3rem;
  font-weight: 600;
  border: 1.5px solid var(--color-red-300);
  color: var(--color-red-700);
  background: transparent;
  cursor: pointer;
  transition: 0.18s;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: var(--color-red-50);
    border-color: var(--color-red-500);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const EmptyBox = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 18px;
  padding: 6rem 2rem;
  text-align: center;
  color: var(--color-grey-400);

  .icon { font-size: 4rem; margin-bottom: 1.2rem; }
  p { font-size: 1.6rem; font-weight: 500; }
  a {
    display: inline-block;
    margin-top: 1.6rem;
    padding: 1rem 2.4rem;
    background: var(--color-brand-600);
    color: white;
    border-radius: 10px;
    font-size: 1.4rem;
    font-weight: 600;
    text-decoration: none;
    transition: 0.18s;
    &:hover { background: var(--color-brand-700); }
  }
`;

const PaginationRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
`;

const PageBtn = styled.button`
  padding: 0.7rem 1.6rem;
  border-radius: 10px;
  font-size: 1.4rem;
  font-weight: 600;
  border: 1.5px solid var(--color-grey-200);
  background: var(--color-grey-0);
  color: var(--color-grey-700);
  cursor: pointer;
  transition: 0.18s;

  &:hover:not(:disabled) {
    border-color: var(--color-brand-500);
    color: var(--color-brand-600);
  }

  &:disabled { opacity: 0.4; cursor: not-allowed; }
`;

const PageInfo = styled.span`
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;


function StatusIcon({ status }) {
  if (status === "checked-in" || status === "checked-out") return <HiOutlineCheckCircle />;
  if (status === "cancelled") return <HiOutlineXCircle />;
  return <HiOutlineClock />;
}

function formatTime(iso, locale) {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
}

function formatDate(iso, locale) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function MyBookings() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar-SA" : "en-GB";

  const STATUS_FILTERS = [
    { value: "all",         label: t("all") },
    { value: "unconfirmed", label: t("statusPending") },
    { value: "checked-in",  label: t("statusConfirmed") },
    { value: "checked-out", label: t("statusCompleted") },
    { value: "cancelled",   label: t("statusCancelled") },
  ];

  const STATUS_LABELS = {
    unconfirmed:   t("statusPending"),
    "checked-in":  t("statusConfirmed"),
    "checked-out": t("statusCompleted"),
    cancelled:     t("statusCancelled"),
  };

  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filter = statusFilter === "all" ? undefined : statusFilter;

  const { data, isLoading } = useQuery({
    queryKey: ["my-bookings", filter, page],
    queryFn: () =>
      getMyBookings({
        filter,
        pagination: { page, limit: PAGE_SIZE },
        sortBy: { field: "createdAt", direction: "desc" },
      }),
    placeholderData: (prev) => prev,
  });

  const bookings = data?.data || [];
  const total = data?.total || 0;
  const pageCount = Math.ceil(total / PAGE_SIZE);

  const { mutate: doCancel, isPending: isCancelling } = useMutation({
    mutationFn: cancelMyBooking,
    onSuccess: () => {
      toast.success(t("cancelSuccessMsg"));
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
    },
    onError: (err) => {
      toast.error(err.message || t("cancelErrorMsg"));
    },
  });

  const handleFilterChange = (val) => {
    setStatusFilter(val);
    setPage(1);
  };

  const canCancel = (status) =>
    status === "unconfirmed" || status === "checked-in";

  return (
    <Page>
      <PageHeader>
        <Title>
          <HiOutlineCalendarDays />
          {t("myBookings")}
        </Title>
        <FilterBar>
          {STATUS_FILTERS.map((f) => (
            <FilterBtn
              key={f.value}
              $active={statusFilter === f.value}
              onClick={() => handleFilterChange(f.value)}
            >
              {f.label}
            </FilterBtn>
          ))}
        </FilterBar>
      </PageHeader>

      {isLoading ? (
        <Spinner />
      ) : bookings.length === 0 ? (
        <EmptyBox>
          <div className="icon">📅</div>
          <p>
            {statusFilter === "all"
              ? t("noBookingsYet")
              : `${t("noBookingsWithStatus")} "${STATUS_LABELS[statusFilter] || statusFilter}"`}
          </p>
          {statusFilter === "all" && (
            <Link to="/allclinics">{t("bookFirstAppointment")}</Link>
          )}
        </EmptyBox>
      ) : (
        <>
          {bookings.map((b) => (
            <Modal key={b._id}>
            <BookingCard>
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
                <ClinicName to={`/allclinics/${b.clinic?._id || ""}`}>
                  {b.clinic?.name || t("clinic")}
                </ClinicName>
                <BookingMeta>
                  {b.clinic?.specialization && (
                    <MetaItem>
                      <HiOutlineBuildingOffice2 />
                      {b.clinic.specialization}
                    </MetaItem>
                  )}
                  {b.timeslot?.startTime && (
                    <MetaItem>
                      <HiOutlineClock />
                      {formatTime(b.timeslot.startTime, locale)}
                      {b.timeslot.endTime
                        ? ` – ${formatTime(b.timeslot.endTime, locale)}`
                        : ""}
                      {" · "}
                      {formatDate(b.timeslot.startTime, locale)}
                    </MetaItem>
                  )}
                  <MetaItem>
                    <HiOutlineCurrencyDollar />
                    {b.price} {t("currency")}
                  </MetaItem>
                </BookingMeta>
              </BookingInfo>

              <BookingRight>
                <PriceBadge>
                  {b.price} {t("currency")}
                </PriceBadge>

                <StatusBadge $status={b.status}>
                  <StatusIcon status={b.status} />
                  {STATUS_LABELS[b.status] || b.status}
                </StatusBadge>

                {canCancel(b.status) && (
                  <Modal.Open opens="cancelBooking">
                    <CancelBtn>{t("cancel")}</CancelBtn>
                  </Modal.Open>
                )}
              </BookingRight>
            </BookingCard>

            <Modal.Window name="cancelBooking">
              <ConfirmDelete
                resourceName={t("booking")}
                onConfirm={() => doCancel(b._id)}
                disabled={isCancelling}
              />
            </Modal.Window>
            </Modal>
          ))}

          {pageCount > 1 && (
            <PaginationRow>
              <PageBtn
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 1}
              >
                {t("previous")}
              </PageBtn>
              <PageInfo>
                {t("pageOfBookings", { page, pageCount, total })}
              </PageInfo>
              <PageBtn
                onClick={() => setPage((p) => p + 1)}
                disabled={page === pageCount}
              >
                {t("next")}
              </PageBtn>
            </PaginationRow>
          )}
        </>
      )}

    </Page>
  );
}

export default MyBookings;
