import styled, { keyframes } from "styled-components";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineTrophy,
  HiOutlineStar,
  HiOutlineCurrencyDollar,
  HiOutlineUsers,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineMapPin,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
} from "react-icons/hi2";
import { getTopClinics } from "../../services/apiClinics";
import Spinner from "../../ui/Spinner";

/* ─── animations ─── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ─── page ─── */
const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
  animation: ${fadeUp} 0.4s ease both;
`;

/* ─── banner ─── */
const Banner = styled.div`
  background: linear-gradient(135deg, #b45309 0%, #d97706 50%, #f59e0b 100%);
  border-radius: 20px;
  padding: 2.8rem 3.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    width: 280px; height: 280px;
    border-radius: 50%;
    background: rgba(255,255,255,0.07);
    top: -80px; right: -60px;
    pointer-events: none;
  }
`;

const BannerLeft = styled.div``;

const BannerTitle = styled.h1`
  color: white;
  font-size: 2.2rem;
  font-weight: 900;
  margin: 0 0 .5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  svg { width: 2.6rem; height: 2.6rem; }
`;

const BannerSub = styled.p`
  color: rgba(255,255,255,0.8);
  font-size: 1.4rem;
  margin: 0;
`;

const BannerMedals = styled.div`
  display: flex;
  gap: 1rem;
  font-size: 3.2rem;
  opacity: 0.9;
`;

/* ─── rank medal colors ─── */
const MEDAL = {
  1: { bg: "linear-gradient(135deg,#fde68a,#f59e0b)", color: "#92400e", label: "Gold",   emoji: "🥇" },
  2: { bg: "linear-gradient(135deg,#e2e8f0,#94a3b8)", color: "#334155", label: "Silver", emoji: "🥈" },
  3: { bg: "linear-gradient(135deg,#fed7aa,#f97316)", color: "#7c2d12", label: "Bronze", emoji: "🥉" },
  4: { bg: "linear-gradient(135deg,#dbeafe,#3b82f6)", color: "#1e3a8a", label: "#4",     emoji: "4️⃣" },
  5: { bg: "linear-gradient(135deg,#ede9fe,#8b5cf6)", color: "#4c1d95", label: "#5",     emoji: "5️⃣" },
};

/* ─── grid ─── */
const TopThreeRow = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 1fr 1fr;
  gap: 2rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const BottomTwoRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

/* ─── clinic card ─── */
const Card = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 18px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s, box-shadow 0.22s;
  animation: ${fadeUp} 0.4s ease ${({ $delay }) => $delay || "0s"} both;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 40px rgba(0,0,0,0.1);
  }
`;

const ImageWrap = styled.div`
  position: relative;
  height: ${({ $featured }) => ($featured ? "19rem" : "15rem")};
  background: var(--color-grey-100);
  overflow: hidden;
`;

const CoverImg = styled.img`
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.4s;

  ${Card}:hover & {
    transform: scale(1.04);
  }
`;

const RankBadge = styled.div`
  position: absolute;
  top: 1.2rem;
  left: 1.2rem;
  background: ${({ $rank }) => MEDAL[$rank]?.bg};
  color: ${({ $rank }) => MEDAL[$rank]?.color};
  font-size: 1.2rem;
  font-weight: 800;
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  letter-spacing: 0.02em;
`;

const SpecBadge = styled.div`
  position: absolute;
  top: 1.2rem;
  right: 1.2rem;
  background: rgba(0,0,0,0.55);
  color: white;
  font-size: 1.15rem;
  font-weight: 600;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  backdrop-filter: blur(4px);
`;

const AvailBadge = styled.div`
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 1.15rem;
  font-weight: 600;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  background: ${({ $available }) =>
    $available ? "rgba(22,163,74,0.9)" : "rgba(220,38,38,0.85)"};
  color: white;
  svg { width: 1.4rem; height: 1.4rem; }
`;

const CardBody = styled.div`
  padding: 1.8rem 1.8rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

const ClinicName = styled.h3`
  font-size: ${({ $featured }) => ($featured ? "2rem" : "1.7rem")};
  font-weight: 800;
  color: var(--color-grey-800);
  margin: 0;
  line-height: 1.25;
`;

const AddressRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  font-size: 1.3rem;
  color: var(--color-grey-500);
  svg { width: 1.4rem; height: 1.4rem; flex-shrink: 0; color: var(--color-grey-400); }
`;

const StatsRow = styled.div`
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-top: 0.4rem;
`;

const StatChip = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.9rem;
  border-radius: 8px;
  font-size: 1.25rem;
  font-weight: 600;
  background: ${({ $color }) => $color || "var(--color-grey-100)"};
  color: ${({ $text }) => $text || "var(--color-grey-700)"};
  svg { width: 1.4rem; height: 1.4rem; }
`;

const CardFooter = styled.div`
  padding: 1.2rem 1.8rem;
  border-top: 1px solid var(--color-grey-100);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const FeeText = styled.div`
  font-size: 1.3rem;
  color: var(--color-grey-500);
  span {
    display: block;
    font-size: 1.7rem;
    font-weight: 800;
    color: var(--color-grey-800);
    margin-top: 0.15rem;
  }
`;

const ViewBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.85rem 1.6rem;
  background: var(--color-brand-600);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1.35rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  svg { width: 1.6rem; height: 1.6rem; }

  &:hover {
    background: var(--color-brand-700);
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(79,70,229,0.3);
  }
`;

/* ─── empty / error ─── */
const Center = styled.div`
  text-align: center;
  padding: 6rem 2rem;
  color: var(--color-grey-400);
  p { font-size: 1.5rem; margin-top: 1rem; }
`;

/* ──────────────────────────────────────────
   Clinic Card component
────────────────────────────────────────── */
function ClinicCard({ clinic, rank, featured = false }) {
  const navigate = useNavigate();
  const id = clinic._id || clinic.id;
  const medal = MEDAL[rank];

  return (
    <Card $delay={`${(rank - 1) * 0.07}s`}>
      <ImageWrap $featured={featured}>
        <CoverImg
          src={
            clinic.imageCover
              ? `/img/clinics/${clinic.imageCover}`
              : "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800"
          }
          alt={clinic.name}
        />
        <RankBadge $rank={rank}>
          {medal.emoji} {rank === 1 ? "Top Clinic" : `#${rank}`}
        </RankBadge>
        {clinic.specialization && (
          <SpecBadge>{clinic.specialization}</SpecBadge>
        )}
        <AvailBadge $available={clinic.isAvailable}>
          {clinic.isAvailable ? (
            <><HiOutlineCheckCircle /> Available</>
          ) : (
            <><HiOutlineXCircle /> Unavailable</>
          )}
        </AvailBadge>
      </ImageWrap>

      <CardBody>
        <ClinicName $featured={featured}>{clinic.name}</ClinicName>

        {clinic.clinicAddress?.address && (
          <AddressRow>
            <HiOutlineMapPin />
            <span>{clinic.clinicAddress.address}</span>
          </AddressRow>
        )}

        <StatsRow>
          <StatChip $color="#fef3c7" $text="#92400e">
            <HiOutlineStar />
            {clinic.ratingsAverage ?? "—"} / 5
          </StatChip>
          <StatChip $color="#dbeafe" $text="#1e40af">
            <HiOutlineUsers />
            {clinic.doctors?.length ?? 0} doctors
          </StatChip>
          {clinic.ratingsQuantity > 0 && (
            <StatChip $color="#f3e8ff" $text="#6b21a8">
              ★ {clinic.ratingsQuantity} reviews
            </StatChip>
          )}
        </StatsRow>
      </CardBody>

      <CardFooter>
        <FeeText>
          Consultation fee
          <span>{clinic.consultationFee} EGP</span>
        </FeeText>
        <ViewBtn onClick={() => navigate(`/allclinics/${id}`)}>
          View Clinic
          <HiOutlineArrowTopRightOnSquare />
        </ViewBtn>
      </CardFooter>
    </Card>
  );
}

/* ──────────────────────────────────────────
   Page
────────────────────────────────────────── */
function BestClinics() {
  const { data: clinics, isLoading, isError } = useQuery({
    queryKey: ["topClinics"],
    queryFn: getTopClinics,
  });

  const top3 = clinics?.slice(0, 3) ?? [];
  const bottom2 = clinics?.slice(3, 5) ?? [];

  return (
    <Page>
      {/* ── Banner ── */}
      <Banner>
        <BannerLeft>
          <BannerTitle>
            <HiOutlineTrophy />
            Top 5 Clinics
          </BannerTitle>
          <BannerSub>
            The highest-rated clinics on the platform, ranked by rating and reviews
          </BannerSub>
        </BannerLeft>
        <BannerMedals>🥇 🥈 🥉</BannerMedals>
      </Banner>

      {/* ── Content ── */}
      {isLoading && (
        <Center><Spinner /></Center>
      )}

      {isError && (
        <Center>
          <HiOutlineTrophy style={{ width: "4rem", height: "4rem", opacity: 0.3 }} />
          <p>Could not load top clinics. Please try again.</p>
        </Center>
      )}

      {!isLoading && !isError && clinics?.length === 0 && (
        <Center>
          <HiOutlineTrophy style={{ width: "4rem", height: "4rem", opacity: 0.3 }} />
          <p>No clinics available yet.</p>
        </Center>
      )}

      {!isLoading && !isError && top3.length > 0 && (
        <>
          <TopThreeRow>
            {top3.map((clinic, i) => (
              <ClinicCard
                key={clinic._id || clinic.id}
                clinic={clinic}
                rank={i + 1}
                featured={i === 0}
              />
            ))}
          </TopThreeRow>

          {bottom2.length > 0 && (
            <BottomTwoRow>
              {bottom2.map((clinic, i) => (
                <ClinicCard
                  key={clinic._id || clinic.id}
                  clinic={clinic}
                  rank={i + 4}
                />
              ))}
            </BottomTwoRow>
          )}
        </>
      )}
    </Page>
  );
}

export default BestClinics;
