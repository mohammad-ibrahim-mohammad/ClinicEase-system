import { NavLink } from "react-router-dom";
import styled from "styled-components";
import {
  HiOutlineHome,
  HiOutlineHomeModern,
  HiOutlineStar,
  HiOutlineUsers,
  HiOutlineCog6Tooth,
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiOutlineUser,
  HiOutlineChatBubbleLeftRight,
  HiOutlineBell,
} from "react-icons/hi2";
import { useTranslation } from "react-i18next";
import useUser from "../features/authentication/useUser";
import { useUnreadCount } from "../features/chat/useUnreadCount";
import { useNotificationCount } from "../features/notifications/useNotificationCount";

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.4rem 0;
`;

const StyledNavLink = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    gap: 1.2rem;
    color: var(--color-grey-600);
    font-size: 1.45rem;
    font-weight: 500;
    padding: 1rem 1.6rem 1rem 2rem;
    margin: 0 0.8rem;
    border-radius: 10px;
    transition: all 0.2s;
    text-decoration: none;
    position: relative;
  }

  &::before {
    content: "";
    position: absolute;
    left: 0.6rem;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 0;
    background: var(--color-brand-600);
    border-radius: 4px;
    transition: height 0.2s ease;
  }

  &:hover:link,
  &:hover:visited {
    color: var(--color-grey-800);
    background-color: var(--color-grey-50);
  }

  &.active:link,
  &.active:visited {
    color: var(--color-brand-700);
    background-color: var(--color-brand-50);
    font-weight: 600;
  }

  &.active::before {
    height: 60%;
  }

  & svg {
    width: 2rem;
    height: 2rem;
    color: var(--color-grey-400);
    transition: all 0.2s;
    flex-shrink: 0;
  }

  &:hover svg {
    color: var(--color-grey-600);
  }

  &.active svg {
    color: var(--color-brand-600);
  }
`;

const SectionLabel = styled.li`
  padding: 1.4rem 2.4rem 0.4rem;
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-grey-400);
`;

const LinkLabel = styled.span`
  flex: 1;
  text-align: start;
`;

const Badge = styled.span`
  min-width: 20px;
  height: 20px;
  border-radius: 10px;
  background: var(--color-brand-600);
  color: #fff;
  font-size: 1.05rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 5px;
`;

const NotifBadge = styled(Badge)`
  background: #ef4444;
`;

