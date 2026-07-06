import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { useTranslation } from "react-i18next";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const floatAnim = keyframes`
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-14px); }
`;

const pulseDot = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50%       { transform: scale(1.4); opacity: 0.6; }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
`;

const Section = styled.main`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--color-grey-0);
`;

const GradientBg = styled.div`
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,.13) 0%, transparent 60%),
    radial-gradient(ellipse 50% 40% at 85% 85%, rgba(79,70,229,.09) 0%, transparent 50%);
  pointer-events: none;
`;

const GridPattern = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(99,102,241,.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(99,102,241,.045) 1px, transparent 1px);
  background-size: 64px 64px;
  pointer-events: none;
`;

const Orb1 = styled.div`
  position: absolute;
  top: -120px;
  right: -80px;
  width: 480px;
  height: 480px;
  background: radial-gradient(circle, rgba(99,102,241,.18) 0%, transparent 70%);
  border-radius: 50%;
  filter: blur(50px);
  animation: ${floatAnim} 9s ease-in-out infinite;
  pointer-events: none;
`;

const Orb2 = styled.div`
  position: absolute;
  bottom: -60px;
  left: 5%;
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, rgba(79,70,229,.12) 0%, transparent 70%);
  border-radius: 50%;
  filter: blur(70px);
  animation: ${floatAnim} 11s ease-in-out infinite reverse;
  pointer-events: none;
`;

const Container = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 80px 32px;
  position: relative;
  z-index: 10;

  @media (max-width: 768px) {
    padding: 60px 20px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 56px;
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 80px;
  }
`;

const Left = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  animation: ${fadeUp} 0.75s ease-out both;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 20px;
  border-radius: 100px;
  background: rgba(99,102,241,.08);
  border: 1px solid rgba(99,102,241,.22);
  color: var(--color-brand-600);
  font-weight: 700;
  font-size: 14px;
  width: fit-content;
  letter-spacing: 0.01em;
`;

const LiveDot = styled.span`
  width: 8px;
  height: 8px;
  background: #22c55e;
  border-radius: 50%;
  animation: ${pulseDot} 2s ease-in-out infinite;
  flex-shrink: 0;
`;

const Title = styled.h1`
  font-size: clamp(36px, 4.5vw, 64px);
  font-weight: 900;
  line-height: 1.1;
  color: var(--color-grey-900);
  letter-spacing: -0.025em;
`;

const GradientText = styled.span`
  background: linear-gradient(135deg, var(--color-brand-600) 0%, #818cf8 45%, var(--color-brand-700) 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${shimmer} 3.5s linear infinite;
`;

const Desc = styled.p`
  font-size: 17px;
  line-height: 1.75;
  color: var(--color-grey-500);
  max-width: 500px;
`;

const SearchCard = styled.form`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 20px;
  padding: 10px;
  box-shadow: 0 8px 40px rgba(99,102,241,.1), 0 1px 4px rgba(0,0,0,.04);
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

const SearchField = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--color-grey-50);
  border-radius: 12px;
  padding: 11px 16px;
  border: 1.5px solid transparent;
  transition: border-color 0.2s;

  &:focus-within {
    border-color: var(--color-brand-300, rgba(99,102,241,.4));
    background: var(--color-grey-0);
  }

  svg {
    color: var(--color-grey-400);
    flex-shrink: 0;
    width: 16px;
    height: 16px;
  }

  input {
    border: none;
    background: transparent;
    flex: 1;
    font-size: 14px;
    font-family: inherit;
    color: var(--color-grey-800);
    outline: none;
    text-align: right;
    direction: rtl;

    &::placeholder { color: var(--color-grey-400); }
  }
`;

const SearchBtn = styled.button`
  padding: 12px 28px;
  background: linear-gradient(135deg, var(--color-brand-600), var(--color-brand-700));
  color: white;
  border-radius: 12px;
  border: none;
  font-size: 15px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;
  box-shadow: 0 4px 16px rgba(99,102,241,.38);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(99,102,241,.5);
  }
`;

const ActionRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
`;

const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  background: var(--color-brand-600);
  color: white;
  border-radius: 14px;
  border: none;
  font-size: 15px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.22s;
  box-shadow: 0 4px 16px rgba(99,102,241,.35);

  &:hover {
    background: var(--color-brand-700);
    transform: translateY(-2px);
    box-shadow: 0 10px 28px rgba(99,102,241,.45);
  }
`;

const SecondaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 14px;
  background: transparent;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  font-family: inherit;
  color: var(--color-grey-600);
  transition: all 0.2s;

  &:hover {
    border-color: var(--color-brand-400, rgba(99,102,241,.5));
    color: var(--color-brand-600);
    background: rgba(99,102,241,.04);
  }
