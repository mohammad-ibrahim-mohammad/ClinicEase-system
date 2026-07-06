import styled from "styled-components";
import {
  LuCircleHelp as HelpCircle,
  LuChevronDown as ChevronDown,
  LuChevronUp as ChevronUp,
} from "react-icons/lu";
import { useState } from "react";
import { useLanguage } from "../../../context/LanguageContext";

const FAQSection = styled.section`
  max-width: 900px;
  margin: 6rem auto;
  padding: 0 2rem;
  margin-bottom: 9.6rem;
`;

const HeaderBlock = styled.div`
  text-align: center;
  margin-bottom: 4rem;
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
  font-size: 3.2rem;
  color: var(--text-title);
  font-weight: 850;
  margin: 0;
  letter-spacing: -0.02em;
  transition: color 0.2s;
`;

const FAQList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FAQItemWrapper = styled.div`
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  overflow: hidden;
  transition: all 0.25s ease;
  box-shadow: var(--shadow-sm);

  &:hover {
    border-color: var(--color-brand-500);
    box-shadow: 0 8px 16px -4px rgba(99, 102, 241, 0.1);
  }
`;

const FAQHeaderButton = styled.button`
  width: 100%;
  background: none;
  border: none;
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.2rem;
  cursor: pointer;
  color: var(--text-title);
  transition: color 0.2s;

  span {
    font-size: 1.6rem;
    font-weight: 700;
    text-align: start;
  }
`;

const IconWrapper = styled.div`
  color: var(--color-brand-600);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 2.2rem;
    height: 2.2rem;
  }
`;

const FAQAnswer = styled.div`
  padding: 2rem;
  color: var(--text-secondary);
  font-size: 1.45rem;
  line-height: 1.6;
  border-top: 1px dashed var(--border-color);
  transition: color 0.2s;
`;

const CONTENT = {
  ar: {
    badge: "❓ الأسئلة الشائعة",
    title: "كل ما تحتاج معرفته",
    items: [
      {
        q: "كيف يمكنني حجز موعد طبي؟",
        a: "يمكنك بسهولة البحث عن الطبيب أو العيادة المناسبة، ثم اختيار الموعد المتاح وتأكيد الحجز خلال ثوانٍ.",
      },
      {
        q: "هل يمكنني إلغاء أو تعديل الموعد؟",
        a: "نعم، يمكنك تعديل أو إلغاء موعدك بسهولة من خلال صفحة الحجوزات قبل موعد الزيارة بوقت كافٍ.",
      },
    ],
  },
  en: {
    badge: "❓ Frequently Asked Questions",
    title: "Everything You Need to Know",
    items: [
      {
        q: "How can I book a medical appointment?",
        a: "You can easily search for the right doctor or clinic, then choose an available time and confirm your booking in seconds.",
      },
      {
        q: "Can I cancel or modify my appointment?",
        a: "Yes, you can easily modify or cancel your appointment from the bookings page with sufficient notice before your visit.",
      },
    ],
  },
};

export default function FAQ() {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);
  const c = CONTENT[language] || CONTENT.en;

  return (
    <FAQSection>
      <HeaderBlock>
        <Badge>{c.badge}</Badge>
        <Title>{c.title}</Title>
      </HeaderBlock>

      <FAQList>
        {c.items.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <FAQItemWrapper key={i}>
              <FAQHeaderButton onClick={() => setOpenIndex(isOpen ? -1 : i)}>
                <div style={{ display: "flex", alignItems: "center", gap: "1.2rem" }}>
                  <IconWrapper><HelpCircle /></IconWrapper>
                  <span>{item.q}</span>
                </div>
                {isOpen
                  ? <ChevronUp style={{ color: "var(--color-brand-600)" }} />
                  : <ChevronDown style={{ color: "var(--color-slate-400)" }} />
                }
              </FAQHeaderButton>
              {isOpen && <FAQAnswer>{item.a}</FAQAnswer>}
            </FAQItemWrapper>
          );
        })}
      </FAQList>
    </FAQSection>
  );
}
