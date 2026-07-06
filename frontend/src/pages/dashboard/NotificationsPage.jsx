import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import styled, { keyframes, css } from "styled-components";
import {
  HiOutlineBell,
  HiOutlineTrash,
  HiOutlineCheckCircle,
  HiOutlineCalendarDays,
  HiOutlineXCircle,
  HiOutlineClock,
  HiOutlineArrowPath,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import { formatDistanceToNow } from "date-fns";
import { ar } from "date-fns/locale";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../context/LanguageContext";
import {
  getMyNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAllNotifications,
} from "../../services/apiNotifications";
import Spinner from "../../ui/Spinner";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";

const PAGE_SIZE = 15;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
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

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;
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

const UnreadBadge = styled.span`
  padding: 0.4rem 1.2rem;
  border-radius: 999px;
  font-size: 1.25rem;
  font-weight: 700;
  background: var(--color-brand-600);
  color: white;
`;

const Actions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ActionBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 1.6rem;
  border-radius: 10px;
  font-size: 1.3rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.18s;
  svg { width: 1.6rem; height: 1.6rem; }

  ${({ $variant }) =>
    $variant === "danger"
      ? css`
          border: 1.5px solid var(--color-red-200);
          color: var(--color-red-600);
          background: transparent;
          &:hover { background: var(--color-red-50); border-color: var(--color-red-400); }
        `
      : css`
          border: 1.5px solid var(--color-grey-200);
          color: var(--color-grey-600);
          background: transparent;
          &:hover { border-color: var(--color-brand-400); color: var(--color-brand-600); }
        `}

  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

const FilterBar = styled.div`
  display: flex;
  gap: 0.8rem;
`;

const FilterBtn = styled.button`
  padding: 0.6rem 1.4rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.18s;
  border: 1.5px solid ${({ $active }) => $active ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  background: ${({ $active }) => $active ? "var(--color-brand-600)" : "transparent"};
  color: ${({ $active }) => $active ? "white" : "var(--color-grey-600)"};
  &:hover { border-color: var(--color-brand-500); }
`;

const Card = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
`;

const NotifItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.6rem;
  padding: 1.8rem 2.2rem;
  border-bottom: 1px solid var(--color-grey-100);
  cursor: pointer;
  transition: background 0.18s;
  position: relative;

  ${({ $unread }) =>
    $unread &&
    css`
      background: var(--color-brand-50);
      border-right: 3px solid var(--color-brand-500);
    `}

  &:last-child { border-bottom: none; }
  &:hover { background: ${({ $unread }) => $unread ? "var(--color-brand-100)" : "var(--color-grey-50)"}; }
`;

const IconBox = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  svg { width: 2.2rem; height: 2.2rem; }

  ${({ $type }) => {
    switch ($type) {
      case "booking-created":
      case "booking-confirmed":
        return css`background: var(--color-green-100); svg { color: var(--color-green-600); }`;
      case "booking-cancelled":
        return css`background: var(--color-red-100); svg { color: var(--color-red-500); }`;
      case "booking-rescheduled":
        return css`background: var(--color-yellow-100); svg { color: var(--color-yellow-700); }`;
      case "chat-message":
        return css`background: var(--color-brand-100); svg { color: var(--color-brand-600); }`;
      default:
        return css`background: var(--color-brand-50); svg { color: var(--color-brand-600); }`;
    }
  }}
`;

const NotifContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const NotifTitle = styled.div`
  font-size: 1.45rem;
  font-weight: ${({ $unread }) => $unread ? "700" : "600"};
  color: var(--color-grey-900);
  margin-bottom: 0.3rem;
`;

const NotifMessage = styled.div`
  font-size: 1.3rem;
  color: var(--color-grey-500);
  line-height: 1.5;
  margin-bottom: 0.5rem;
`;

const NotifMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1.15rem;
  color: var(--color-grey-400);
`;

const UnreadDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-brand-600);
  flex-shrink: 0;
  margin-top: 0.6rem;
`;

const NotifActions = styled.div`
  display: flex;
  gap: 0.6rem;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 0.18s;

  ${NotifItem}:hover & { opacity: 1; }
