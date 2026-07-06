import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";
import {
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineChatBubbleLeftRight,
  HiOutlineSquares2X2,
  HiOutlineUser,
  HiArrowRightOnRectangle,
  HiOutlineMoon,
  HiOutlineSun,
} from "react-icons/hi2";

import useUser from "../../features/authentication/useUser";
import Logo from "../../ui/Logo";
import { useUnreadCount } from "../../features/chat/useUnreadCount";
import { useLanguage } from "../../context/LanguageContext";
import { useDarkMode } from "../../context/DarkModeContext";
import { useLogout } from "../../features/authentication/useLogout";
import { useTranslation } from "react-i18next";

function Navbar() {
  const { user } = useUser();
  const chatUnread = useUnreadCount();
  const { language, toggleLanguage } = useLanguage();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { logout, isLoading: isLoggingOut } = useLogout();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  useEffect(() => {
    function outside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDropdownOpen(false);
    }
    if (dropdownOpen) document.addEventListener("mousedown", outside);
    return () => document.removeEventListener("mousedown", outside);
  }, [dropdownOpen]);

  const { name, photo } = user || {};

  return (
    <Header>
      <Nav>
        <Logo size={38} textSize={21} to="/" />

        <NavLinks $open={mobileOpen}>
          {[
            { to: "/", label: t("home") },
            { to: "/allclinics", label: t("clinics") },
            { to: "/nearby", label: t("nearMe") },
            { to: "/about", label: t("about") },
            { to: "/contact", label: t("contact") },
          ].map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                $active={isActive(to)}
                onClick={() => setMobileOpen(false)}
              >
                {label}
                {isActive(to) && <ActiveDot />}
              </NavLink>
            </li>
          ))}
        </NavLinks>

        <Actions>
          <LangBtn onClick={toggleLanguage} title="Switch language">
            <LangIcon>{language === "ar" ? "🌐" : "🌐"}</LangIcon>
            {language === "ar" ? "EN" : "عربي"}
          </LangBtn>

          <IconBtn
            onClick={toggleDarkMode}
            title={isDarkMode ? "Light mode" : "Dark mode"}
          >
            {isDarkMode ? <HiOutlineSun /> : <HiOutlineMoon />}
          </IconBtn>

          {user ? (
            <>
              <DashBtn to="/dashboard">
                <HiOutlineSquares2X2 />
                <span>{t("dashboard")}</span>
              </DashBtn>

              <ChatBtn to="/dashboard/chat" title={t("chat")}>
                <HiOutlineChatBubbleLeftRight />
                {chatUnread > 0 && (
                  <Badge>{chatUnread > 99 ? "99+" : chatUnread}</Badge>
                )}
              </ChatBtn>

              <Divider />

              <DropWrap ref={dropdownRef}>
                <AvatarBtn onClick={() => setDropdownOpen((v) => !v)}>
                  <AvatarRing>
                    <AvatarImg
                      src={`http://localhost:8000/img/users/${photo}`}
                      alt={name}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <AvatarInitial>{name?.charAt(0) || "?"}</AvatarInitial>
                  </AvatarRing>
                  <AvatarName>{name}</AvatarName>
                  <Caret $open={dropdownOpen}>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </Caret>
                </AvatarBtn>

                {dropdownOpen && (
                  <Dropdown>
                    <DropHead>
                      <DropAvatar>
                        <DropAvatarImg
                          src={`http://localhost:8000/img/users/${photo}`}
                          alt={name}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                        <DropAvatarInitial>
                          {name?.charAt(0) || "?"}
                        </DropAvatarInitial>
                      </DropAvatar>
                      <DropHeadName>{name}</DropHeadName>
                    </DropHead>
                    <DropDivider />
                    <DropItem
                      onClick={() => {
                        navigate("/dashboard/account");
                        setDropdownOpen(false);
                      }}
                    >
                      <HiOutlineUser />
                      <span>{t("accountSettings")}</span>
                    </DropItem>
                    <DropDivider />
                    <DropItem
                      $danger
                      onClick={() => {
                        logout();
                        setDropdownOpen(false);
                      }}
                      disabled={isLoggingOut}
                    >
                      <HiArrowRightOnRectangle />
                      <span>
                        {isLoggingOut ? t("loggingOut") : t("logout")}
                      </span>
                    </DropItem>
                  </Dropdown>
                )}
              </DropWrap>
            </>
          ) : (
            <>
              <AuthBtn to="/login" $outline>
                {t("login")}
              </AuthBtn>
              <AuthBtn to="/signup">{t("signup")}</AuthBtn>
            </>
          )}

          <HamburgerBtn onClick={() => setMobileOpen((v) => !v)}>
            {mobileOpen ? <HiOutlineXMark /> : <HiOutlineBars3 />}
          </HamburgerBtn>
        </Actions>
      </Nav>
    </Header>
  );
}

export default Navbar;

const Header = styled.header`
  width: 100%;
  background: var(--color-grey-0);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid var(--color-grey-200);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  padding: 0;
`;

const Nav = styled.nav`
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  padding: 0 48px;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 768px) {
    padding: 0 16px;
    height: 60px;
  }
`;

const NavLinks = styled.ul`
  display: flex;
  align-items: center;
  gap: 4px;
  list-style: none;
  padding: 0;
  margin: 0;

  @media (max-width: 920px) {
    display: ${(p) => (p.$open ? "flex" : "none")};
    flex-direction: column;
    position: fixed;
    top: 60px;
    right: 0;
    left: 0;
    background: var(--color-grey-0);
    padding: 20px 24px 28px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
    border-top: 1px solid var(--color-grey-100);
    align-items: flex-start;
    gap: 2px;
    z-index: 999;
  }
`;

