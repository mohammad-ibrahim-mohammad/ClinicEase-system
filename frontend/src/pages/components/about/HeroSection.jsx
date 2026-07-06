import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  HiOutlineHeart,
  HiOutlineShieldCheck,
  HiOutlineUsers,
  HiOutlineStar,
  HiOutlineCheckBadge,
  HiOutlineLightBulb,
  HiOutlineTrophy,
} from "react-icons/hi2";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const floatUpDown = keyframes`
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-10px); }
`;

/* ── HERO ────────────────────────────────────────────── */
const HeroSection = styled.section`
  background: linear-gradient(135deg, var(--color-brand-700) 0%, var(--color-brand-900) 100%);
  padding: 100px 48px 90px;
  text-align: center;
  position: relative;
  overflow: hidden;
  direction: rtl;

  &::before {
    content: "";
    position: absolute;
    top: -80px; right: -80px;
    width: 360px; height: 360px;
    border-radius: 50%;
    background: rgba(255,255,255,0.06);
  }
  &::after {
    content: "";
    position: absolute;
    bottom: -100px; left: -60px;
    width: 280px; height: 280px;
    border-radius: 50%;
    background: rgba(255,255,255,0.04);
  }

  @media (max-width: 768px) { padding: 70px 24px 60px; }
`;

const HeroBadge = styled.div`
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(255,255,255,0.15);
  color: white;
  border: 1px solid rgba(255,255,255,0.25);
  padding: 10px 22px;
  border-radius: 999px;
  font-size: 14px; font-weight: 600;
  margin-bottom: 28px;
  animation: ${fadeUp} 0.6s ease both;
`;

const HeroTitle = styled.h1`
  color: white;
  font-size: 60px; font-weight: 900; line-height: 1.15;
  margin-bottom: 24px;
  animation: ${fadeUp} 0.7s ease both;

  && {
    text-align: center;
  }

  span { color: #a5b4fc; }

  @media (max-width: 768px) { font-size: 40px; }
  @media (max-width: 480px) { font-size: 32px; }
`;

const HeroSubtitle = styled.p`
  color: rgba(255,255,255,0.8);
  font-size: 19px; line-height: 1.8;
  max-width: 640px; margin: 0 auto 40px;
  animation: ${fadeUp} 0.8s ease both;

  && {
    text-align: center;
  }
`;

const HeroActions = styled.div`
  display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;
  animation: ${fadeUp} 0.9s ease both;
`;

const PrimaryBtn = styled(Link)`
  background: var(--color-grey-0); color: var(--color-brand-700);
  padding: 16px 36px; border-radius: 14px;
  font-size: 17px; font-weight: 700;
  text-decoration: none; transition: 0.3s;
  display: inline-flex; align-items: center; gap: 8px;

  &:hover { transform: translateY(-3px); box-shadow: 0 16px 32px rgba(0,0,0,0.2); }
`;

const SecondaryBtn = styled(Link)`
  background: rgba(255,255,255,0.12); color: white;
  border: 1px solid rgba(255,255,255,0.3);
  padding: 16px 36px; border-radius: 14px;
  font-size: 17px; font-weight: 700;
  text-decoration: none; transition: 0.3s;

  &:hover { background: rgba(255,255,255,0.2); }
`;

/* ── STATS ───────────────────────────────────────────── */
const StatsBar = styled.section`
  background: var(--color-grey-0);
  border-bottom: 1px solid var(--color-grey-200);
  direction: rtl;
`;

const StatsGrid = styled.div`
  max-width: 1100px; margin: 0 auto;
  display: grid; grid-template-columns: repeat(4,1fr);
  padding: 48px;

  @media (max-width: 768px) { grid-template-columns: repeat(2,1fr); gap: 32px; padding: 40px 24px; }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;

const StatItem = styled.div`
  text-align: center;
  animation: ${fadeUp} 0.6s ease both;
  animation-delay: ${({ delay }) => delay || 0}s;
