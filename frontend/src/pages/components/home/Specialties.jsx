import styled from "styled-components";
import {
  LuSmile as Smile,
  LuBaby as Baby,
  LuHeart as Heart,
  LuSparkles as Sparkles,
  LuUsers as Users,
  LuActivity as Activity,
} from "react-icons/lu";
import { useLanguage } from "../../../context/LanguageContext";

const Section = styled.section`
  max-width: 1200px;
  margin: 6rem auto;
  padding: 0 2rem;
  margin-bottom: 4.8rem;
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

const SpecialtiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
`;

const SpecialtyCard = styled.div`
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  padding: 2.5rem 1.8rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
  box-shadow: var(--shadow-sm);

  &:hover {
    transform: translateY(-5px);
    border-color: var(--color-brand-500);
    box-shadow: 0 15px 30px -10px rgba(99, 102, 241, 0.25);

    .icon-container {
      background-color: var(--color-brand-600);
      color: var(--color-grey-0);
      transform: rotate(5deg);
    }
  }
`;

const IconContainer = styled.div`
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 0.8rem;
  background-color: rgba(99, 102, 241, 0.1);
  color: var(--color-brand-600);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease-in-out;

  svg {
    width: 2.2rem;
    height: 2.2rem;
  }
`;

const SpecialtyName = styled.h3`
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--text-title);
  margin: 0;
  transition: color 0.2s;
`;

const SpecialtyDesc = styled.span`
  font-size: 1.2rem;
  color: var(--text-secondary);
  line-height: 1.4;
  transition: color 0.2s;
`;

const CONTENT = {
  ar: {
    preTitle: "🩺 التخصصات الطبية",
    title: "اختر التخصص المناسب لك",
    items: [
      { key: "Dentistry",       icon: <Smile />,    name: "طب الأسنان",       total: "12 طبيب",  desc: "علاج الأسنان، التركيبات، وتقويم الأسنان" },
      { key: "Pediatrics",      icon: <Baby />,     name: "طب الأطفال",       total: "8 أطباء",  desc: "رعاية صحية متكاملة للأطفال وحديثي الولادة" },
      { key: "Cardiology",      icon: <Heart />,    name: "أمراض القلب",      total: "6 أطباء",  desc: "تشخيص وعلاج أمراض القلب والشرايين" },
      { key: "Dermatology",     icon: <Sparkles />, name: "الأمراض الجلدية",  total: "9 أطباء",  desc: "العناية بالبشرة وعلاج الأمراض الجلدية" },
      { key: "GeneralPractice", icon: <Users />,    name: "الطب العام",        total: "15 طبيب", desc: "فحوصات عامة وتشخيص الحالات الطبية المختلفة" },
      { key: "Orthopedics",     icon: <Activity />, name: "العظام والمفاصل",  total: "7 أطباء",  desc: "علاج الكسور وآلام العظام والمفاصل" },
    ],
  },
  en: {
    preTitle: "🩺 Medical Specialties",
    title: "Choose the Right Specialty for You",
    items: [
      { key: "Dentistry",       icon: <Smile />,    name: "Dentistry",        total: "12 doctors", desc: "Dental care, prosthetics, and orthodontics" },
      { key: "Pediatrics",      icon: <Baby />,     name: "Pediatrics",       total: "8 doctors",  desc: "Comprehensive healthcare for children and newborns" },
      { key: "Cardiology",      icon: <Heart />,    name: "Cardiology",       total: "6 doctors",  desc: "Diagnosis and treatment of heart and vascular diseases" },
      { key: "Dermatology",     icon: <Sparkles />, name: "Dermatology",      total: "9 doctors",  desc: "Skin care and treatment of dermatological conditions" },
      { key: "GeneralPractice", icon: <Users />,    name: "General Practice", total: "15 doctors", desc: "General examinations and diagnosis of various medical conditions" },
      { key: "Orthopedics",     icon: <Activity />, name: "Orthopedics",      total: "7 doctors",  desc: "Treatment of fractures and bone and joint pain" },
    ],
  },
};

export default function Specialties() {
  const { language } = useLanguage();
  const c = CONTENT[language] || CONTENT.en;

  return (
    <Section>
      <SectionHeader>
        <SectionPreTitle>{c.preTitle}</SectionPreTitle>
        <SectionTitle>{c.title}</SectionTitle>
      </SectionHeader>

      <SpecialtiesGrid>
        {c.items.map((spec) => (
          <SpecialtyCard key={spec.key}>
            <IconContainer className="icon-container">
              {spec.icon}
            </IconContainer>
            <SpecialtyName>{spec.name}</SpecialtyName>
            <SpecialtyDesc>
              {spec.desc}
              <br />
              <strong>{spec.total}</strong>
            </SpecialtyDesc>
          </SpecialtyCard>
        ))}
      </SpecialtiesGrid>
    </Section>
  );
}
