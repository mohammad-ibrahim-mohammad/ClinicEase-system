import styled from "styled-components";
import Heading from "../../ui/Heading";
import Row from "../../ui/Row";
import { useDarkMode } from "../../context/DarkModeContext";
import { useLanguage } from "../../context/LanguageContext";
import { HiOutlineMoon, HiOutlineSun, HiOutlineLanguage } from "react-icons/hi2";

const Section = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: var(--border-radius-md);
  padding: 2.4rem 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const SettingRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  padding: 1.2rem 0;
  border-bottom: 1px solid var(--color-grey-100);

  &:last-child {
    border-bottom: none;
  }
`;

const SettingInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const SettingLabel = styled.span`
  font-size: 1.6rem;
  font-weight: 500;
  color: var(--color-grey-800);
`;

const SettingDesc = styled.span`
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;

const Toggle = styled.button`
  position: relative;
  width: 5.2rem;
  height: 2.8rem;
  border-radius: 1.4rem;
  border: none;
  cursor: pointer;
  transition: background 0.3s;
  background: ${({ $active }) =>
    $active ? "var(--color-brand-600)" : "var(--color-grey-300)"};
  flex-shrink: 0;

  &::after {
    content: "";
    position: absolute;
    top: 0.3rem;
    left: ${({ $active }) => ($active ? "2.6rem" : "0.3rem")};
    width: 2.2rem;
    height: 2.2rem;
    border-radius: 50%;
    background: #fff;
    transition: left 0.3s;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  }
`;

const IconWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--color-grey-600);

  & svg {
    width: 2.2rem;
    height: 2.2rem;
    color: var(--color-brand-600);
  }
`;

const LangButtons = styled.div`
  display: flex;
  border-radius: var(--border-radius-sm);
  overflow: hidden;
  border: 1px solid var(--color-grey-300);
`;

const LangBtn = styled.button`
  padding: 0.6rem 1.8rem;
  font-size: 1.4rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
  background: ${({ $active }) =>
    $active ? "var(--color-brand-600)" : "var(--color-grey-0)"};
  color: ${({ $active }) => ($active ? "#fff" : "var(--color-grey-700)")};

  &:hover {
    background: ${({ $active }) =>
      $active ? "var(--color-brand-700)" : "var(--color-grey-100)"};
  }
`;

function Settings() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { language, changeLanguage } = useLanguage();
  const isEn = language === "en";

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">{isEn ? "Settings" : "الإعدادات"}</Heading>
      </Row>

      <Section>
        <SettingRow>
          <SettingInfo>
            <IconWrap>
              {isDarkMode ? <HiOutlineSun /> : <HiOutlineMoon />}
              <SettingLabel>{isEn ? "Dark Mode" : "الوضع الليلي"}</SettingLabel>
            </IconWrap>
            <SettingDesc style={{ marginInlineStart: "3.2rem" }}>
              {isEn
                ? isDarkMode ? "Dark mode is enabled" : "Dark mode is disabled"
                : isDarkMode ? "الوضع الليلي مفعّل" : "الوضع الليلي معطّل"}
            </SettingDesc>
          </SettingInfo>
          <Toggle $active={isDarkMode} onClick={toggleDarkMode} />
        </SettingRow>

        <SettingRow>
          <SettingInfo>
            <IconWrap>
              <HiOutlineLanguage />
              <SettingLabel>{isEn ? "Language" : "اللغة"}</SettingLabel>
            </IconWrap>
            <SettingDesc style={{ marginInlineStart: "3.2rem" }}>
              {isEn ? "Choose the interface language" : "اختر لغة واجهة التطبيق"}
            </SettingDesc>
          </SettingInfo>
          <LangButtons>
            <LangBtn
              $active={language === "ar"}
              onClick={() => changeLanguage("ar")}
            >
              عربي
            </LangBtn>
            <LangBtn
              $active={language === "en"}
              onClick={() => changeLanguage("en")}
            >
              English
            </LangBtn>
          </LangButtons>
        </SettingRow>
      </Section>
    </>
  );
}

export default Settings;