`;

const StatNumber = styled.div`
  font-size: 48px; font-weight: 900; color: var(--color-brand-600);
  line-height: 1;
`;

const StatLabel = styled.div`
  font-size: 15px; color: var(--color-grey-500); margin-top: 8px; font-weight: 500;
`;

/* ── MISSION ─────────────────────────────────────────── */
const Section = styled.section`
  padding: 90px 48px;
  background: ${({ alt }) => alt ? "var(--color-grey-50)" : "var(--color-grey-0)"};
  direction: rtl;

  @media (max-width: 768px) { padding: 60px 24px; }
`;

const Container = styled.div`
  max-width: 1200px; margin: 0 auto;
`;

const SectionBadge = styled.div`
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--color-brand-50); color: var(--color-brand-600);
  padding: 8px 18px; border-radius: 999px;
  font-size: 13px; font-weight: 700; letter-spacing: 0.3px;
  margin-bottom: 16px;
`;

const SectionTitle = styled.h2`
  font-size: 42px; font-weight: 900; color: var(--color-grey-900);
  line-height: 1.2; margin-bottom: 18px;

  span { color: var(--color-brand-600); }

  @media (max-width: 768px) { font-size: 30px; }
`;

const SectionDesc = styled.p`
  font-size: 18px; color: var(--color-grey-500); line-height: 1.8;
  max-width: 640px;
`;

const MissionGrid = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;

  @media (max-width: 900px) { grid-template-columns: 1fr; gap: 40px; }
`;

const MissionVisual = styled.div`
  background: linear-gradient(135deg, var(--color-brand-50), var(--color-brand-100));
  border: 1px solid var(--color-brand-200);
  border-radius: 32px; padding: 48px; text-align: center;
  animation: ${floatUpDown} 6s ease-in-out infinite;
`;

const MissionEmoji = styled.div`
  font-size: 72px; margin-bottom: 20px;
`;

const MissionTagline = styled.p`
  font-size: 20px; font-weight: 700; color: var(--color-brand-700); line-height: 1.5;
`;

const CheckList = styled.ul`
  list-style: none; padding: 0; margin: 28px 0 0;
  display: flex; flex-direction: column; gap: 14px;
`;

const CheckItem = styled.li`
  display: flex; align-items: center; gap: 12px;
  font-size: 16px; color: var(--color-grey-700); font-weight: 500;

  svg { width: 22px; height: 22px; color: var(--color-brand-600); flex-shrink: 0; }
`;

/* ── VALUES ──────────────────────────────────────────── */
const ValuesGrid = styled.div`
  display: grid; grid-template-columns: repeat(3,1fr); gap: 28px; margin-top: 56px;

  @media (max-width: 900px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 576px) { grid-template-columns: 1fr; }
`;

const ValueCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 24px; padding: 36px 30px;
  box-shadow: var(--shadow-sm);
  transition: 0.35s;
  animation: ${fadeUp} 0.6s ease both;
  animation-delay: ${({ delay }) => delay || 0}s;

  &:hover {
    transform: translateY(-8px);
    border-color: var(--color-brand-200);
    box-shadow: 0 20px 40px rgba(99,102,241,0.1);
  }
`;

const ValueIcon = styled.div`
  width: 58px; height: 58px;
  border-radius: 18px;
  background: var(--color-brand-50);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 20px;
  transition: 0.35s;

  svg { width: 26px; height: 26px; color: var(--color-brand-600); }

  ${ValueCard}:hover & { background: var(--color-brand-600); svg { color: white; } transform: scale(1.1); }
`;

const ValueTitle = styled.h3`
  font-size: 20px; font-weight: 700; color: var(--color-grey-900); margin-bottom: 12px;
`;

const ValueText = styled.p`
  font-size: 15px; color: var(--color-grey-500); line-height: 1.7;
`;

/* ── TEAM ────────────────────────────────────────────── */
const TeamGrid = styled.div`
  display: grid; grid-template-columns: repeat(3,1fr); gap: 32px; margin-top: 56px;

  @media (max-width: 900px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 576px) { grid-template-columns: 1fr; }
