import styled, { keyframes } from "styled-components";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  HiOutlineArrowRight,
  HiOutlineUserCircle,
  HiOutlineShieldCheck,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineCalendarDays,
  HiOutlineCake,
  HiOutlineCheckCircle,
  HiOutlineNoSymbol,
  HiOutlineLockClosed,
  HiOutlineLockOpen,
  HiOutlineTrash,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import { blockUser as blockUserApi, unblockUser as unblockUserApi } from "../../services/apiUsers";
import useDeleteUser from "../../features/users/useDeleteUser";
import Spinner from "../../ui/Spinner";
import useUserById from "../../features/users/useUser";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Button from "../../ui/Button";
import Heading from "../../ui/Heading";

const fadeUp = keyframes`
  from { opacity:0; transform:translateY(18px); }
  to   { opacity:1; transform:translateY(0); }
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
  svg { width: 1.8rem; height: 1.8rem; }
  &:hover { background: var(--color-grey-100); border-color: var(--color-grey-300); }
`;

const ActionsRow = styled.div`
  display: flex;
  gap: 1rem;
`;

const DangerBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.9rem 1.8rem;
  background: var(--color-grey-0);
  border: 1.5px solid #fca5a5;
  border-radius: 12px;
  font-size: 1.4rem;
  font-weight: 700;
  color: #dc2626;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.18s;
  svg { width: 1.8rem; height: 1.8rem; }
  &:hover { background: #fef2f2; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

const WarnBtn = styled(DangerBtn)`
  border-color: #fcd34d;
  color: #d97706;
  &:hover { background: #fffbeb; }
`;

const SuccessBtn = styled(DangerBtn)`
  border-color: #86efac;
  color: #16a34a;
  &:hover { background: #f0fdf4; }
`;

const ProfileHero = styled.div`
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  border-radius: 24px;
  padding: 3.2rem;
  display: flex;
  align-items: center;
  gap: 2.8rem;
  flex-wrap: wrap;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(79,70,229,0.25);
  &::before {
    content: "";
    position: absolute;
    width: 240px; height: 240px;
    border-radius: 50%;
    background: rgba(255,255,255,0.06);
    top: -80px; right: -60px;
    pointer-events: none;
  }
`;

const HeroAvatar = styled.div`
  width: 9rem; height: 9rem;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid rgba(255,255,255,0.4);
  flex-shrink: 0;
  background: rgba(255,255,255,0.15);
  display: flex; align-items: center; justify-content: center;
  img { width: 100%; height: 100%; object-fit: cover; }
  svg { width: 5rem; height: 5rem; color: rgba(255,255,255,0.8); }
`;

const HeroInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const HeroName = styled.h1`
  font-size: 2.8rem;
  font-weight: 900;
  color: #fff;
  margin: 0;
  text-shadow: 0 2px 8px rgba(0,0,0,0.15);
`;

const HeroBadges = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-wrap: wrap;
`;

const Chip = styled.span`
  padding: 0.4rem 1.2rem;
  border-radius: 999px;
  font-size: 1.3rem;
  font-weight: 700;
  background: rgba(255,255,255,0.18);
  border: 1px solid rgba(255,255,255,0.3);
  color: #fff;
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  svg { width: 1.4rem; height: 1.4rem; }
`;

const StatusChip = styled(Chip)`
  background: ${({ $active }) => ($active ? "rgba(22,163,74,0.8)" : "rgba(100,116,139,0.7)")};
  border-color: transparent;
  &::before {
    content: "";
    width: 0.6rem; height: 0.6rem;
    border-radius: 50%;
    background: #fff;
  }
`;

const HeroEmail = styled.span`
  font-size: 1.4rem;
  color: rgba(255,255,255,0.75);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  @media (max-width: 800px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 20px;
  padding: 2.4rem;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1.4rem;
  border-bottom: 1.5px solid var(--color-grey-100);
`;

const CardIcon = styled.div`
  width: 3.6rem; height: 3.6rem;
  border-radius: 10px;
  background: #eef2ff;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  svg { width: 1.9rem; height: 1.9rem; color: #4f46e5; }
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
  width: 3.2rem; height: 3.2rem;
  border-radius: 8px;
  background: var(--color-grey-50);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  svg { width: 1.6rem; height: 1.6rem; color: var(--color-grey-500); }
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

const SpinnerWrap = styled.div`
  display: flex; justify-content: center; padding: 8rem;
`;

const StyledConfirmAction = styled.div`
  width: 40rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  & p {
    color: var(--color-grey-500);
    margin-bottom: 1.2rem;
  }
  & div {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

function ConfirmAction({ title, message, confirmLabel = "تأكيد", onConfirm, disabled, onCloseModal }) {
  return (
    <StyledConfirmAction>
      <Heading as="h3">{title}</Heading>
      <p>{message}</p>
      <div>
        <Button variation="secondary" disabled={disabled} onClick={onCloseModal}>
          إلغاء
        </Button>
        <Button variation="danger" disabled={disabled} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </StyledConfirmAction>
  );
}

const ROLE_AR = { admin: "مشرف", doctor: "طبيب", user: "مستخدم" };
const GENDER_AR = { male: "ذكر", female: "أنثى" };

function UserDetails() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const queryClient = useQueryClient();

  const { user, isLoading, isError } = useUserById(userId);
  const { deleteUser, isLoading: isDeleting } = useDeleteUser();

  const { mutate: blockUser, isLoading: isBlocking } = useMutation({
    mutationFn: () => blockUserApi(userId),
    onSuccess: () => {
      toast.success("تم حظر المستخدم");
      queryClient.invalidateQueries({ queryKey: ["user", userId] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => toast.error(err.message || "حدث خطأ"),
  });

  const { mutate: unblockUser, isLoading: isUnblocking } = useMutation({
    mutationFn: () => unblockUserApi(userId),
    onSuccess: () => {
      toast.success("تم رفع الحظر");
      queryClient.invalidateQueries({ queryKey: ["user", userId] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => toast.error(err.message || "حدث خطأ"),
  });

  const isBusy = isDeleting || isBlocking || isUnblocking;

  if (isLoading) return <SpinnerWrap><Spinner /></SpinnerWrap>;

  if (isError || !user)
    return (
      <Page>
        <TopBar>
          <BackButton onClick={() => navigate("/dashboard/users")}>
            <HiOutlineArrowRight /> العودة للمستخدمين
          </BackButton>
        </TopBar>
        <Card style={{ textAlign: "center", padding: "6rem 2rem" }}>
          <p style={{ fontSize: "1.7rem", fontWeight: 700, color: "var(--color-grey-600)", margin: 0 }}>لم يتم العثور على المستخدم</p>
        </Card>
      </Page>
    );

  const isActive = user.active !== false;
  const photoSrc = user.photo && user.photo !== "default.jpg" ? `/img/users/${user.photo}` : null;

  return (
    <Modal>
      <Page>
        <TopBar>
          <BackButton onClick={() => navigate("/dashboard/users")}>
            <HiOutlineArrowRight /> العودة للمستخدمين
          </BackButton>

          <ActionsRow>
            {isActive ? (
              <Modal.Open opens="block">
                <WarnBtn disabled={isBusy}>
                  <HiOutlineLockClosed /> حظر المستخدم
                </WarnBtn>
              </Modal.Open>
            ) : (
              <Modal.Open opens="unblock">
                <SuccessBtn disabled={isBusy}>
                  <HiOutlineLockOpen /> رفع الحظر
                </SuccessBtn>
              </Modal.Open>
            )}
            <Modal.Open opens="delete">
              <DangerBtn disabled={isBusy}>
                <HiOutlineTrash /> حذف
              </DangerBtn>
            </Modal.Open>
          </ActionsRow>
        </TopBar>

        <ProfileHero>
          <HeroAvatar>
            {photoSrc ? <img src={photoSrc} alt={user.name} /> : <HiOutlineUserCircle />}
          </HeroAvatar>
          <HeroInfo>
            <HeroName>{user.name}</HeroName>
            <HeroBadges>
              <Chip>
                {user.role === "admin" && <HiOutlineShieldCheck />}
                {ROLE_AR[user.role] || user.role}
              </Chip>
              <StatusChip $active={isActive}>
                {isActive ? "نشط" : "محظور"}
              </StatusChip>
            </HeroBadges>
            <HeroEmail>{user.email}</HeroEmail>
          </HeroInfo>
        </ProfileHero>

        <Grid>
          <Card>
            <CardHeader>
              <CardIcon><HiOutlineUserGroup /></CardIcon>
              <CardTitle>المعلومات الشخصية</CardTitle>
            </CardHeader>

            <InfoRow>
              <InfoIcon><HiOutlineUserCircle /></InfoIcon>
              <InfoText>
                <InfoLabel>الاسم الكامل</InfoLabel>
                <InfoValue>{user.name}</InfoValue>
              </InfoText>
            </InfoRow>

            {user.phone && (
              <InfoRow>
                <InfoIcon><HiOutlinePhone /></InfoIcon>
                <InfoText>
                  <InfoLabel>رقم الهاتف</InfoLabel>
                  <InfoValue dir="ltr">{user.phone}</InfoValue>
                </InfoText>
              </InfoRow>
            )}

            {user.age && (
              <InfoRow>
                <InfoIcon><HiOutlineCake /></InfoIcon>
                <InfoText>
                  <InfoLabel>العمر</InfoLabel>
                  <InfoValue>{user.age} سنة</InfoValue>
                </InfoText>
              </InfoRow>
            )}

            {user.gender && (
              <InfoRow>
                <InfoIcon><HiOutlineUserCircle /></InfoIcon>
                <InfoText>
                  <InfoLabel>الجنس</InfoLabel>
                  <InfoValue>{GENDER_AR[user.gender] || user.gender}</InfoValue>
                </InfoText>
              </InfoRow>
            )}
          </Card>

          <Card>
            <CardHeader>
              <CardIcon><HiOutlineEnvelope /></CardIcon>
              <CardTitle>بيانات الحساب</CardTitle>
            </CardHeader>

            <InfoRow>
              <InfoIcon><HiOutlineEnvelope /></InfoIcon>
              <InfoText>
                <InfoLabel>البريد الإلكتروني</InfoLabel>
                <InfoValue dir="ltr">{user.email}</InfoValue>
              </InfoText>
            </InfoRow>

            <InfoRow>
              <InfoIcon><HiOutlineShieldCheck /></InfoIcon>
              <InfoText>
                <InfoLabel>الدور</InfoLabel>
                <InfoValue>{ROLE_AR[user.role] || user.role}</InfoValue>
              </InfoText>
            </InfoRow>

            <InfoRow>
              <InfoIcon>
                {isActive ? <HiOutlineCheckCircle /> : <HiOutlineNoSymbol />}
              </InfoIcon>
              <InfoText>
                <InfoLabel>الحالة</InfoLabel>
                <InfoValue style={{ color: isActive ? "#16a34a" : "#dc2626" }}>
                  {isActive ? "نشط ومفعّل" : "محظور"}
                </InfoValue>
              </InfoText>
            </InfoRow>

            {user.createdAt && (
              <InfoRow>
                <InfoIcon><HiOutlineCalendarDays /></InfoIcon>
                <InfoText>
                  <InfoLabel>تاريخ التسجيل</InfoLabel>
                  <InfoValue>
                    {new Date(user.createdAt).toLocaleDateString("ar-EG", {
                      year: "numeric", month: "long", day: "numeric",
                    })}
                  </InfoValue>
                </InfoText>
              </InfoRow>
            )}
          </Card>
        </Grid>
      </Page>

      <Modal.Window name="delete">
        <ConfirmDelete
          resourceName={user.name}
          onConfirm={() =>
            deleteUser(userId, {
              onSuccess: () => navigate("/dashboard/users"),
            })
          }
          disabled={isDeleting}
        />
      </Modal.Window>

      <Modal.Window name="block">
        <ConfirmAction
          title="حظر المستخدم"
          message={`سيفقد "${user.name}" الوصول إلى المنصة. هل أنت متأكد؟`}
          confirmLabel="حظر"
          onConfirm={() => blockUser()}
          disabled={isBlocking}
        />
      </Modal.Window>

      <Modal.Window name="unblock">
        <ConfirmAction
          title="رفع الحظر"
          message={`سيستعيد "${user.name}" وصوله الكامل إلى المنصة. هل أنت متأكد؟`}
          confirmLabel="رفع الحظر"
          onConfirm={() => unblockUser()}
          disabled={isUnblocking}
        />
      </Modal.Window>
    </Modal>
  );
}

export default UserDetails;
