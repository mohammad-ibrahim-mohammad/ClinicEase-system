import styled from "styled-components";
import {
  LuStar as Star,
  LuMapPin as MapPin,
  LuClock as Clock,
  LuArrowRight as ArrowRight,
  LuArrowLeft as ArrowLeft,
} from "react-icons/lu";
import { useTranslation } from "react-i18next";

const Section = styled.section`
  max-width: 1200px;
  margin: 6rem auto;
  padding: 0 2rem;
  margin-bottom: 9.6rem;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionPreTitle = styled.span`
  color: var(--color-brand-600);
  font-size: 1.3rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  display: inline-block;
  margin-bottom: 0.6rem;
`;

const SectionTitle = styled.h2`
  font-size: 3.2rem;
  color: var(--text-title);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0;
  transition: color 0.2s;

  @media (max-width: 768px) {
    font-size: 2.4rem;
  }
`;

const ClinicsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 3rem;

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const ClinicCard = styled.div`
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: all 0.25s;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
    border-color: var(--color-brand-200);
    box-shadow: 0 15px 30px -8px rgba(99, 102, 241, 0.15);
  }
`;

const CardImageWrapper = styled.div`
  position: relative;
  height: 18rem;
  width: 100%;
  background-color: var(--color-slate-300);
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const CardBadge = styled.span`
  position: absolute;
  top: 1.2rem;
  left: ${(props) => (props.$isRtl ? "auto" : "1.2rem")};
  right: ${(props) => (props.$isRtl ? "1.2rem" : "auto")};
  background-color: var(--color-brand-900);
  color: var(--color-brand-100);
  font-size: 1.1rem;
  font-weight: 700;
  padding: 0.4rem 1rem;
  border-radius: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 1px solid var(--color-brand-700);
`;

const CardRating = styled.div`
  position: absolute;
  bottom: -1rem;
  right: ${(props) => (props.$isRtl ? "auto" : "1.5rem")};
  left: ${(props) => (props.$isRtl ? "1.5rem" : "auto")};
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 9999px;
  padding: 0.4rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1.2rem;
  font-weight: 750;
  color: var(--text-title);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;

  svg {
    color: var(--color-star);
    width: 1.3rem;
    height: 1.3rem;
    fill: currentColor;
  }
`;

const CardBody = styled.div`
  padding: 2.2rem 1.8rem 1.8rem 1.8rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

const CardTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--text-title);
  margin: 0;
  transition: color 0.2s;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1.3rem;
  color: var(--text-secondary);
  transition: color 0.2s;

  svg {
    color: var(--color-slate-400);
    width: 1.4rem;
    height: 1.4rem;
  }
`;

const CardFooter = styled.div`
  border-top: 1px solid var(--border-color);
  padding: 1.5rem 1.8rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: var(--card-foot-bg);
  transition:
    background-color 0.2s,
    border-color 0.2s;
`;

const CardPrice = styled.div`
  font-size: 1.2rem;
  color: var(--text-secondary);
  transition: color 0.2s;

  strong {
    display: block;
    font-size: 1.5rem;
    color: var(--text-title);
    font-weight: 750;
    transition: color 0.2s;
  }
`;

const CardButton = styled.button`
  background-color: var(--color-brand-600);
  color: var(--color-grey-0);
  border: none;
  font-size: 1.3rem;
  font-weight: 750;
  padding: 0.8rem 1.6rem;
  border-radius: 0.6rem;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.4rem;

  &:hover {
    background-color: var(--color-brand-700);
    gap: 0.6rem;
  }

  svg {
    width: 1.4rem;
    height: 1.4rem;
  }
`;

export default function FeaturedClinics({
  featuredClinics,
  onNavigateToClinic = () => {},
}) {
  const { t } = useTranslation();

  const LABELS = {
    preTitle: t("featuredClinicsLabel", { defaultValue: "🏥 Featured Clinics" }),
    title: t("bestClinics", { defaultValue: "Best Available Clinics" }),
  };

  return (
    <Section id="featured-clinics-section">
      <SectionHeader>
        <SectionPreTitle>🏥 {t("clinics")}</SectionPreTitle>
        <SectionTitle>{t("bestClinics", { defaultValue: "Best Available Clinics" })}</SectionTitle>
      </SectionHeader>

      <ClinicsGrid id="featured-clinics-grid">
        {featuredClinics.map((clinic) => (
          <ClinicCard key={clinic.id} id={`featured-clinic-${clinic.id}`}>
            <CardImageWrapper>
              <CardImage
                src={
                  clinic.imageCover
                    ? `/img/clinics/${clinic.imageCover}`
                    : "https://images.unsplash.com/photo-1631217868264-e6b90bb7e133?w=800"
                }
                alt={clinic.name}
                referrerPolicy="no-referrer"
                id={`featured-${clinic.id}-cover`}
              />

              <CardBadge>{clinic.specialization}</CardBadge>

              <CardRating>
                <Star />
                <span>
                  {clinic.ratingsAverage} ({clinic.ratingsQuantity})
                </span>
              </CardRating>
            </CardImageWrapper>

            <CardBody>
              <CardTitle>{clinic.name}</CardTitle>

              <InfoRow>
                <MapPin />
                <span>{clinic.clinicAddress?.address}</span>
              </InfoRow>

              <InfoRow>
                <Clock />
                <span>
                  {clinic.isAvailable ? t("availableNow") : t("unavailable")}
                </span>
              </InfoRow>
            </CardBody>

            <CardFooter>
              <CardPrice>
                {t("consultationFee")}
                <strong>{clinic.consultationFee} {t("currency")}</strong>
              </CardPrice>

              <CardButton
                onClick={() => onNavigateToClinic(clinic.id)}
                id={`book-btn-${clinic.id}`}
              >
                <span>{t("viewDetails")}</span>
                <ArrowLeft />
              </CardButton>
            </CardFooter>
          </ClinicCard>
        ))}
      </ClinicsGrid>
    </Section>
  );
}
