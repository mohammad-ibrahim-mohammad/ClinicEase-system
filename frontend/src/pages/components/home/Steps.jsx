import styled from "styled-components";
import {
  LuMapPin as MapPin,
  LuCalendar as Calendar,
  LuCircleCheck as CheckCircle,
} from "react-icons/lu";
import { useLanguage } from "../../../context/LanguageContext";

const StepsSection = styled.section`
  margin-bottom: 9.6rem;
  background-color: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
  padding: 6rem 2rem;
  transition: background-color 0.2s, border-color 0.2s;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const HeaderBlock = styled.div`
  text-align: center;
  margin-bottom: 5rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
`;

const Badge = styled.span`
  color: var(--color-brand-600);
  font-size: 1.3rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  display: inline-block;
  margin-bottom: 0.8rem;
`;

const Title = styled.h2`
  font-size: 3.4rem;
  color: var(--text-title);
  font-weight: 850;
  margin: 0 0 1.2rem 0;
  letter-spacing: -0.027em;
  transition: color 0.2s;

  @media (max-width: 768px) {
    font-size: 2.6rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.6rem;
  color: var(--text-secondary);
  line-height: 1.5;
  margin: 0;
  transition: color 0.2s;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3.5rem;
  position: relative;

  @media (max-width: 868px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const StepItem = styled.div`
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 1.2rem;
  padding: 3rem 2.2rem;
  position: relative;
  transition: all 0.25s ease-in-out;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  box-shadow: var(--shadow-sm);

  &:hover {
    transform: translateY(-4px);
    border-color: var(--color-brand-500);
    box-shadow: 0 12px 24px -10px rgba(99, 102, 241, 0.2);
  }
`;

const CircleIcon = styled.div`
  width: 5.5rem;
  height: 5.5rem;
  border-radius: 50%;
  background-color: rgba(99, 102, 241, 0.1);
  color: var(--color-brand-600);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 6px -1px rgba(99, 102, 241, 0.1);

  svg {
    width: 2.6rem;
    height: 2.6rem;
  }
`;

const StepTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--text-title);
  margin: 0;
  transition: color 0.2s;
`;

const StepDesc = styled.p`
  font-size: 1.4rem;
  line-height: 1.55;
  color: var(--text-secondary);
  margin: 0;
  transition: color 0.2s;
`;

const CONTENT = {
  ar: {
    badge: "🚀 خطوات بسيطة",
    title: "احجز موعدك الطبي بسهولة",
    subtitle: "ابحث عن الطبيب المناسب، اختر الموعد الذي يناسبك، ثم أكد الحجز خلال دقائق بكل سهولة وأمان.",
    steps: [
      { title: "ابحث عن الطبيب أو العيادة", desc: "استعرض أفضل الأطباء والعيادات حسب التخصص، الموقع، والتقييمات." },
      { title: "اختر الموعد المناسب",         desc: "حدد التاريخ والوقت المناسب لك واحجز موعدك بسهولة خلال ثوانٍ." },
      { title: "أكد الحجز وابدأ رحلتك العلاجية", desc: "استلم تأكيد الحجز مباشرة، واذهب إلى موعدك بكل راحة واطمئنان." },
    ],
  },
  en: {
    badge: "🚀 Simple Steps",
    title: "Book Your Medical Appointment Easily",
    subtitle: "Find the right doctor, choose a convenient time, then confirm your booking in minutes.",
    steps: [
      { title: "Find a Doctor or Clinic", desc: "Browse the best doctors and clinics by specialty, location, and ratings." },
      { title: "Choose a Convenient Time", desc: "Pick the date and time that works for you and book your appointment in seconds." },
      { title: "Confirm and Start Your Journey", desc: "Receive your booking confirmation immediately and attend your appointment with peace of mind." },
    ],
  },
};

export default function Steps() {
  const { language } = useLanguage();
  const c = CONTENT[language] || CONTENT.en;

  return (
    <StepsSection>
      <Container>
        <HeaderBlock>
          <Badge>{c.badge}</Badge>
          <Title>{c.title}</Title>
          <Subtitle>{c.subtitle}</Subtitle>
        </HeaderBlock>

        <Grid>
          {c.steps.map((step, i) => (
            <StepItem key={i}>
              <CircleIcon>
                {i === 0 ? <MapPin /> : i === 1 ? <Calendar /> : <CheckCircle />}
              </CircleIcon>
              <StepTitle>{step.title}</StepTitle>
              <StepDesc>{step.desc}</StepDesc>
            </StepItem>
          ))}
        </Grid>
      </Container>
    </StepsSection>
  );
}
