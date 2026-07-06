import styled, { keyframes } from "styled-components";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlineClock,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  direction: rtl;
  background: var(--color-grey-0);
  min-height: 100vh;
`;

const HeroBanner = styled.section`
  background: linear-gradient(
    135deg,
    var(--color-brand-600) 0%,
    var(--color-brand-800) 100%
  );
  padding: 90px 48px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -60px;
    right: -60px;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.06);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -80px;
    left: -40px;
    width: 240px;
    height: 240px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.05);
  }

  @media (max-width: 768px) {
    padding: 60px 24px 50px;
  }
`;

const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.15);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.25);
  padding: 8px 20px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 24px;
  animation: ${fadeUp} 0.6s ease both;
`;

const HeroTitle = styled.h1`
  color: white;
  font-size: 54px;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 20px;
  animation: ${fadeUp} 0.7s ease both;

  && {
    text-align: center;
  }

  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

const HeroSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 18px;
  line-height: 1.8;
  max-width: 580px;
  margin: 0 auto;
  animation: ${fadeUp} 0.8s ease both;

  && {
    text-align: center;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 48px;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const InfoSection = styled.section`
  padding: 80px 0 0;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 80px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const InfoCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 24px;
  padding: 32px 24px;
  text-align: center;
  box-shadow: var(--shadow-sm);
  transition: 0.3s;
  animation: ${fadeUp} 0.6s ease both;
  animation-delay: ${({ delay }) => delay || 0}s;

  &:hover {
    transform: translateY(-6px);
    box-shadow: var(--shadow-md);
    border-color: var(--color-brand-200);
  }
`;

const InfoIconWrap = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 20px;
  background: var(--color-brand-50);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;

  svg {
    width: 28px;
    height: 28px;
    color: var(--color-brand-600);
  }
`;

const InfoLabel = styled.p`
  font-size: 13px;
  font-weight: 600;
  color: var(--color-brand-600);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`;

const InfoValue = styled.p`
  font-size: 16px;
  font-weight: 700;
  color: var(--color-grey-900);
  margin-bottom: 4px;
`;

const InfoSub = styled.p`
  font-size: 14px;
  color: var(--color-grey-500);
`;

const MainSection = styled.section`
  padding: 0 0 100px;
`;

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const FormCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 32px;
  padding: 48px 40px;
  box-shadow: var(--shadow-md);

  @media (max-width: 576px) {
    padding: 32px 24px;
  }
`;

const FormTitle = styled.h2`
  font-size: 28px;
  font-weight: 800;
  color: var(--color-grey-900);
  margin-bottom: 8px;
`;

const FormSubtitle = styled.p`
  font-size: 15px;
  color: var(--color-grey-500);
  margin-bottom: 32px;
  line-height: 1.6;
`;

const FieldGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  font-size: 15px;
  color: var(--color-grey-900);
  background: var(--color-grey-50);
  transition: 0.2s;

  &:focus {
    outline: none;
    border-color: var(--color-brand-500);
    background: var(--color-grey-0);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  &::placeholder {
    color: var(--color-grey-400);
  }
`;

const StyledTextarea = styled.textarea`
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  font-size: 15px;
  color: var(--color-grey-900);
  background: var(--color-grey-50);
  min-height: 130px;
  resize: vertical;
  font-family: inherit;
  transition: 0.2s;

  &:focus {
    outline: none;
    border-color: var(--color-brand-500);
    background: var(--color-grey-0);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  &::placeholder {
    color: var(--color-grey-400);
  }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 16px;
  background: var(--color-brand-600);
  color: white;
  border: none;
  border-radius: 14px;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 8px;

  &:hover {
    background: var(--color-brand-700);
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(79, 70, 229, 0.3);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const SuccessMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--color-green-100);
  color: var(--color-green-700);
  border-radius: 14px;
  padding: 18px 22px;
  font-size: 15px;
  font-weight: 600;
  margin-top: 16px;

  svg {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
  }
`;

const InfoSidePanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const SideTitle = styled.h2`
  font-size: 30px;
  font-weight: 800;
  color: var(--color-grey-900);
  margin-bottom: 6px;
`;

const SideSubtitle = styled.p`
  font-size: 16px;
  color: var(--color-grey-500);
  line-height: 1.7;
  margin-bottom: 16px;
`;

const DetailCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 18px;
  background: var(--color-grey-50);
  border: 1px solid var(--color-grey-200);
  border-radius: 20px;
  padding: 24px 22px;
  transition: 0.3s;

  &:hover {
    border-color: var(--color-brand-200);
    background: var(--color-brand-50);
  }
`;

const DetailIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 14px;
  background: var(--color-brand-100);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 22px;
    height: 22px;
    color: var(--color-brand-600);
  }
`;

const DetailContent = styled.div``;

const DetailTitle = styled.p`
  font-size: 15px;
  font-weight: 700;
  color: var(--color-grey-900);
  margin-bottom: 4px;
`;

const DetailText = styled.p`
  font-size: 14px;
  color: var(--color-grey-500);
  line-height: 1.6;
`;

