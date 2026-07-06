import styled, { keyframes } from "styled-components";
import { useNavigate, useParams } from "react-router-dom";
import {
  HiOutlineArrowRight,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineClock,
  HiOutlineCalendarDays,
  HiOutlineUserGroup,
  HiOutlineStar,
  HiOutlineCurrencyDollar,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import { HiStar } from "react-icons/hi";
import useClinic from "../../features/clinics/useClinic";
import useDeleteClinic from "../../features/clinics/useDeleteClinic";
import Spinner from "../../ui/Spinner";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.8rem;
  animation: ${fadeUp} 0.45s ease both;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.2rem;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.9rem 1.8rem;
  background: var(--color-grey-0);
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--color-grey-700);
  font-family: inherit;
  cursor: pointer;
  transition: all 0.18s;
  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
  &:hover {
    background: var(--color-grey-100);
    border-color: var(--color-grey-300);
  }
`;

const ActionRow = styled.div`
  display: flex;
  gap: 1rem;
`;

const EditButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.9rem 2rem;
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 1.4rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
  transition: all 0.18s;
  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(99, 102, 241, 0.45);
  }
`;

const DeleteButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.9rem 2rem;
  background: var(--color-grey-0);
  border: 1.5px solid #fca5a5;
  border-radius: 12px;
  font-size: 1.4rem;
  font-weight: 700;
  color: #dc2626;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.18s;
  svg {
    width: 1.8rem;
    height: 1.8rem;
  }
  &:hover {
    background: #fef2f2;
    border-color: #f87171;
  }
`;

/* ── Hero ── */
const Hero = styled.div`
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  min-height: 28rem;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  box-shadow: 0 8px 32px rgba(79, 70, 229, 0.25);
`;

const HeroImage = styled.img`
  width: 100%;
  height: 28rem;
  object-fit: cover;
  object-position: center;
  display: block;
`;

const HeroOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(15, 15, 35, 0.85) 0%,
    rgba(15, 15, 35, 0.35) 55%,
    transparent 100%
  );
`;

const HeroContent = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 3rem 3.2rem;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
`;

const HeroLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const HeroName = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  color: #fff;
  margin: 0;
  line-height: 1.2;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
`;

const HeroBadges = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const SpecChip = styled.span`
  padding: 0.4rem 1.2rem;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 600;
  color: #fff;
  backdrop-filter: blur(4px);
`;

const StatusChip = styled.span`
  padding: 0.4rem 1.2rem;
  background: ${({ $open }) =>
    $open ? "rgba(22,163,74,0.85)" : "rgba(100,116,139,0.75)"};
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 700;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  &::before {
    content: "";
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 50%;
    background: #fff;
  }
`;

const HeroStats = styled.div`
  display: flex;
  gap: 2rem;
`;

const HeroStat = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(6px);
  border-radius: 16px;
  padding: 1.2rem 1.8rem;
  min-width: 9rem;
`;

const HeroStatValue = styled.span`
  font-size: 2.2rem;
  font-weight: 900;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  svg {
    width: 1.8rem;
    height: 1.8rem;
    color: #fbbf24;
  }
`;

const HeroStatLabel = styled.span`
  font-size: 1.15rem;
  color: rgba(255, 255, 255, 0.75);
  font-weight: 500;
`;

/* ── Grid layout ── */
const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 20px;
  padding: 2.4rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
`;

const CardFull = styled(Card)`
  grid-column: 1 / -1;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1.4rem;
  border-bottom: 1.5px solid var(--color-grey-100);
`;

const CardIconWrap = styled.div`
  width: 3.6rem;
  height: 3.6rem;
  border-radius: 10px;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  svg {
    width: 1.9rem;
    height: 1.9rem;
    color: #4f46e5;
  }
`;

const CardTitle = styled.h3`
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-grey-800);
  margin: 0;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
`;

const InfoIcon = styled.div`
  width: 3.2rem;
  height: 3.2rem;
  border-radius: 8px;
  background: var(--color-grey-50);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  svg {
    width: 1.6rem;
    height: 1.6rem;
    color: var(--color-grey-500);
  }
`;

const InfoText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const InfoLabel = styled.span`
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-grey-400);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const InfoValue = styled.span`
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--color-grey-800);
`;

const BioText = styled.p`
  font-size: 1.4rem;
  line-height: 1.75;
  color: var(--color-grey-600);
  margin: 0;
