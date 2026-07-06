import styled from "styled-components";
import { useLanguage } from "../../../context/LanguageContext";

const StatsSectionBlock = styled.section`
  background: linear-gradient(
    135deg,
    var(--color-brand-800) 0%,
    var(--color-brand-700) 50%,
    var(--color-brand-600) 100%
  );
  color: var(--color-grey-0);
  padding: 5rem 2rem;
  box-shadow: inset 0 4px 12px rgba(0, 0, 0, 0.15);
  margin-bottom: 9.6rem;
`;

const StatsGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 3rem;
  text-align: center;
`;

const StatItem = styled.div`
  h2 {
    font-size: 3.8rem;
    font-weight: 850;
    margin: 0 0 0.5rem 0;
    letter-spacing: -0.02em;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  p {
    margin: 0;
    font-size: 1.5rem;
    color: var(--color-brand-100);
    font-weight: 600;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }
`;

const STATS = {
  ar: [
    { value: "14k+",  label: "مريض تم خدمته" },
    { value: "45+",   label: "عيادة ومركز طبي" },
    { value: "160+",  label: "طبيب متخصص" },
    { value: "99.4%", label: "نسبة رضا المرضى" },
  ],
  en: [
    { value: "14k+",  label: "Patients Served" },
    { value: "45+",   label: "Clinics & Medical Centers" },
    { value: "160+",  label: "Specialist Doctors" },
    { value: "99.4%", label: "Patient Satisfaction" },
  ],
};

export default function Stats() {
  const { language } = useLanguage();
  const stats = STATS[language] || STATS.en;

  return (
    <StatsSectionBlock>
      <StatsGrid>
        {stats.map((s, i) => (
          <StatItem key={i}>
            <h2>{s.value}</h2>
            <p>{s.label}</p>
          </StatItem>
        ))}
      </StatsGrid>
    </StatsSectionBlock>
  );
}