`;

const SmallBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1.5px solid var(--color-grey-200);
  background: var(--color-grey-0);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: 0.18s;
  svg { width: 1.5rem; height: 1.5rem; }

  ${({ $variant }) =>
    $variant === "danger"
      ? css`
          &:hover { background: var(--color-red-50); border-color: var(--color-red-300); svg { color: var(--color-red-600); } }
        `
      : css`
          &:hover { background: var(--color-green-50); border-color: var(--color-green-300); svg { color: #16a34a; } }
        `}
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
  &:hover:not(:disabled) { border-color: var(--color-brand-500); color: var(--color-brand-600); }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
`;

const PageInfo = styled.span`
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;


function NotifIcon({ type }) {
  switch (type) {
    case "booking-created":
    case "booking-confirmed":
      return <HiOutlineCheckCircle />;
    case "booking-cancelled":
      return <HiOutlineXCircle />;
    case "booking-rescheduled":
      return <HiOutlineArrowPath />;
    case "chat-message":
      return <HiOutlineChatBubbleLeftRight />;
    default:
      return <HiOutlineBell />;
  }
}

function timeAgo(date) {
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: ar });
  } catch {
    return "";
  }
}

function NotificationsPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("all");

  const { data, isLoading } = useQuery({
    queryKey: ["notifications", page],
    queryFn: () => getMyNotifications({ page, limit: PAGE_SIZE }),
    keepPreviousData: true,
  });

  const allNotifs = data?.data || [];
  const total = data?.total || 0;
  const unreadTotal = data?.unread || 0;
  const pageCount = Math.ceil(total / PAGE_SIZE);

  const notifications = filter === "unread"
    ? allNotifs.filter((n) => !n.isRead)
    : allNotifs;

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["notifications"] });
    queryClient.invalidateQueries({ queryKey: ["notification-unread-count"] });
  };

  const { mutate: doMarkRead } = useMutation({
    mutationFn: markAsRead,
    onSuccess: invalidate,
  });

  const { mutate: doMarkAllRead, isPending: isMarkingAll } = useMutation({
    mutationFn: markAllAsRead,
    onSuccess: () => { toast.success(t("markAllReadSuccess")); invalidate(); },
    onError: () => toast.error(t("error")),
  });

  const { mutate: doDelete } = useMutation({
    mutationFn: deleteNotification,
    onSuccess: invalidate,
  });

  const { mutate: doClearAll, isPending: isClearing } = useMutation({
    mutationFn: clearAllNotifications,
    onSuccess: () => {
      toast.success(t("clearAllSuccess"));
      invalidate();
    },
    onError: () => toast.error(t("error")),
  });

  const handleItemClick = (notif) => {
    if (!notif.isRead) doMarkRead(notif._id);

    if (notif.type === "chat-message" && notif.conversation) {
      const convId =
        notif.conversation?._id?.toString() ??
        notif.conversation?.toString() ??
        notif.conversation;
      navigate(`/dashboard/chat?conversationId=${convId}`);
    } else if (notif.booking) {
      navigate("/dashboard/bookings");
    }
  };

  return (
    <Modal>
    <Page>
      <PageHeader>
        <TitleRow>
          <Title>
            <HiOutlineBell />
            {t("notifications")}
          </Title>
          {unreadTotal > 0 && <UnreadBadge>{unreadTotal} {t("new")}</UnreadBadge>}
        </TitleRow>

        <Actions>
          {unreadTotal > 0 && (
            <ActionBtn onClick={() => doMarkAllRead()} disabled={isMarkingAll}>
              <HiOutlineCheckCircle />
              {isMarkingAll ? t("markingAll") : t("markAllRead")}
            </ActionBtn>
          )}
          {total > 0 && (
            <Modal.Open opens="clearAll">
              <ActionBtn $variant="danger">
                <HiOutlineTrash />
                {t("clearAll")}
              </ActionBtn>
            </Modal.Open>
          )}
        </Actions>
      </PageHeader>

      <FilterBar>
        <FilterBtn $active={filter === "all"} onClick={() => setFilter("all")}>
          {t("all")} {total > 0 && `(${total})`}
        </FilterBtn>
        <FilterBtn $active={filter === "unread"} onClick={() => setFilter("unread")}>
          {t("unread")} {unreadTotal > 0 && `(${unreadTotal})`}
        </FilterBtn>
      </FilterBar>

      {isLoading ? (
        <Spinner />
      ) : notifications.length === 0 ? (
        <EmptyBox>
          <div className="icon">🔔</div>
          <p>{filter === "unread" ? t("noUnreadNotifications") : t("noNotificationsYet")}</p>
        </EmptyBox>
      ) : (
        <>
          <Card>
            {notifications.map((n) => (
              <NotifItem
                key={n._id}
                $unread={!n.isRead}
                onClick={() => handleItemClick(n)}
              >
                <IconBox $type={n.type}>
                  <NotifIcon type={n.type} />
                </IconBox>

                <NotifContent>
                  <NotifTitle $unread={!n.isRead}>{n.title || t("notifDefaultTitle")}</NotifTitle>
                  <NotifMessage>{n.message}</NotifMessage>
                  <NotifMeta>
                    <HiOutlineClock style={{ width: "1.3rem", height: "1.3rem" }} />
                    {timeAgo(n.createdAt)}
                    {n.booking?.clinic?.name && (
                      <>
                        <span>·</span>
                        <HiOutlineCalendarDays style={{ width: "1.3rem", height: "1.3rem" }} />
                        {n.booking.clinic.name}
                      </>
                    )}
                  </NotifMeta>
                </NotifContent>

                {!n.isRead && <UnreadDot />}

                <NotifActions onClick={(e) => e.stopPropagation()}>
                  {!n.isRead && (
                    <SmallBtn title={t("markAsRead")} onClick={() => doMarkRead(n._id)}>
                      <HiOutlineCheckCircle />
                    </SmallBtn>
                  )}
                  <SmallBtn $variant="danger" title={t("delete")} onClick={() => doDelete(n._id)}>
                    <HiOutlineTrash />
                  </SmallBtn>
                </NotifActions>
              </NotifItem>
            ))}
          </Card>

          {filter === "all" && pageCount > 1 && (
            <PaginationRow>
              <PageBtn onClick={() => setPage((p) => p - 1)} disabled={page === 1}>
                {t("previous")}
              </PageBtn>
              <PageInfo>
                {page} / {pageCount} · {total}
              </PageInfo>
              <PageBtn onClick={() => setPage((p) => p + 1)} disabled={page === pageCount}>
                {t("next")}
              </PageBtn>
            </PaginationRow>
          )}
        </>
      )}

    </Page>

    <Modal.Window name="clearAll">
      <ConfirmDelete
        resourceName={t("allNotifications")}
        onConfirm={() => doClearAll()}
        disabled={isClearing}
      />
    </Modal.Window>
    </Modal>
  );
}

export default NotificationsPage;