`;

const DayChip = styled.span`
  display: inline-block;
  padding: 0.45rem 1.1rem;
  background: ${({ $active }) =>
    $active ? "#eef2ff" : "var(--color-grey-50)"};
  color: ${({ $active }) => ($active ? "#4f46e5" : "var(--color-grey-400)")};
  border: 1.5px solid
    ${({ $active }) => ($active ? "#c7d2fe" : "var(--color-grey-200)")};
  border-radius: 999px;
  font-size: 1.25rem;
  font-weight: 600;
`;

const DaysRow = styled.div`
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
`;

const ALL_DAYS = [
  "السبت",
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
];

/* ── Doctors ── */
const DoctorCard = styled.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  padding: 1.2rem;
  border: 1px solid var(--color-grey-100);
  border-radius: 14px;
  background: var(--color-grey-50);
`;

const DoctorAvatar = styled.div`
  width: 4.8rem;
  height: 4.8rem;
  border-radius: 50%;
  overflow: hidden;
  background: linear-gradient(135deg, #e0e7ff, #c7d2fe);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  flex-shrink: 0;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const DoctorInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const DoctorName = styled.span`
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--color-grey-800);
`;

const DoctorRole = styled.span`
  font-size: 1.2rem;
  color: var(--color-grey-500);
  font-weight: 500;
`;

const DoctorsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(22rem, 1fr));
  gap: 1.2rem;
`;

/* ── Gallery ── */
const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2rem;
`;

const GalleryImg = styled.img`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;
  border-radius: 12px;
  background: var(--color-grey-100);
`;

const GalleryPlaceholder = styled.div`
  width: 100%;
  aspect-ratio: 4/3;
  background: linear-gradient(
    135deg,
    var(--color-grey-100),
    var(--color-grey-50)
  );
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: var(--color-grey-300);
`;

/* ── Reviews ── */
const ReviewCard = styled.div`
  padding: 1.6rem;
  border: 1px solid var(--color-grey-100);
  border-radius: 14px;
  background: var(--color-grey-50);
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const ReviewHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ReviewUser = styled.span`
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--color-grey-700);
`;

const ReviewStars = styled.div`
  display: flex;
  gap: 0.2rem;
  svg {
    width: 1.4rem;
    height: 1.4rem;
    color: #f59e0b;
  }
`;

const ReviewText = styled.p`
  font-size: 1.35rem;
  color: var(--color-grey-600);
  line-height: 1.6;
  margin: 0;
`;

const ReviewsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(28rem, 1fr));
  gap: 1.2rem;
`;

const Empty = styled.p`
  font-size: 1.35rem;
  color: var(--color-grey-400);
  text-align: center;
  padding: 2rem 0;
  margin: 0;
`;

const SpinnerWrap = styled.div`
  display: flex;
  justify-content: center;
  padding: 8rem;
