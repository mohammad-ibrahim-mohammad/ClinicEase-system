import styled, { keyframes } from "styled-components";
import {
  GoldStarSvg,
  LocationIconSvg,
  ContactIconSvg,
  CalendarIconSvg,
} from "./Icons";
import { getSpecialtyColors, getSpecialtyImage } from "../../../../data";
import { useNavigate } from "react-router-dom";

// TODO: this exact helper also lives in CreateUpdateClinicForm.jsx (as clinicImageUrl)
// and ImagesSection.jsx (as imgUrl). Move this into one shared file
// (e.g. services/apiClinics.js or utils/images.js) and import it everywhere,
// so the backend origin only has to be updated in one place.
const CLINIC_IMAGES_URL = "http://localhost:8000/img/clinics";

function clinicImageUrl(filename) {
  return filename ? `${CLINIC_IMAGES_URL}/${filename}` : null;
}

const shine = keyframes`
  0%   { opacity: 0; left: -40%; }
  50%  { opacity: 1; }
  100% { opacity: 0; left: 110%; }
`;

const Card = styled.div`
  background-color: var(--color-grey-0);
  border-radius: 20px;
  border: 1px solid var(--color-slate-200);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 0;
  transition:
    transform 0.25s,
    box-shadow 0.25s,
    border-color 0.25s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  position: relative;

  &:hover {
    transform: translateY(-6px);
    box-shadow:
      0 16px 40px rgba(99, 102, 241, 0.12),
      0 4px 12px rgba(0, 0, 0, 0.06);
    border-color: var(--color-brand-200);
  }
`;

const ImageContainer = styled.div`
  height: 180px;
  position: relative;
  overflow: hidden;
  background: var(--color-slate-200);
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;

  ${Card}:hover & {
    transform: scale(1.04);
  }
`;

const ImageOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.35) 0%, transparent 60%);
`;

const TopBadgeRow = styled.div`
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const SpecBadge = styled.div`
  background: ${(p) => p.$bg};
  color: ${(p) => p.$text};
  border: 1px solid ${(p) => p.$border};
  font-size: 11px;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 100px;
  letter-spacing: 0.3px;
  backdrop-filter: blur(4px);
`;

const RatingBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  border-radius: 100px;
  padding: 4px 10px;
  font-size: 13px;
  font-weight: 700;
  color: var(--color-slate-800);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
`;

const StatusChip = styled.div`
  position: absolute;
  bottom: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  gap: 5px;
  background: ${(p) =>
    p.$available ? "rgba(34,197,94,.9)" : "rgba(239,68,68,.85)"};
  color: white;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 100px;
  backdrop-filter: blur(4px);
`;

const StatusDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: white;
  opacity: 0.85;
`;

const CardBody = styled.div`
  padding: 20px 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

const ClinicName = styled.h3`
  font-size: 17px;
  font-weight: 800;
  color: var(--color-slate-900);
  margin: 0;
  line-height: 1.3;
`;

const BioText = styled.p`
  font-size: 13px;
  color: var(--color-slate-500);
  margin: 0;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Divider = styled.div`
  height: 1px;
  background: var(--color-slate-100);
`;

const InfoMetaArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
`;

const MetaLine = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  color: var(--color-slate-600);
`;

const CardFooter = styled.div`
  padding: 14px 20px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const PriceBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const PriceLabel = styled.span`
  font-size: 11px;
  color: var(--color-slate-400);
  font-weight: 500;
`;

const PriceValue = styled.span`
  font-size: 20px;
  font-weight: 900;
  color: var(--color-brand-600);
`;

const PriceUnit = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: var(--color-slate-500);
`;

const CTAButton = styled.button`
  width: 100%;
  height: 44px;
  background: linear-gradient(
    135deg,
    var(--color-brand-600),
    var(--color-brand-700)
  );
  color: white;
  border: none;
  font-size: 14px;
  font-weight: 700;
  font-family: inherit;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    top: -50%;
    left: -40%;
    width: 30%;
    height: 200%;
    background: rgba(255, 255, 255, 0.18);
    transform: skewX(-20deg);
    animation: ${shine} 3.5s ease-in-out infinite;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(99, 102, 241, 0.42);
  }

  &:active {
    transform: scale(0.98);
  }
`;

export default function ClinicCard({ clinic }) {
  const specColors = getSpecialtyColors(clinic.specialization);
  // Prefer the clinic's real uploaded cover photo; fall back to the
  // specialty stock image only if no photo was ever uploaded.
  const coverImg =
    clinicImageUrl(clinic.imageCover) ||
    getSpecialtyImage(clinic.specialization);
  const navigate = useNavigate();

  return (
    <Card
      id={`clinic-card-${clinic.id}`}
      onClick={() => navigate(`/allclinics/${clinic?.id}`)}
    >
      <ImageContainer>
        <CardImage
          src={coverImg}
          alt={clinic.name}
          referrerPolicy="no-referrer"
          onError={(e) => {
            // If the uploaded photo 404s for any reason, fall back gracefully
            // instead of showing a broken image icon.
            e.currentTarget.onerror = null;
            e.currentTarget.src = getSpecialtyImage(clinic.specialization);
          }}
        />
        <ImageOverlay />

        <TopBadgeRow>
          <SpecBadge
            $bg={specColors.bg}
            $text={specColors.text}
            $border={specColors.border}
          >
            {clinic.specialization.replace("#", "").replace("_", " ")}
          </SpecBadge>
          <RatingBadge>
            <GoldStarSvg />
            {clinic.ratingsAverage.toFixed(1)}
          </RatingBadge>
        </TopBadgeRow>

        <StatusChip $available={clinic.isAvailable}>
          <StatusDot />
          {clinic.isAvailable ? "متاح للحجز" : "مكتمل"}
        </StatusChip>
      </ImageContainer>

      <CardBody>
        <ClinicName>{clinic.name}</ClinicName>
        <BioText>{clinic.bio}</BioText>

        <Divider />

        <InfoMetaArea>
          <MetaLine>
            <LocationIconSvg />
            <span>{clinic.clinicAddress.address}</span>
          </MetaLine>
          <MetaLine>
            <ContactIconSvg />
            <span style={{ direction: "ltr" }}>{clinic.phone[0]}</span>
          </MetaLine>
          <MetaLine>
            <CalendarIconSvg />
            <span>{clinic.doctors.length} استشاريين متاحين</span>
          </MetaLine>
        </InfoMetaArea>
      </CardBody>

      <Divider />

      <CardFooter>
        <PriceRow>
          <PriceBlock>
            <PriceLabel>سعر الكشف</PriceLabel>
            <PriceValue>
              {clinic.consultationFee}
              <PriceUnit> ج.م</PriceUnit>
            </PriceValue>
          </PriceBlock>
        </PriceRow>

        <CTAButton
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/allclinics/${clinic?.id}`);
          }}
        >
          <span>احجز موعد الآن</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </CTAButton>
      </CardFooter>
    </Card>
  );
}