`;

const TeamCard = styled.div`
  text-align: center;
  animation: ${fadeUp} 0.6s ease both;
  animation-delay: ${({ delay }) => delay || 0}s;
`;

const TeamAvatar = styled.div`
  width: 120px; height: 120px; border-radius: 50%;
  margin: 0 auto 20px;
  overflow: hidden;
  border: 4px solid var(--color-brand-100);
  box-shadow: 0 8px 24px rgba(99,102,241,0.15);
  transition: 0.3s;

  ${TeamCard}:hover & { border-color: var(--color-brand-500); transform: scale(1.05); }

  img { width: 100%; height: 100%; object-fit: cover; }
`;

const TeamName = styled.h3`
  font-size: 19px; font-weight: 700; color: var(--color-grey-900); margin-bottom: 4px;
`;

const TeamRole = styled.p`
  font-size: 14px; color: var(--color-brand-600); font-weight: 600; margin-bottom: 8px;
`;

const TeamBio = styled.p`
  font-size: 14px; color: var(--color-grey-500); line-height: 1.6;
`;

/* ── CTA ─────────────────────────────────────────────── */
const CTASection = styled.section`
  background: linear-gradient(135deg, var(--color-brand-600), var(--color-brand-800));
  padding: 90px 48px; text-align: center; direction: rtl;
  position: relative; overflow: hidden;

  &::before {
    content: ""; position: absolute; top: -60px; right: -60px;
    width: 240px; height: 240px; border-radius: 50%;
    background: rgba(255,255,255,0.06);
  }

  @media (max-width: 768px) { padding: 60px 24px; }
`;

const CTATitle = styled.h2`
  color: white; font-size: 44px; font-weight: 900; margin-bottom: 16px;
  @media (max-width: 768px) { font-size: 30px; }
`;

const CTASubtitle = styled.p`
  color: rgba(255,255,255,0.8); font-size: 18px; line-height: 1.7;
  max-width: 520px; margin: 0 auto 40px;
`;

const CTABtn = styled(Link)`
  background: var(--color-grey-0); color: var(--color-brand-700);
  padding: 18px 48px; border-radius: 16px;
  font-size: 18px; font-weight: 800;
  text-decoration: none; transition: 0.3s; display: inline-block;

  &:hover { transform: translateY(-3px); box-shadow: 0 16px 36px rgba(0,0,0,0.2); }
