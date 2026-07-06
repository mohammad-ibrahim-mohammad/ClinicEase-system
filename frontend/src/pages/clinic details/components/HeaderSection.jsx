import { FiMapPin, FiClock, FiStar, FiPhone, FiUsers } from "react-icons/fi";
import { HiOutlineCurrencyDollar, HiOutlineChatBubbleLeftRight } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import useUser from "../../../features/authentication/useUser";
import toast from "react-hot-toast";
import "./HeaderSection.css";

const ChatBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  margin-top: 2.8rem;
  padding: 1.4rem 2.8rem;
  background: var(--color-brand-600);
  color: #fff;
  border: none;
  border-radius: 14px;
  font-size: 1.6rem;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;
  font-family: inherit;

  svg { font-size: 2rem; }

  &:hover:not(:disabled) {
    background: var(--color-brand-700);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(79, 70, 229, 0.35);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

function HeaderSection({ clinic }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useUser();

  function handleChat() {
    if (!isAuthenticated) {
      toast.error(t("mustLoginFirst"));
      navigate("/login");
      return;
    }
    if (user?.role !== "user") {
      toast.error(t("featurePatientsOnly"));
      return;
    }
    navigate("/dashboard/chat");
  }

  return (
    <section dir="rtl">
      <div className="tag-row">
        <span className="tag">{clinic?.specialization}</span>

        <div className="rating">
          <FiStar fill="currentColor" size={14} />
          <span>
            {clinic?.ratingsAverage} {t("ratingsCount", { count: clinic?.ratingsQuantity })}
          </span>
        </div>
      </div>

      <h1 className="title headline">{clinic?.name}</h1>

      <p className="desc">{clinic?.bio}</p>

      {/* INFO ROW */}
      <div className="info-row">
        <div className="info-item">
          <span className="ic">
            <FiMapPin />
          </span>
          <span>{clinic?.clinicAddress?.address}</span>
        </div>

        <div className="info-item">
          <span className="ic">
            <FiClock />
          </span>
          <span>{clinic?.isAvailable ? t("availableNow") : t("unavailable")}</span>
        </div>

        <div className="info-item">
          <span className="ic">
            <FiPhone />
          </span>
          <span>{clinic?.phone?.[0]}</span>
        </div>
      </div>

      {/* STATS */}
      <div className="clinic-stats">
        <div className="stat-card">
          <HiOutlineCurrencyDollar />
          <div>
            <h4>{t("feeLabelEgp", { fee: clinic?.consultationFee })}</h4>
            <p>{t("feeLabelHeader")}</p>
          </div>
        </div>

        <div className="stat-card">
          <FiUsers />
          <div>
            <h4>{clinic?.doctors?.length}</h4>
            <p>{t("doctorsCountLabel")}</p>
          </div>
        </div>

        <div className="stat-card">
          <FiStar />
          <div>
            <h4>{clinic?.ratingsAverage}/5</h4>
            <p>{t("ratingLabelHeader")}</p>
          </div>
        </div>
      </div>

      {/* CHAT BUTTON */}
      <ChatBtn onClick={handleChat}>
        <HiOutlineChatBubbleLeftRight />
        {t("chatDoctors")}
      </ChatBtn>
    </section>
  );
}

export default HeaderSection;
