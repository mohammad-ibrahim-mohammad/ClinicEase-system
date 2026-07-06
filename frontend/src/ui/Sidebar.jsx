import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  HiArrowRightOnRectangle,
  HiOutlineCog6Tooth,
  HiOutlineUser,
  HiOutlineUserCircle,
} from "react-icons/hi2";

import MainNav from "./MainNav";
import Logo from "./Logo";
import useUser from "../features/authentication/useUser";
import { useLogout } from "../features/authentication/useLogout";
import SpinnerMini from "./SpinnerMini";

const StyledSidebar = styled.aside`
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);
  border-right: 1px solid var(--color-grey-100);
  grid-row: 1 / -1;

  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const SidebarTop = styled.div`
  padding: 2.4rem 2rem 1.6rem;
  flex-shrink: 0;
`;

const NavScroll = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.4rem 0;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--color-grey-200);
    border-radius: 4px;
  }
`;

const SidebarFooter = styled.div`
  border-top: 1px solid var(--color-grey-100);
  padding: 1.4rem 1.6rem;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 0.8rem 1rem;
  border-radius: 10px;
  transition: background 0.2s;
  cursor: pointer;

  &:hover {
    background: var(--color-grey-50);
  }
`;

const AvatarImg = styled.img`
  width: 3.8rem;
  height: 3.8rem;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  border: 2px solid var(--color-grey-100);
`;

const AvatarFallback = styled.div`
  width: 3.8rem;
  height: 3.8rem;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    var(--color-brand-100),
    var(--color-brand-200)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-brand-700);
  flex-shrink: 0;

  svg {
    width: 2rem;
    height: 2rem;
  }
`;

const UserInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const UserName = styled.div`
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--color-grey-800);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const UserRole = styled.div`
  font-size: 1.15rem;
  color: var(--color-grey-400);
  text-transform: capitalize;
  margin-top: 0.1rem;
`;

const FooterActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const FooterBtn = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--color-grey-200);
  background: transparent;
  font-size: 1.2rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  overflow: hidden;
  min-width: 0;
  color: ${({ $danger }) =>
    $danger ? "var(--color-red-700)" : "var(--color-grey-600)"};
  border-color: ${({ $danger }) =>
    $danger ? "transparent" : "var(--color-grey-200)"};

  svg {
    width: 1.55rem;
    height: 1.55rem;
    flex-shrink: 0;
  }

  &:hover {
    background: ${({ $danger }) =>
      $danger ? "var(--color-red-100)" : "var(--color-grey-50)"};
    border-color: ${({ $danger }) =>
      $danger ? "transparent" : "var(--color-grey-300)"};
    color: ${({ $danger }) =>
      $danger ? "var(--color-red-700)" : "var(--color-grey-800)"};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

function Sidebar() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useUser();
  const { logout, isLoading } = useLogout();

  const photo = user?.photo;
  const hasPhoto = photo && photo !== "default.jpg";

  return (
    <StyledSidebar>
      <SidebarTop>
        <Logo />
      </SidebarTop>

      <NavScroll>
        <MainNav />
      </NavScroll>

      <SidebarFooter>
        <UserProfile onClick={() => navigate("/dashboard/account")}>
          {hasPhoto ? (
            <AvatarImg
              src={`http://localhost:8000/img/users/${photo}`}
              alt={user?.name}
            />
          ) : (
            <AvatarFallback>
              <HiOutlineUserCircle />
            </AvatarFallback>
          )}
          <UserInfo>
            <UserName>{user?.name}</UserName>
            <UserRole>{user?.role}</UserRole>
          </UserInfo>
        </UserProfile>

        <FooterActions>
          <FooterBtn onClick={() => navigate("/dashboard/account")}>
            <HiOutlineUser />
            {t("account")}
          </FooterBtn>

          <FooterBtn $danger onClick={logout} disabled={isLoading}>
            {isLoading ? <SpinnerMini /> : <HiArrowRightOnRectangle />}
            {isLoading ? t("loggingOut") : t("logout")}
          </FooterBtn>
        </FooterActions>
      </SidebarFooter>
    </StyledSidebar>
  );
}

export default Sidebar;