`;

/* ── COMPONENT ───────────────────────────────────────── */
function AboutPage() {
  const { t } = useTranslation();

  const stats = [
    { number: "+5,000", label: t("statTrustedPatients") },
    { number: "+120", label: t("statSpecializedDoctors") },
    { number: "+40", label: t("statMedicalSpecialties") },
    { number: "4.9", label: t("statUserRating") },
  ];

  const values = [
    { icon: <HiOutlineHeart />, title: t("value1Title"), text: t("value1Text") },
    { icon: <HiOutlineShieldCheck />, title: t("value2Title"), text: t("value2Text") },
    { icon: <HiOutlineLightBulb />, title: t("value3Title"), text: t("value3Text") },
    { icon: <HiOutlineUsers />, title: t("value4Title"), text: t("value4Text") },
    { icon: <HiOutlineTrophy />, title: t("value5Title"), text: t("value5Text") },
    { icon: <HiOutlineStar />, title: t("value6Title"), text: t("value6Text") },
  ];

  const team = [
    {
      name: "د. أحمد الشمري",
      role: "المدير التنفيذي والمؤسس",
      bio: "طبيب متخصص في الطب الرقمي بخبرة تزيد عن 15 عامًا في مجال الرعاية الصحية.",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300",
    },
    {
      name: "د. سارة العمري",
      role: "رئيسة القسم الطبي",
      bio: "متخصصة في الطب الباطني وإدارة المنظومات الصحية مع شغف عميق بتطوير الخدمات.",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300",
    },
    {
      name: "م. عبدالله القحطاني",
      role: "مدير التقنية والمنتج",
      bio: "مهندس برمجيات متخصص في تقنيات الرعاية الصحية وبناء منصات طبية ذكية.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
    },
  ];

  return (
    <>
      <HeroSection>
        <HeroBadge>{t("aboutHeroBadge")}</HeroBadge>
        <HeroTitle>
          {t("aboutHeroTitle")}
        </HeroTitle>
        <HeroSubtitle>{t("aboutHeroSubtitle2")}</HeroSubtitle>
        <HeroActions>
          <PrimaryBtn to="/allclinics">{t("bookNowBtn")}</PrimaryBtn>
          <SecondaryBtn to="/contact">{t("contactUs")}</SecondaryBtn>
        </HeroActions>
      </HeroSection>

      <StatsBar>
        <StatsGrid>
          {stats.map((s, i) => (
            <StatItem key={i} delay={i * 0.1}>
              <StatNumber>{s.number}</StatNumber>
              <StatLabel>{s.label}</StatLabel>
            </StatItem>
          ))}
        </StatsGrid>
      </StatsBar>

      <Section>
        <Container>
          <MissionGrid>
            <div>
              <SectionBadge>{t("missionBadge")}</SectionBadge>
              <SectionTitle>
                {t("missionTitle2")}
              </SectionTitle>
              <SectionDesc>{t("missionDesc2")}</SectionDesc>
              <CheckList>
                <CheckItem><HiOutlineCheckBadge /> {t("missionItem1")}</CheckItem>
                <CheckItem><HiOutlineCheckBadge /> {t("missionItem2")}</CheckItem>
                <CheckItem><HiOutlineCheckBadge /> {t("missionItem3")}</CheckItem>
                <CheckItem><HiOutlineCheckBadge /> {t("missionItem4")}</CheckItem>
              </CheckList>
            </div>
            <MissionVisual>
              <MissionEmoji>🏥</MissionEmoji>
              <MissionTagline>{t("missionQuote")}</MissionTagline>
            </MissionVisual>
          </MissionGrid>
        </Container>
      </Section>

      <Section alt>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 0 }}>
            <SectionBadge>{t("valuesBadge")}</SectionBadge>
            <SectionTitle>{t("valuesTitle")}</SectionTitle>
            <SectionDesc style={{ margin: "0 auto" }}>{t("valuesDesc")}</SectionDesc>
          </div>
          <ValuesGrid>
            {values.map((v, i) => (
              <ValueCard key={i} delay={i * 0.1}>
                <ValueIcon>{v.icon}</ValueIcon>
                <ValueTitle>{v.title}</ValueTitle>
                <ValueText>{v.text}</ValueText>
              </ValueCard>
            ))}
          </ValuesGrid>
        </Container>
      </Section>

      <Section>
        <Container>
          <div style={{ textAlign: "center" }}>
            <SectionBadge>{t("teamBadge")}</SectionBadge>
            <SectionTitle>{t("teamTitle")}</SectionTitle>
            <SectionDesc style={{ margin: "0 auto" }}>{t("teamDesc")}</SectionDesc>
          </div>
          <TeamGrid>
            {team.map((member, i) => (
              <TeamCard key={i} delay={i * 0.15}>
                <TeamAvatar>
                  <img src={member.img} alt={member.name} />
                </TeamAvatar>
                <TeamName>{member.name}</TeamName>
                <TeamRole>{member.role}</TeamRole>
                <TeamBio>{member.bio}</TeamBio>
              </TeamCard>
            ))}
          </TeamGrid>
        </Container>
      </Section>

      <CTASection>
        <CTATitle>{t("ctaReadyTitle")}</CTATitle>
        <CTASubtitle>{t("ctaJoinDesc")}</CTASubtitle>
        <CTABtn to="/allclinics">{t("searchDoctorNow")}</CTABtn>
      </CTASection>
    </>
  );
}

export default AboutPage;
