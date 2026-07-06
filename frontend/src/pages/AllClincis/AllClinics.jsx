import styled, { keyframes } from "styled-components";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import useClinics from "../../features/clinics/useClinics";
import FilterPanel from "./components/FilterPanel";
import ClinicCard from "./components/ClinicCard";
import Spinner from "../../ui/Spinner";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const PageWrapper = styled.div`
  min-height: 100vh;
  background: var(--color-grey-50);
`;

const PageHero = styled.div`
  background: linear-gradient(135deg, var(--color-brand-700) 0%, var(--color-brand-900, #312e81) 100%);
  padding: 56px 32px;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
    background-size: 44px 44px;
  }

  &::after {
    content: "";
    position: absolute;
    top: -80px;
    right: -80px;
    width: 360px;
    height: 360px;
    background: radial-gradient(circle, rgba(255,255,255,.06) 0%, transparent 70%);
    border-radius: 50%;
  }
`;

const HeroInner = styled.div`
  max-width: 1450px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  [dir="rtl"] & {
    align-items: center;
    text-align: center;
  }
`;

const HeroTitle = styled.h1`
  font-size: clamp(26px, 3.5vw, 44px);
  font-weight: 800;
  color: white;
  margin-bottom: 10px;
  letter-spacing: -0.02em;
`;

const HeroSub = styled.p`
  font-size: 16px;
  color: rgba(255,255,255,.72);
  max-width: 560px;
  line-height: 1.65;
  text-align: center;
`;

const HeroBadges = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 24px;
  flex-wrap: wrap;
  justify-content: flex-end;

  [dir="rtl"] & {
    justify-content: center;
  }
`;

const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(255,255,255,.12);
  border: 1px solid rgba(255,255,255,.22);
  backdrop-filter: blur(4px);
  border-radius: 100px;
  padding: 7px 18px;
  color: white;
  font-size: 13px;
  font-weight: 600;
`;

const MainContentArea = styled.main`
  max-width: 1450px;
  padding: 28px 20px 64px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  animation: ${fadeIn} 0.45s ease-out;

  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 640px)  { grid-template-columns: 1fr; }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 80px 20px;
  text-align: center;
  background: var(--color-grey-0);
  border-radius: 20px;
  border: 1px solid var(--color-slate-100);
`;

const EmptyIcon = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: var(--color-brand-50);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
`;

const EmptyTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: var(--color-slate-700);
  margin: 0;
`;

const EmptyText = styled.p`
  font-size: 14px;
  color: var(--color-slate-500);
  margin: 0;
`;

function AllClinics() {
  const { t } = useTranslation();
  const { clinics, isLoading, total } = useClinics();
  const [searchParams] = useSearchParams();

  const showAvailable = searchParams.get("available") === "1";
  const filtered = showAvailable
    ? clinics.filter((c) => c.isAvailable === true)
    : clinics;

  return (
    <PageWrapper>
      <PageHero>
        <HeroInner>
          <HeroTitle>{t("allClinicsHeroTitle")}</HeroTitle>
          <HeroSub>{t("allClinicsHeroSub")}</HeroSub>
          <HeroBadges>
            <HeroBadge>🏥 {t("clinicsAvailableBadge", { count: total || clinics.length })}</HeroBadge>
            <HeroBadge>{t("trustedRatingsBadge")}</HeroBadge>
            <HeroBadge>{t("instantBookingBadge")}</HeroBadge>
          </HeroBadges>
        </HeroInner>
      </PageHero>

      <MainContentArea>
        <FilterPanel totalCount={filtered.length} />

        {isLoading && <Spinner />}

        {!isLoading && filtered.length === 0 && (
          <EmptyState>
            <EmptyIcon>🔍</EmptyIcon>
            <EmptyTitle>{t("noResults")}</EmptyTitle>
            <EmptyText>{t("noResultsTip")}</EmptyText>
          </EmptyState>
        )}

        {!isLoading && filtered.length > 0 && (
          <CardsGrid>
            {filtered.map((clinic) => (
              <ClinicCard clinic={clinic} key={clinic.id} />
            ))}
          </CardsGrid>
        )}
      </MainContentArea>
    </PageWrapper>
  );
}

export default AllClinics;