`;

function StarRow({ count }) {
  return (
    <ReviewStars>
      {Array.from({ length: 5 }, (_, i) => (
        <HiStar key={i} style={{ color: i < count ? "#f59e0b" : "#e2e8f0" }} />
      ))}
    </ReviewStars>
  );
}

function ClinicDetailAdminPage() {
  const navigate = useNavigate();
  const { clinicId } = useParams();
  const { clinic, isLoading, isError } = useClinic({ clinicId });
  const { deleteOneClinic, isDeleting } = useDeleteClinic();

  if (isLoading)
    return (
      <SpinnerWrap>
        <Spinner />
      </SpinnerWrap>
    );

  if (isError || !clinic)
    return (
      <Page>
        <TopBar>
          <BackButton onClick={() => navigate("/dashboard/clinics")}>
            <HiOutlineArrowRight />
            العودة للعيادات
          </BackButton>
        </TopBar>
        <Card style={{ textAlign: "center", padding: "6rem 2rem" }}>
          <p
            style={{
              fontSize: "1.7rem",
              fontWeight: 700,
              color: "var(--color-grey-600)",
              margin: 0,
            }}
          >
            لم يتم العثور على العيادة
          </p>
          <small
            style={{ fontSize: "1.35rem", color: "var(--color-grey-400)" }}
          >
            ربما تم حذفها أو أن الرابط غير صحيح
          </small>
        </Card>
      </Page>
    );

  const {
    id,
    name,
    specialization,
    consultationFee,
    bio,
    phone = [],
    clinicAddress,
    ratingsAverage,
    ratingsQuantity,
    imageCover,
    images = [],
    isAvailable,
    workingDays = [],
    workingHours,
    doctors = [],
    reviews = [],
  } = clinic;

  return (
    <Page>
      <TopBar>
        <BackButton onClick={() => navigate("/dashboard/clinics")}>
          <HiOutlineArrowRight />
          العودة للعيادات
        </BackButton>

        <ActionRow>
          <Modal>
            <Modal.Open opens="deleteClinic">
              <DeleteButton>
                <HiOutlineTrash />
                حذف العيادة
              </DeleteButton>
            </Modal.Open>
            <Modal.Window name="deleteClinic">
              <ConfirmDelete
                resourceName="العيادة"
                onConfirm={() =>
                  deleteOneClinic(id, {
                    onSuccess: () => navigate("/dashboard/clinics"),
                  })
                }
                disabled={isDeleting}
              />
            </Modal.Window>
          </Modal>

          <EditButton onClick={() => navigate(`/dashboard/clinics/${id}/edit`)}>
            <HiOutlinePencilSquare />
            تعديل البيانات
          </EditButton>
        </ActionRow>
      </TopBar>

      {/* ── Hero ── */}
      <Hero>
        {imageCover ? (
          <HeroImage
            src={`/img/clinics/${imageCover}`}
            alt={name}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "28rem",
              background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
            }}
          />
        )}
        <HeroOverlay />
        <HeroContent>
          <HeroLeft>
            <HeroName>{name}</HeroName>
            <HeroBadges>
              {specialization && <SpecChip>{specialization}</SpecChip>}
              <StatusChip $open={isAvailable}>
                {isAvailable ? "متاح للحجز" : "مغلق مؤقتاً"}
              </StatusChip>
            </HeroBadges>
          </HeroLeft>

          <HeroStats>
            <HeroStat>
              <HeroStatValue>
                <HiStar />
                {ratingsAverage ?? "—"}
              </HeroStatValue>
              <HeroStatLabel>{ratingsQuantity ?? 0} تقييم</HeroStatLabel>
            </HeroStat>
            <HeroStat>
              <HeroStatValue>{consultationFee ?? "—"}</HeroStatValue>
              <HeroStatLabel>ج.م / كشف</HeroStatLabel>
            </HeroStat>
          </HeroStats>
        </HeroContent>
      </Hero>

      {/* ── Row 1: Info + Location ── */}
      <Grid>
        <Card>
          <CardHeader>
            <CardIconWrap>
              <HiOutlinePhone />
            </CardIconWrap>
            <CardTitle>معلومات التواصل</CardTitle>
          </CardHeader>

          {phone.length > 0 ? (
            phone.map((p, i) => (
              <InfoRow key={i}>
                <InfoIcon>
                  <HiOutlinePhone />
                </InfoIcon>
                <InfoText>
                  <InfoLabel>هاتف {i + 1}</InfoLabel>
                  <InfoValue dir="ltr">{p}</InfoValue>
                </InfoText>
              </InfoRow>
            ))
          ) : (
            <Empty>لا توجد أرقام هاتف مسجلة</Empty>
          )}

          {bio && (
            <>
              <div
                style={{ height: "1px", background: "var(--color-grey-100)" }}
              />
              <InfoRow>
                <InfoIcon>
                  <HiOutlineChatBubbleLeftRight />
                </InfoIcon>
                <InfoText>
                  <InfoLabel>نبذة عن العيادة</InfoLabel>
                  <BioText>{bio}</BioText>
                </InfoText>
              </InfoRow>
            </>
          )}
        </Card>

        <Card>
          <CardHeader>
            <CardIconWrap>
              <HiOutlineMapPin />
            </CardIconWrap>
            <CardTitle>الموقع والعنوان</CardTitle>
          </CardHeader>

          {clinicAddress?.address ? (
            <InfoRow>
              <InfoIcon>
                <HiOutlineMapPin />
              </InfoIcon>
              <InfoText>
                <InfoLabel>العنوان</InfoLabel>
                <InfoValue>{clinicAddress.address}</InfoValue>
              </InfoText>
            </InfoRow>
          ) : null}

          {clinicAddress?.description ? (
            <InfoRow>
              <InfoIcon>
                <HiOutlineMapPin />
              </InfoIcon>
              <InfoText>
                <InfoLabel>أقرب علامة مميزة</InfoLabel>
                <InfoValue>{clinicAddress.description}</InfoValue>
              </InfoText>
            </InfoRow>
          ) : null}

          {clinicAddress?.coordinates?.length === 2 ? (
            <InfoRow>
              <InfoIcon>
                <HiOutlineMapPin />
              </InfoIcon>
              <InfoText>
                <InfoLabel>الإحداثيات</InfoLabel>
                <InfoValue dir="ltr">
                  {clinicAddress.coordinates[0]}, {clinicAddress.coordinates[1]}
                </InfoValue>
              </InfoText>
            </InfoRow>
          ) : null}

          {!clinicAddress?.address && !clinicAddress?.description && (
            <Empty>لا توجد بيانات موقع مسجلة</Empty>
          )}
        </Card>
      </Grid>

      {/* ── Row 2: Schedule ── */}
      <Card>
        <CardHeader>
          <CardIconWrap>
            <HiOutlineCalendarDays />
          </CardIconWrap>
          <CardTitle>مواعيد العمل</CardTitle>
        </CardHeader>

        <div>
          <InfoLabel style={{ display: "block", marginBottom: "1rem" }}>
            أيام العمل
          </InfoLabel>
          <DaysRow>
            {ALL_DAYS.map((day) => (
              <DayChip key={day} $active={workingDays.includes(day)}>
                {day}
              </DayChip>
            ))}
          </DaysRow>
        </div>

        {(workingHours?.from || workingHours?.to) && (
          <InfoRow>
            <InfoIcon>
              <HiOutlineClock />
            </InfoIcon>
            <InfoText>
              <InfoLabel>ساعات العمل</InfoLabel>
              <InfoValue dir="ltr">
                {workingHours.from || "—"} ← {workingHours.to || "—"}
              </InfoValue>
            </InfoText>
          </InfoRow>
        )}
      </Card>

      {/* ── Row 3: Doctors ── */}
      <Card>
        <CardHeader>
          <CardIconWrap>
            <HiOutlineUserGroup />
          </CardIconWrap>
          <CardTitle>الأطباء ({doctors.length})</CardTitle>
        </CardHeader>

        {doctors.length > 0 ? (
          <DoctorsGrid>
            {doctors.map((doc) => (
              <DoctorCard key={doc._id}>
                <DoctorAvatar>
                  {doc.photo ? (
                    <img
                      src={`/img/users/${doc.photo}`}
                      alt={doc.name}
                    />
                  ) : (
                    "👨‍⚕️"
                  )}
                </DoctorAvatar>
                <DoctorInfo>
                  <DoctorName>{doc.name}</DoctorName>
                  <DoctorRole>
                    {doc.specialization || doc.role || "طبيب"}
                  </DoctorRole>
                </DoctorInfo>
              </DoctorCard>
            ))}
          </DoctorsGrid>
        ) : (
          <Empty>لا يوجد أطباء مسجلون في هذه العيادة</Empty>
        )}
      </Card>

      {/* ── Row 4: Gallery ── */}
      {images.length > 0 && (
        <Card>
          <CardHeader>
            <CardIconWrap>
              <span style={{ fontSize: "1.6rem" }}>🖼</span>
            </CardIconWrap>
            <CardTitle>معرض الصور</CardTitle>
          </CardHeader>
          <Gallery>
            {images.map((img, i) =>
              img ? (
                <GalleryImg
                  key={i}
                  src={`/img/clinics/${img}`}
                  alt={`صورة ${i + 1}`}
                />
              ) : (
                <GalleryPlaceholder key={i}>🏥</GalleryPlaceholder>
              ),
            )}
          </Gallery>
        </Card>
      )}

      {/* ── Row 5: Reviews ── */}
      <Card>
        <CardHeader>
          <CardIconWrap>
            <HiOutlineStar />
          </CardIconWrap>
          <CardTitle>
            التقييمات (
            {reviews.length > 0 ? reviews.length : (ratingsQuantity ?? 0)})
          </CardTitle>
        </CardHeader>

        {reviews.length > 0 ? (
          <ReviewsGrid>
            {reviews.slice(0, 6).map((rev) => (
              <ReviewCard key={rev._id}>
                <ReviewHeader>
                  <ReviewUser>{rev.user?.name || "مستخدم"}</ReviewUser>
                  <StarRow count={rev.rating ?? 0} />
                </ReviewHeader>
                {rev.review && <ReviewText>{rev.review}</ReviewText>}
              </ReviewCard>
            ))}
          </ReviewsGrid>
        ) : (
          <Empty>لا توجد تقييمات لهذه العيادة بعد</Empty>
        )}
      </Card>
    </Page>
  );
}

export default ClinicDetailAdminPage;
