import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../../context/LanguageContext";

const CallToAction = styled.section`
  max-width: 1200px;
  margin: 6rem auto;
  padding: 0 2rem;
  margin-bottom: 9.6rem;
`;

const CTABox = styled.div`
  background: linear-gradient(
    135deg,
    var(--color-brand-800) 0%,
    var(--color-brand-700) 50%,
    var(--color-brand-600) 100%
  );
  color: var(--color-grey-0);
  border-radius: 1.2rem;
  padding: 5rem 4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 3rem;
  box-shadow: 0 12px 35px -10px rgba(99, 102, 241, 0.35);

  h3 {
    font-size: 2.6rem;
    font-weight: 800;
    letter-spacing: -0.01em;
    margin: 0 0 1rem 0;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  p {
    color: var(--color-brand-100);
    font-size: 1.5rem;
    margin: 0;
    max-width: 600px;
    line-height: 1.6;
  }

  button {
    background-color: var(--color-grey-0);
    color: var(--color-brand-700);
    border: none;
    font-weight: 800;
    font-size: 1.5rem;
    padding: 1.2rem 2.5rem;
    border-radius: 0.8rem;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);

    &:hover {
      background-color: var(--color-brand-50);
      transform: translateY(-2px);
    }
  }

  @media (max-width: 868px) {
    flex-direction: column;
    text-align: center;
    padding: 4rem 2rem;

    button {
      width: 100%;
    }
  }
`;

export default function CTA({ onExploreButtonClick }) {
  const { language } = useLanguage();

  const content = {
    ar: {
      title: "ابدأ رحلتك الصحية الآن",
      desc: "اكتشف أفضل الأطباء والعيادات القريبة منك واحجز موعدك خلال دقائق بسهولة وأمان.",
      btn: "استكشف العيادات",
    },
    en: {
      title: "Start Your Health Journey Now",
      desc: "Discover the best doctors and clinics near you and book your appointment in minutes, easily and securely.",
      btn: "Explore Clinics",
    },
  };

  const c = content[language] || content.en;

  return (
    <CallToAction>
      <CTABox>
        <div>
          <h3>{c.title}</h3>
          <p>{c.desc}</p>
        </div>
        <button onClick={onExploreButtonClick}>{c.btn}</button>
      </CTABox>
    </CallToAction>
  );
}