`;

const TrustRow = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
  padding-top: 4px;
`;

const TrustItem = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-grey-500);
`;

const TrustIcon = styled.span`
  font-size: 14px;
`;

const Right = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${fadeUp} 0.75s ease-out 0.18s both;
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 500px;
`;

const MainImage = styled.img`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;
  border-radius: 28px;
  box-shadow:
    0 40px 100px rgba(99,102,241,.2),
    0 8px 24px rgba(0,0,0,.12);
  display: block;
`;

const FloatCard = styled.div`
  position: absolute;
  background: var(--color-grey-0);
  border-radius: 18px;
  padding: 14px 20px;
  box-shadow: 0 12px 40px rgba(0,0,0,.13), 0 1px 4px rgba(0,0,0,.06);
  display: flex;
  align-items: center;
  gap: 14px;
  border: 1px solid rgba(255,255,255,.9);
  white-space: nowrap;
  animation: ${floatAnim} ${(p) => p.$dur || "7s"} ease-in-out infinite
    ${(p) => p.$delay || "0s"};
`;

const StatNum = styled.div`
  font-size: 20px;
  font-weight: 900;
  color: var(--color-grey-900);
  line-height: 1.1;
`;

const StatLabel = styled.div`
  font-size: 12px;
  color: var(--color-grey-400);
  font-weight: 500;
  margin-top: 2px;
`;

const IconCircle = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: ${(p) => p.$bg};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
`;

function Hero() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("search", query.trim());
    if (city.trim()) params.set("city", city.trim());
    navigate(`/allclinics?${params.toString()}`);
  }

  return (
    <Section>
      <GradientBg />
      <GridPattern />
      <Orb1 />
      <Orb2 />

      <Container>
        <Grid>
          <Left>
            <Badge>
              <LiveDot />
              {t("smartHealthBadge")}
            </Badge>

            <Title>
              {t("heroTitle1")} <br />
              <GradientText>{t("heroTitle2")}</GradientText>
              <br />
              {t("heroTitle3")}
            </Title>

            <Desc>{t("heroDesc")}</Desc>

            <SearchCard onSubmit={handleSearch}>
              <SearchField>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  placeholder={t("searchPlaceholder")}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </SearchField>
              <SearchField>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <input
                  type="text"
                  placeholder={t("cityPlaceholder")}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </SearchField>
              <SearchBtn type="submit">{t("search")}</SearchBtn>
            </SearchCard>

            <ActionRow>
              <PrimaryBtn onClick={() => navigate("/allclinics")}>
                {t("browseClinics")}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </PrimaryBtn>
              <SecondaryBtn onClick={() => navigate("/contact")}>
                {t("talkToAdvisor")}
              </SecondaryBtn>
            </ActionRow>

            <TrustRow>
              <TrustItem><TrustIcon>⭐</TrustIcon>{t("trustedDoctors")}</TrustItem>
              <TrustItem><TrustIcon>📅</TrustIcon>{t("successfulBookings")}</TrustItem>
              <TrustItem><TrustIcon>🔒</TrustIcon>{t("secureBookings")}</TrustItem>
            </TrustRow>
          </Left>

          <Right>
            <ImageWrapper>
              <MainImage src="hero.png" alt="ClinicEase" />

              <FloatCard style={{ top: "-18px", right: "-18px" }} $dur="7s" $delay="0s">
                <IconCircle $bg="rgba(99,102,241,0.1)">👨‍⚕️</IconCircle>
                <div>
                  <StatNum>+500</StatNum>
                  <StatLabel>{t("specialistDoctor")}</StatLabel>
                </div>
              </FloatCard>

              <FloatCard style={{ bottom: "50px", left: "-22px" }} $dur="6s" $delay="1.5s">
                <IconCircle $bg="rgba(34,197,94,0.12)">📅</IconCircle>
                <div>
                  <StatNum>+10K</StatNum>
                  <StatLabel>{t("successfulBooking")}</StatLabel>
                </div>
              </FloatCard>

              <FloatCard style={{ bottom: "-14px", right: "48px" }} $dur="8s" $delay="0.8s">
                <IconCircle $bg="rgba(251,191,36,0.15)">⭐</IconCircle>
                <div>
                  <StatNum>4.9</StatNum>
                  <StatLabel>{t("avgRating")}</StatLabel>
                </div>
              </FloatCard>
            </ImageWrapper>
          </Right>
        </Grid>
      </Container>
    </Section>
  );
}

export default Hero;
