import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../../context/LanguageContext";

const Section = styled.section`
  padding: 96px 0;
  background: var(--color-grey-0);
`;
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const Card = styled.div`
  background: var(--color-grey-0);
  padding: 32px;
  border-radius: 24px;
  border: 1px solid var(--color-grey-200);
  transition: all 0.3s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

  &:hover {
    border-color: var(--color-brand-600);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
    transform: translateY(-4px);
  }
`;

const IconBox = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(70, 72, 212, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-brand-600);
  margin-bottom: 24px;
  transition: transform 0.3s ease;

  ${Card}:hover & {
    transform: scale(1.1);
  }
`;

const Title = styled.h3`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 12px;
  color: var(--color-grey-900);
`;

const Desc = styled.p`
  font-size: 16px;
  color: var(--color-grey-500);
  line-height: 1.6;
`;

const FEATURES = {
  ar: [
    {
      icon: "medical_services",
      title: "تخصصات شاملة",
      desc: "نغطي أكثر من 40 تخصصاً طبياً مع نخبة من الاستشاريين العالميين.",
    },
    {
      icon: "calendar_month",
      title: "حجز فوري",
      desc: "نظام حجز ذكي يتيح لك اختيار الموعد المناسب وتأكيده في ثوانٍ معدودة.",
    },
    {
      icon: "shield_with_heart",
      title: "رعاية متميزة",
      desc: "تجربة مريض استثنائية تركز على راحتك النفسية والجسدية في كل خطوة.",
    },
  ],
  en: [
    {
      icon: "medical_services",
      title: "Comprehensive Specialties",
      desc: "We cover more than 40 medical specialties with a selection of international consultants.",
    },
    {
      icon: "calendar_month",
      title: "Instant Booking",
      desc: "A smart booking system that lets you choose the right appointment and confirm it in seconds.",
    },
    {
      icon: "shield_with_heart",
      title: "Premium Care",
      desc: "An exceptional patient experience focused on your mental and physical comfort at every step.",
    },
  ],
};

function FeaturesSection() {
  const { language } = useLanguage();
  const features = FEATURES[language] || FEATURES.en;

  return (
    <Section>
      <Container>
        <Grid>
          {features.map((f, i) => (
            <Card key={i}>
              <IconBox>
                <span className="material-symbols-outlined">{f.icon}</span>
              </IconBox>
              <Title>{f.title}</Title>
              <Desc>{f.desc}</Desc>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}

export default FeaturesSection;
