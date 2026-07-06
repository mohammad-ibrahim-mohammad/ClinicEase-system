import styled from "styled-components";
import HeaderMenu from "./HeaderMenu";
import NotificationPanel from "./NotificationPanel";
import useUser from "../features/authentication/useUser";

const StyledHeader = styled.header`
  background-color: var(--color-grey-0);
  padding: 0.8rem 3.2rem;
  border-bottom: 1px solid var(--color-grey-100);

  display: flex;
  gap: 1.6rem;
  align-items: center;
  justify-content: flex-end;
  min-height: 5.2rem;
`;

function Header() {
  const { user } = useUser();
  const isAdmin = user?.role === "admin";

  return (
    <StyledHeader>
      {!isAdmin && <NotificationPanel />}
      <HeaderMenu />
    </StyledHeader>
  );
}

export default Header;
