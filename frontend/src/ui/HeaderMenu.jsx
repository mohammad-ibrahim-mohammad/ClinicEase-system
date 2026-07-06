import styled from "styled-components";
import DarkModeToggle from "./DarkModeToggle";
import { useLanguage } from "../context/LanguageContext";

const StyledMenuHeader = styled.ul`
  display: flex;
  gap: 0.4rem;
  list-style: none;
  padding: 0;
  margin: 0;
  align-items: center;
`;

const LangButton = styled.button`
  background: none;
  border: 1.5px solid var(--color-grey-200);
  padding: 0.4rem 1rem;
  border-radius: var(--border-radius-sm);
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--color-brand-600);
  cursor: pointer;
  transition: all 0.2s;
  letter-spacing: 0.5px;
  line-height: 1.4;

  &:hover {
    background-color: var(--color-brand-50);
    border-color: var(--color-brand-200);
  }
`;

function HeaderMenu() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <StyledMenuHeader>
      <li>
        <DarkModeToggle />
      </li>
      <li>
        <LangButton onClick={toggleLanguage} title="Switch language">
          {language === "ar" ? "EN" : "عربي"}
        </LangButton>
      </li>
    </StyledMenuHeader>
  );
}

export default HeaderMenu;