function MainNav() {
  const { t } = useTranslation();
  const { user } = useUser();
  const role = user?.role;
  const chatUnread = useUnreadCount();
  const notifCount = useNotificationCount();

  const isAdmin = role === "admin";
  const isDoctor = role === "doctor";
  const isUser = role === "user";
  const isAdminOrDoctor = isAdmin || isDoctor;

  return (
    <nav>
      <NavList>
        {/* ── USER ROLE ─────────────────── */}
        {isUser && (
          <>
            <SectionLabel>{t("myPanel")}</SectionLabel>
            <li>
              <StyledNavLink to="/dashboard/user" end>
                <HiOutlineHome />
                <LinkLabel>{t("home")}</LinkLabel>
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink to="/dashboard/my-bookings">
                <HiOutlineCalendarDays />
                <LinkLabel>{t("myBookings")}</LinkLabel>
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink to="/dashboard/my-reviews">
                <HiOutlineStar />
                <LinkLabel>{t("myReviews")}</LinkLabel>
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink to="/dashboard/notifications">
                <HiOutlineBell />
                <LinkLabel>{t("notifications")}</LinkLabel>
                {notifCount > 0 && (
                  <NotifBadge>{notifCount > 99 ? "99+" : notifCount}</NotifBadge>
                )}
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink to="/dashboard/chat">
                <HiOutlineChatBubbleLeftRight />
                <LinkLabel>{t("chat")}</LinkLabel>
                {chatUnread > 0 && (
                  <Badge>{chatUnread > 99 ? "99+" : chatUnread}</Badge>
                )}
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink to="/dashboard/account">
                <HiOutlineUser />
                <LinkLabel>{t("account")}</LinkLabel>
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink to="/dashboard/settings">
                <HiOutlineCog6Tooth />
                <LinkLabel>{t("settings")}</LinkLabel>
              </StyledNavLink>
            </li>
          </>
        )}

        {/* ── DOCTOR / ADMIN ROLE ──────── */}
        {isAdminOrDoctor && (
          <>
            <SectionLabel>{t("management")}</SectionLabel>
            <li>
              <StyledNavLink to="/dashboard" end>
                <HiOutlineHome />
                <LinkLabel>{t("home")}</LinkLabel>
              </StyledNavLink>
            </li>

            {isDoctor && (
              <li>
                <StyledNavLink to="/dashboard/bookings">
                  <HiOutlineCalendarDays />
                  <LinkLabel>{t("bookings")}</LinkLabel>
                </StyledNavLink>
              </li>
            )}

            {isAdmin && (
              <li>
                <StyledNavLink to="/dashboard/clinic-bookings">
                  <HiOutlineCalendarDays />
                  <LinkLabel>{t("clinicBookings")}</LinkLabel>
                </StyledNavLink>
              </li>
            )}

            {isAdmin && (
              <li>
                <StyledNavLink to="/dashboard/clinics">
                  <HiOutlineHomeModern />
                  <LinkLabel>{t("clinics")}</LinkLabel>
                </StyledNavLink>
              </li>
            )}

            {isDoctor && (
              <li>
                <StyledNavLink to="/dashboard/my-clinic">
                  <HiOutlineHomeModern />
                  <LinkLabel>{t("myClinic")}</LinkLabel>
                </StyledNavLink>
              </li>
            )}

            {isDoctor && (
              <li>
                <StyledNavLink to="/dashboard/timeslots">
                  <HiOutlineClock />
                  <LinkLabel>{t("timeSlots")}</LinkLabel>
                </StyledNavLink>
              </li>
            )}

            {isDoctor && (
              <li>
                <StyledNavLink to="/dashboard/chat">
                  <HiOutlineChatBubbleLeftRight />
                  <LinkLabel>{t("chat")}</LinkLabel>
                  {chatUnread > 0 && (
                    <Badge>{chatUnread > 99 ? "99+" : chatUnread}</Badge>
                  )}
                </StyledNavLink>
              </li>
            )}

            {isDoctor && (
              <li>
                <StyledNavLink to="/dashboard/notifications">
                  <HiOutlineBell />
                  <LinkLabel>{t("notifications")}</LinkLabel>
                  {notifCount > 0 && (
                    <NotifBadge>{notifCount > 99 ? "99+" : notifCount}</NotifBadge>
                  )}
                </StyledNavLink>
              </li>
            )}

            {isDoctor && (
              <li>
                <StyledNavLink to="/dashboard/doctor-reviews">
                  <HiOutlineStar />
                  <LinkLabel>{t("reviews")}</LinkLabel>
                </StyledNavLink>
              </li>
            )}

            {isAdmin && (
              <>
                <li>
                  <StyledNavLink to="/dashboard/reviews">
                    <HiOutlineStar />
                    <LinkLabel>{t("reviews")}</LinkLabel>
                  </StyledNavLink>
                </li>
                <li>
                  <StyledNavLink to="/dashboard/users">
                    <HiOutlineUsers />
                    <LinkLabel>{t("users")}</LinkLabel>
                  </StyledNavLink>
                </li>
              </>
            )}

            <SectionLabel>{t("myAccount")}</SectionLabel>
            <li>
              <StyledNavLink to="/dashboard/account">
                <HiOutlineUser />
                <LinkLabel>{t("account")}</LinkLabel>
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink to="/dashboard/settings">
                <HiOutlineCog6Tooth />
                <LinkLabel>{t("settings")}</LinkLabel>
              </StyledNavLink>
            </li>
          </>
        )}
      </NavList>
    </nav>
  );
}

export default MainNav;
