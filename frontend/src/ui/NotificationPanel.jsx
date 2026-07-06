import { useEffect, useRef, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { ar } from "date-fns/locale";
import {
  HiOutlineBell,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineArrowPath,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import {
  getMyNotifications,
  markAsRead,
  markAllAsRead,
} from "../services/apiNotifications";
import { useNotificationCount } from "../features/notifications/useNotificationCount";
import useUser from "../features/authentication/useUser";

/* ── animations ── */
const dropIn = keyframes`
  from { opacity: 0; transform: translateY(-8px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;

/* ── wrapper ── */
const Wrap = styled.div`
  position: relative;
`;

/* ── bell button ── */
const BellBtn = styled.button`
  position: relative;
  width: 3.8rem;
  height: 3.8rem;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--color-grey-600);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 2rem;
  transition: background 0.18s, color 0.18s;

  &:hover {
    background: var(--color-grey-100);
    color: var(--color-brand-600);
  }
`;

const Badge = styled.span`
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  background: var(--color-red-500);
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  border: 2px solid var(--color-grey-0);
  pointer-events: none;
`;

/* ── dropdown panel ── */
const Panel = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 360px;
  max-height: 480px;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.14);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: ${dropIn} 0.2s ease both;
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.4rem 1.8rem 1.2rem;
  border-bottom: 1px solid var(--color-grey-100);
  flex-shrink: 0;

  h3 {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-grey-800);
  }
`;

const MarkAllBtn = styled.button`
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-brand-600);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  transition: background 0.15s;

  &:hover { background: var(--color-brand-50); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

const List = styled.ul`
  flex: 1;
  overflow-y: auto;
  list-style: none;
  padding: 0.4rem 0;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: var(--color-grey-200); border-radius: 4px; }
`;

const Item = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
  padding: 1.2rem 1.8rem;
  cursor: pointer;
  transition: background 0.15s;

  ${({ $unread }) =>
    $unread &&
    css`
      background: var(--color-brand-50);
      border-right: 3px solid var(--color-brand-500);
    `}

  &:hover {
    background: ${({ $unread }) =>
      $unread ? "var(--color-brand-100)" : "var(--color-grey-50)"};
  }
`;

const IconBox = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;

  ${({ $type }) => {
    switch ($type) {
      case "booking-created":
      case "booking-confirmed":
        return css`background: var(--color-green-100); color: var(--color-green-600);`;
      case "booking-cancelled":
        return css`background: var(--color-red-100); color: var(--color-red-600);`;
      case "booking-rescheduled":
        return css`background: var(--color-yellow-100); color: var(--color-yellow-700);`;
      case "chat-message":
        return css`background: var(--color-brand-100); color: var(--color-brand-600);`;
      default:
        return css`background: var(--color-grey-100); color: var(--color-grey-500);`;
    }
  }}
`;

const Content = styled.div`
  flex: 1;
  min-width: 0;
`;

const ItemTitle = styled.div`
  font-size: 1.3rem;
  font-weight: ${({ $unread }) => ($unread ? "700" : "600")};
  color: var(--color-grey-800);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 0.2rem;
`;

const ItemMsg = styled.div`
  font-size: 1.2rem;
  color: var(--color-grey-500);
  line-height: 1.4;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  margin-bottom: 0.3rem;
`;

const ItemTime = styled.div`
  font-size: 1.1rem;
  color: var(--color-grey-400);
`;

const UnreadDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-brand-600);
  flex-shrink: 0;
  margin-top: 0.5rem;
`;

const Footer = styled.div`
  border-top: 1px solid var(--color-grey-100);
  flex-shrink: 0;
`;

const FooterLink = styled.button`
  width: 100%;
  padding: 1.2rem;
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-brand-600);
  background: none;
  border: none;
  cursor: pointer;
  transition: background 0.15s;

  &:hover { background: var(--color-brand-50); }
`;

const EmptyState = styled.div`
  padding: 4rem 2rem;
  text-align: center;
  color: var(--color-grey-400);
  font-size: 1.4rem;
`;

/* ── helpers ── */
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

/* ── main component ── */
export default function NotificationPanel() {
  const { user } = useUser();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const unreadCount = useNotificationCount();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  const { data } = useQuery({
    queryKey: ["notifications-panel"],
    queryFn: () => getMyNotifications({ page: 1, limit: 8 }),
    enabled: Boolean(user) && open,
    staleTime: 15000,
  });

  const notifications = data?.data || [];

  const { mutate: doMarkRead } = useMutation({
    mutationFn: markAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notifications-panel"] });
      queryClient.invalidateQueries({ queryKey: ["notification-unread-count"] });
    },
  });

  const { mutate: doMarkAll, isPending: isMarkingAll } = useMutation({
    mutationFn: markAllAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notifications-panel"] });
      queryClient.invalidateQueries({ queryKey: ["notification-unread-count"] });
    },
  });

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    function onDown(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  function handleItemClick(notif) {
    if (!notif.isRead) doMarkRead(notif._id);
    setOpen(false);

    if (notif.type === "chat-message" && notif.conversation) {
      const convId =
        notif.conversation?._id?.toString() ?? notif.conversation?.toString() ?? notif.conversation;
      navigate(`/dashboard/chat?conversationId=${convId}`);
    } else if (notif.booking) {
      navigate("/dashboard/bookings");
    } else {
      navigate("/dashboard/notifications");
    }
  }

  if (!user) return null;

  return (
    <Wrap ref={panelRef}>
      <BellBtn onClick={() => setOpen((o) => !o)} title="الإشعارات">
        <HiOutlineBell />
        {unreadCount > 0 && (
          <Badge>{unreadCount > 99 ? "99+" : unreadCount}</Badge>
        )}
      </BellBtn>

      {open && (
        <Panel>
          <PanelHeader>
            <h3>
              الإشعارات{" "}
              {unreadCount > 0 && (
                <span
                  style={{
                    background: "var(--color-brand-600)",
                    color: "#fff",
                    borderRadius: "999px",
                    fontSize: "1.1rem",
                    padding: "0.1rem 0.7rem",
                    marginRight: "0.4rem",
                  }}
                >
                  {unreadCount}
                </span>
              )}
            </h3>
            {unreadCount > 0 && (
              <MarkAllBtn onClick={() => doMarkAll()} disabled={isMarkingAll}>
                {isMarkingAll ? "..." : "تحديد الكل مقروء"}
              </MarkAllBtn>
            )}
          </PanelHeader>

          {notifications.length === 0 ? (
            <EmptyState>لا توجد إشعارات بعد</EmptyState>
          ) : (
            <List>
              {notifications.map((n) => (
                <Item
                  key={n._id}
                  $unread={!n.isRead}
                  onClick={() => handleItemClick(n)}
                >
                  <IconBox $type={n.type}>
                    <NotifIcon type={n.type} />
                  </IconBox>

                  <Content>
                    <ItemTitle $unread={!n.isRead}>{n.title || "إشعار"}</ItemTitle>
                    <ItemMsg>{n.message}</ItemMsg>
                    <ItemTime>{timeAgo(n.createdAt)}</ItemTime>
                  </Content>

                  {!n.isRead && <UnreadDot />}
                </Item>
              ))}
            </List>
          )}

          <Footer>
            <FooterLink
              onClick={() => {
                setOpen(false);
                navigate("/dashboard/notifications");
              }}
            >
              عرض كل الإشعارات ←
            </FooterLink>
          </Footer>
        </Panel>
      )}
    </Wrap>
  );
}