const MapPlaceholder = styled.div`
  background: linear-gradient(135deg, var(--color-brand-50), var(--color-brand-100));
  border: 1px solid var(--color-brand-200);
  border-radius: 24px;
  height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: var(--color-brand-600);
  font-size: 15px;
  font-weight: 600;
  margin-top: 8px;
`;

function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Page>
      <HeroBanner>
        <HeroBadge>{t("contactHeroBadge")}</HeroBadge>
        <HeroTitle>{t("contactHeroTitle2")}</HeroTitle>
        <HeroSubtitle>{t("contactHeroSubtitle")}</HeroSubtitle>
      </HeroBanner>

      <Container>
        <InfoSection>
          <InfoGrid>
            <InfoCard delay={0.1}>
              <InfoIconWrap><HiOutlinePhone /></InfoIconWrap>
              <InfoLabel>{t("callUs")}</InfoLabel>
              <InfoValue>+966 50 000 0000</InfoValue>
              <InfoSub>{t("available247")}</InfoSub>
            </InfoCard>

            <InfoCard delay={0.2}>
              <InfoIconWrap><HiOutlineEnvelope /></InfoIconWrap>
              <InfoLabel>{t("emailUs")}</InfoLabel>
              <InfoValue>support@3inaya.sa</InfoValue>
              <InfoSub>{t("replyIn2Hours")}</InfoSub>
            </InfoCard>

            <InfoCard delay={0.3}>
              <InfoIconWrap><HiOutlineMapPin /></InfoIconWrap>
              <InfoLabel>{t("locationLabel")}</InfoLabel>
              <InfoValue>الرياض، المملكة العربية السعودية</InfoValue>
              <InfoSub>طريق الملك فهد</InfoSub>
            </InfoCard>

            <InfoCard delay={0.4}>
              <InfoIconWrap><HiOutlineClock /></InfoIconWrap>
              <InfoLabel>{t("workingHours")}</InfoLabel>
              <InfoValue>{t("workingDays")}</InfoValue>
              <InfoSub>{t("workingHoursTime")}</InfoSub>
            </InfoCard>
          </InfoGrid>
        </InfoSection>

        <MainSection>
          <TwoCol>
            <FormCard>
              <FormTitle>{t("sendMessage")}</FormTitle>
              <FormSubtitle>{t("contactFormDesc")}</FormSubtitle>

              {!sent ? (
                <form onSubmit={handleSubmit}>
                  <FieldGroup>
                    <Field>
                      <Label>{t("fullName")}</Label>
                      <StyledInput
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder={t("enterNamePlaceholder")}
                        required
                      />
                    </Field>
                    <Field>
                      <Label>{t("emailLabel")}</Label>
                      <StyledInput
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="example@mail.com"
                        required
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <Label>{t("phoneLabel")}</Label>
                      <StyledInput
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+966 5X XXX XXXX"
                      />
                    </Field>
                    <Field>
                      <Label>{t("subjectLabel")}</Label>
                      <StyledInput
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder={t("subjectPlaceholder")}
                        required
                      />
                    </Field>
                  </FieldGroup>

                  <Field>
                    <Label>{t("message")}</Label>
                    <StyledTextarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t("messagePlaceholder")}
                      required
                    />
                  </Field>

                  <SubmitBtn type="submit">{t("sendMessageBtn")} ←</SubmitBtn>
                </form>
              ) : (
                <SuccessMessage>
                  <HiOutlineCheckCircle />
                  {t("messageSentFull")}
                </SuccessMessage>
              )}
            </FormCard>

            <InfoSidePanel>
              <div>
                <SideTitle>{t("contactInfoTitle")}</SideTitle>
                <SideSubtitle>{t("contactInfoDesc")}</SideSubtitle>
              </div>

              <DetailCard>
                <DetailIcon><HiOutlinePhone /></DetailIcon>
                <DetailContent>
                  <DetailTitle>{t("phoneSupport")}</DetailTitle>
                  <DetailText>+966 50 000 0000<br />+966 11 000 0000 (مكتب)</DetailText>
                </DetailContent>
              </DetailCard>

              <DetailCard>
                <DetailIcon><HiOutlineEnvelope /></DetailIcon>
                <DetailContent>
                  <DetailTitle>{t("emailUs")}</DetailTitle>
                  <DetailText>support@3inaya.sa<br />info@3inaya.sa</DetailText>
                </DetailContent>
              </DetailCard>

              <DetailCard>
                <DetailIcon><HiOutlineMapPin /></DetailIcon>
                <DetailContent>
                  <DetailTitle>{t("companyHQ")}</DetailTitle>
                  <DetailText>طريق الملك فهد، حي العليا<br />الرياض 12345، المملكة العربية السعودية</DetailText>
                </DetailContent>
              </DetailCard>

              <MapPlaceholder>
                <HiOutlineMapPin style={{ width: 32, height: 32 }} />
                <span>الرياض، المملكة العربية السعودية</span>
              </MapPlaceholder>
            </InfoSidePanel>
          </TwoCol>
        </MainSection>
      </Container>
    </Page>
  );
}

export default Contact;
