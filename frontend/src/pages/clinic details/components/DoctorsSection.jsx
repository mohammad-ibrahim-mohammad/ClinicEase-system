import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineCurrencyDollar,
  HiOutlineStar,
  HiOutlineUserGroup,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";

const StyledClinicInfo = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 8rem 0;
  background: var(--color-slate-50);
  border-radius: 28px;
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Left = styled.div`
  padding: 5rem;
  background: var(--color-slate-50);
`;

const Right = styled.div`
  padding: 5rem;
  background: var(--color-grey-0);
`;

const SectionTitle = styled.h2`
  font-size: 3rem;
  color: var(--color-brand-600);
  margin-bottom: 3rem;
`;

const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 6rem;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;

  svg {
    font-size: 2.3rem;
    color: var(--color-brand-600);
  }

  h4 {
    font-size: 1.5rem;
    margin-bottom: 0.4rem;
    color: var(--color-grey-900);
  }

  p {
    color: var(--color-grey-500);
    font-size: 1.4rem;
  }
`;

const DoctorsWrapper = styled.div`
  margin-top: 5rem;
`;

const DoctorsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const DoctorCard = styled.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  padding: 1.6rem;
  background: var(--color-grey-0);
  border-radius: 16px;
  border: 1px solid var(--color-grey-100);
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.07);
  }
`;

const DoctorImage = styled.img`
  width: 6rem;
  height: 6rem;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
`;

const Placeholder = styled.div`
  width: 6rem;
  height: 6rem;
  border-radius: 50%;
  background: var(--color-brand-600);
  color: var(--color-grey-0);
  display: grid;
  place-items: center;
  font-size: 1.8rem;
  font-weight: 700;
  flex-shrink: 0;
`;

const DoctorContent = styled.div`
  flex: 1;

  h4 {
    font-size: 1.6rem;
    color: var(--color-grey-900);
    margin-bottom: 0.3rem;
  }

  p {
    color: var(--color-grey-500);
    font-size: 1.4rem;
  }
`;

const ChatBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 1.6rem;
  border-radius: 12px;
  border: none;
  background: var(--color-brand-600);
  color: #fff;
  font-size: 1.4rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.15s;
  white-space: nowrap;
  flex-shrink: 0;

  svg {
    font-size: 1.8rem;
  }

  &:hover {
    background: var(--color-brand-700);
    transform: scale(1.03);
  }
`;

const AboutText = styled.p`
  font-size: 1.7rem;
  line-height: 2;
  color: var(--color-grey-600);
`;

function ClinicDetailsSection({ clinic }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  function handleChatWithDoctor(doctorId) {
    navigate(`/dashboard/chat?doctorId=${doctorId}`);
  }

  return (
    <StyledClinicInfo dir="rtl">
      {/* LEFT */}
      <Left>
        <SectionTitle>{t("quickInfo")}</SectionTitle>

        <InfoList>
          <InfoItem>
            <HiOutlineMapPin />
            <div>
              <h4>{t("addressLabel")}</h4>
              <p>{clinic.clinicAddress?.address}</p>
            </div>
          </InfoItem>

          <InfoItem>
            <HiOutlinePhone />
            <div>
              <h4>{t("phoneLabel")}</h4>
              <p>{clinic.phone?.[0]}</p>
            </div>
          </InfoItem>

          <InfoItem>
            <HiOutlineCurrencyDollar />
            <div>
              <h4>{t("feeLabelHeader")}</h4>
              <p>{t("feeLabelEgp", { fee: clinic.consultationFee })}</p>
            </div>
          </InfoItem>

          <InfoItem>
            <HiOutlineStar />
            <div>
              <h4>{t("ratingLabelHeader")}</h4>
              <p>
                {clinic.ratingsAverage} / 5{" "}
                {t("ratingsCount", { count: clinic.ratingsQuantity })}
              </p>
            </div>
          </InfoItem>

          <InfoItem>
            <HiOutlineUserGroup />
            <div>
              <h4>{t("specialtyLabel")}</h4>
              <p>{clinic.specialization}</p>
            </div>
          </InfoItem>
        </InfoList>

        <DoctorsWrapper>
          <SectionTitle>{t("ourDoctors")}</SectionTitle>

          <DoctorsGrid>
            {clinic.doctors?.map((doctor) => (
              <DoctorCard key={doctor._id}>
                {doctor.photo && doctor.photo !== "default.jpg" ? (
                  <DoctorImage
                    src={`http://localhost:8000/img/users/${doctor.photo}`}
                    alt={doctor.name}
                  />
                ) : (
                  <Placeholder>{doctor.name?.[0]}</Placeholder>
                )}

                <DoctorContent>
                  <h4>{doctor.name}</h4>
                  <p>{clinic.specialization}</p>
                  {doctor.phone && <p>{doctor.phone}</p>}
                </DoctorContent>

                <ChatBtn onClick={() => handleChatWithDoctor(doctor._id)}>
                  <HiOutlineChatBubbleLeftRight />
                  {t("contactDoctor")}
                </ChatBtn>
              </DoctorCard>
            ))}
          </DoctorsGrid>
        </DoctorsWrapper>
      </Left>

      {/* RIGHT */}
      <Right>
        <SectionTitle>{t("aboutClinicSection")}</SectionTitle>

        <AboutText>{clinic.bio}</AboutText>

        {clinic.clinicAddress?.description && (
          <AboutText style={{ marginTop: "3rem" }}>
            <strong>{t("notesLabel")}</strong>{" "}
            {clinic.clinicAddress.description}
          </AboutText>
        )}
      </Right>
    </StyledClinicInfo>
  );
}

export default ClinicDetailsSection;