const NavLink = styled(Link)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  font-size: 15px;
  font-weight: ${(p) => (p.$active ? "700" : "500")};
  color: ${(p) =>
    p.$active ? "var(--color-brand-600)" : "var(--color-grey-600)"};
  padding: 6px 14px;
  border-radius: 10px;
  transition: all 0.18s;

  &:hover {
    color: var(--color-brand-600);
    background: rgba(99, 102, 241, 0.06);
  }

  @media (max-width: 920px) {
    width: 100%;
    flex-direction: row;
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 16px;
    &:hover {
      background: var(--color-grey-50);
    }
  }
`;

const ActiveDot = styled.span`
  display: block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-brand-600);
  margin-top: 4px;

  @media (max-width: 920px) {
    display: none;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

const LangBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 14px;
  border-radius: 100px;
  border: 1.5px solid var(--color-grey-200);
  background: transparent;
  font-size: 13px;
  font-weight: 700;
  font-family: inherit;
  color: var(--color-grey-700);
  cursor: pointer;
  transition: all 0.18s;
  letter-spacing: 0.3px;

  &:hover {
    border-color: var(--color-brand-400);
    color: var(--color-brand-600);
    background: rgba(99, 102, 241, 0.05);
  }
`;

const LangIcon = styled.span`
  font-size: 14px;
  line-height: 1;
`;

const IconBtn = styled.button`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-600);
  cursor: pointer;
  transition: all 0.18s;

  svg {
    width: 20px;
    height: 20px;
  }

  &:hover {
    background: var(--color-grey-100);
    color: var(--color-grey-900);
  }
`;

const DashBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--color-brand-50);
  color: var(--color-brand-700);
  border: 1px solid var(--color-brand-200);
  text-decoration: none;
  border-radius: 10px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s;

  span {
    @media (max-width: 1100px) {
      display: none;
    }
  }

  svg {
    width: 18px;
    height: 18px;
  }

  &:hover {
    background: var(--color-brand-100);
    border-color: var(--color-brand-300);
  }
`;

const ChatBtn = styled(Link)`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-grey-600);
  transition: all 0.18s;
  text-decoration: none;

  svg {
    width: 22px;
    height: 22px;
  }

  &:hover {
    background: var(--color-brand-50);
    color: var(--color-brand-600);
  }
`;

const Badge = styled.span`
  position: absolute;
  top: 3px;
  right: 3px;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  background: var(--color-brand-600);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  border: 2px solid var(--color-grey-0);
  line-height: 1;
`;

const Divider = styled.div`
  width: 1px;
  height: 28px;
  background: var(--color-grey-200);
  margin: 0 4px;
`;

const DropWrap = styled.div`
  position: relative;
`;

const AvatarBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 5px 10px 5px 5px;
  border-radius: 100px;
  border: 1.5px solid var(--color-grey-200);
  background: transparent;
  cursor: pointer;
  transition: all 0.18s;

  &:hover {
    border-color: var(--color-brand-300);
    background: rgba(99, 102, 241, 0.04);
  }
`;

const AvatarRing = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--color-brand-600);
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const AvatarImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  inset: 0;
`;

const AvatarInitial = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: white;
  z-index: 1;
`;

const AvatarName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 1100px) {
    display: none;
  }
`;

const Caret = styled.span`
  color: var(--color-grey-400);
  display: flex;
  align-items: center;
  transition: transform 0.2s;
  transform: ${(p) => (p.$open ? "rotate(180deg)" : "rotate(0deg)")};
`;

const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  min-width: 220px;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 16px;
  box-shadow:
    0 12px 40px rgba(0, 0, 0, 0.12),
    0 2px 8px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  z-index: 1001;
  animation: dropIn 0.18s ease;

  @keyframes dropIn {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const DropHead = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
`;

const DropAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--color-brand-600);
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const DropAvatarImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  inset: 0;
`;

const DropAvatarInitial = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: white;
  z-index: 1;
`;

const DropHeadName = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: var(--color-grey-800);
`;

const DropDivider = styled.div`
  height: 1px;
  background: var(--color-grey-100);
  margin: 0;
`;

const DropItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 18px;
  border: none;
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  text-align: right;
  cursor: pointer;
  transition: background 0.15s;
  color: ${(p) =>
    p.$danger ? "var(--color-red-600)" : "var(--color-grey-700)"};

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  &:hover {
    background: ${(p) =>
      p.$danger ? "var(--color-red-50)" : "var(--color-grey-50)"};
    color: ${(p) =>
      p.$danger ? "var(--color-red-700)" : "var(--color-brand-600)"};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const AuthBtn = styled(Link)`
  background: ${({ $outline }) =>
    $outline ? "transparent" : "var(--color-brand-600)"};
  color: ${({ $outline }) => ($outline ? "var(--color-brand-600)" : "#fff")};
  border: ${({ $outline }) =>
    $outline ? "1.5px solid var(--color-brand-300)" : "none"};
  text-decoration: none;
  border-radius: 10px;
  padding: 9px 20px;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.18s;

  &:hover {
    background: ${({ $outline }) =>
      $outline ? "var(--color-brand-50)" : "var(--color-brand-700)"};
    transform: translateY(-1px);
  }
`;

const HamburgerBtn = styled.button`
  display: none;
  border: none;
  background: transparent;
  cursor: pointer;
  color: var(--color-grey-700);
  padding: 4px;

  svg {
    width: 26px;
    height: 26px;
  }

  @media (max-width: 920px) {
    display: flex;
    align-items: center;
  }
`;
