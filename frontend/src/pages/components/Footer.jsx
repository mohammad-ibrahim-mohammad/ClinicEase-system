import { Link } from "react-router-dom";
import styled from "styled-components";
import {
  LuActivity as Activity,
  LuPhone as Phone,
  LuMail as Mail,
  LuMapPin as MapPin,
  LuBriefcase as Briefcase,
  LuShield as Shield,
} from "react-icons/lu";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../context/LanguageContext";

const FooterContainer = styled.footer`
  margin-top: 9.6rem;
  background-color: var(--color-grey-50);
  color: var(--color-grey-500);
  padding: 7rem 3rem 4rem;
  border-top: 1px solid var(--color-grey-200);
  transition: all 0.2s;
`;

const FooterGrid = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2.3fr 1.2fr 1.2fr 1.7fr;
  gap: 5rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: var(--color-grey-800);
  font-weight: 700;
  font-size: 2.3rem;

  svg {
    color: var(--color-brand-600);
    width: 2.6rem;
    height: 2.6rem;
  }
`;

const DescriptionText = styled.p`
  font-size: 1.5rem;
  line-height: 1.9;
  color: var(--color-grey-500);
`;

const Title = styled.h4`
  color: var(--color-grey-700);
  font-size: 1.5rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ListItem = styled.li`
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;

  svg {
    width: 1.7rem;
    height: 1.7rem;
  }
`;

const FooterLink = styled(Link)`
  color: var(--color-grey-500);
  text-decoration: none;
  font-size: 1.5rem;
  transition: color 0.2s;

  &:hover {
    color: var(--color-brand-600);
  }
`;

const TextLink = styled.span`
  color: var(--color-grey-500);
  font-size: 1.5rem;
`;

const Divider = styled.hr`
  border: 0;
  border-top: 1px solid var(--color-grey-200);
  margin: 3.5rem 0 2rem 0;
`;

const BottomSection = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.4rem;

  @media (max-width: 576px) {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }
`;

const BottomLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`;

export default function Footer() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <FooterContainer style={{ direction: isRTL ? "rtl" : "ltr" }}>
      <FooterGrid>
        <Column>
          <LogoSection>
            <Activity />
            <span>CarePoint</span>
          </LogoSection>
          <DescriptionText>{t("footerDesc")}</DescriptionText>
        </Column>

        <Column>
          <Title>{t("quickLinks")}</Title>
          <List>
            <ListItem><FooterLink to="/">{t("home")}</FooterLink></ListItem>
            <ListItem><FooterLink to="/allclinics">{t("clinics")}</FooterLink></ListItem>
            <ListItem><FooterLink to="/dashboard/my-bookings">{t("bookings")}</FooterLink></ListItem>
            <ListItem><FooterLink to="/about">{t("healthInfo")}</FooterLink></ListItem>
          </List>
        </Column>

        <Column>
          <Title>{t("contactUs")}</Title>
          <List>
            <ListItem>
              <Phone style={{ color: "var(--color-brand-600)" }} />
              <TextLink>+1 (555) 909-CARE</TextLink>
            </ListItem>
            <ListItem>
              <Mail style={{ color: "var(--color-brand-600)" }} />
              <TextLink>support@carepoint.org</TextLink>
            </ListItem>
            <ListItem>
              <MapPin style={{ color: "var(--color-brand-600)" }} />
              <TextLink>{t("location")}</TextLink>
            </ListItem>
          </List>
        </Column>

        <Column>
          <Title>{t("newsletter")}</Title>
          <DescriptionText>{t("newsletterDesc")}</DescriptionText>
        </Column>
      </FooterGrid>

      <Divider />

      <BottomSection>
        <span>© 2026 CarePoint. {t("allRightsReserved")}</span>
        <BottomLinks>
          <FooterLink to="/privacy" style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <Shield style={{ width: "1.4rem", height: "1.4rem" }} />
            {t("privacyPolicy")}
          </FooterLink>
          <FooterLink to="/terms" style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <Briefcase style={{ width: "1.4rem", height: "1.4rem" }} />
            {t("termsOfUse")}
          </FooterLink>
        </BottomLinks>
      </BottomSection>
    </FooterContainer>
  );
}
