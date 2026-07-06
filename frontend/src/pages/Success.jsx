import styled, { keyframes } from "styled-components";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  FiCheckCircle,
  FiArrowRight,
  FiCalendar,
  FiClock,
  FiHome,
} from "react-icons/fi";
import { useTranslation } from "react-i18next";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-brand-50), var(--color-grey-50));
`;

const Card = styled.div`
  background: var(--color-grey-0);
  padding: 4rem;
  border-radius: 24px;
  text-align: center;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.1);
  max-width: 520px;
  width: 92%;
  animation: ${fadeIn} 0.6s ease;
`;

const Title = styled.h1`
  font-size: 2.6rem;
  color: var(--color-grey-900);
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: var(--color-grey-500);
  font-size: 1.4rem;
  margin-bottom: 2rem;
`;

const Box = styled.div`
  background: var(--color-grey-50);
  border: 1px solid var(--color-grey-200);
  border-radius: 16px;
  padding: 1.5rem;
  text-align: right;
  margin-bottom: 2rem;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.4rem;

  span:first-child {
    color: var(--color-grey-500);
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  span:last-child {
    color: var(--color-grey-900);
    font-weight: 600;
  }
`;

const Button = styled.button`
  width: 100%;
  background: var(--color-brand-600);
  color: var(--color-grey-0);
  border: none;
  padding: 1.2rem 2rem;
  border-radius: 12px;
  font-size: 1.4rem;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.8rem;
  transition: 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(79, 70, 229, 0.3);
  }
`;

const Timer = styled.p`
  margin-top: 1.5rem;
  font-size: 1.3rem;
  color: var(--color-grey-500);
`;

const IconWrapper = styled.div`
  font-size: 6rem;
  color: var(--color-green-500);
  margin-bottom: 1rem;
`;

function Success() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [countdown, setCountdown] = useState(5);
  const { t } = useTranslation();

  const clinic = searchParams.get("clinic");
  const time = searchParams.get("time");

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    const timer = setTimeout(() => {
      navigate("/allclinics");
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <Wrapper>
      <Card>
        <IconWrapper>
          <FiCheckCircle />
        </IconWrapper>

        <Title>{t("paymentSuccess")}</Title>

        <Subtitle>{t("appointmentConfirmedDesc")}</Subtitle>

        <Box>
          <Row>
            <span>
              <FiCheckCircle /> {t("statusLabel")}
            </span>
            <span style={{ color: "var(--color-green-500)" }}>{t("statusConfirmed")}</span>
          </Row>

          {clinic && (
            <Row>
              <span>
                <FiHome /> {t("clinic")}
              </span>
              <span>{clinic}</span>
            </Row>
          )}

          {time && (
            <Row>
              <span>
                <FiCalendar /> {t("dateLabel")}
              </span>
              <span>{time}</span>
            </Row>
          )}

          <Row>
            <span>
              <FiClock /> {t("noteLabel")}
            </span>
            <span>{t("checkEmailForDetails")}</span>
          </Row>
        </Box>

        <Button onClick={() => navigate("/allclinics")}>
          {t("backToClinics")} <FiArrowRight />
        </Button>

        <Timer>{t("autoRedirect", { count: countdown })}</Timer>
      </Card>
    </Wrapper>
  );
}

export default Success;
