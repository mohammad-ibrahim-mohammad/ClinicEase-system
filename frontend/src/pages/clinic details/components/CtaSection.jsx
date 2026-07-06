import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";
import useUser from "../../../features/authentication/useUser";
import toast from "react-hot-toast";

function CTASection() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useUser();

  function handleChat() {
    if (!isAuthenticated) {
      toast.error("يجب تسجيل الدخول أولاً");
      navigate("/login");
      return;
    }
    if (user?.role !== "user") {
      toast.error("هذه الميزة متاحة للمرضى فقط");
      return;
    }
    // Navigate to chat — user can pick a doctor from their conversations
    // or use the "تواصل" button next to a specific doctor
    navigate("/dashboard/chat");
  }

  return (
    <Card>
      <ImageGroup>
        <CircleImage
          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"
          alt="doctor"
          className="img-back"
        />
        <CircleImage
          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400"
          alt="clinic"
          className="img-middle"
        />
        <LogoCircle>
          <HiOutlineChatBubbleLeftRight size={40} color="white" />
        </LogoCircle>
      </ImageGroup>

      <Content>
        <Title>تواصل مع طبيب الآن</Title>
        <Subtitle>
          هل لديك سؤال قبل الحجز؟ ابدأ محادثة مباشرة مع أحد الأطباء واحصل على
          إجابات فورية.
        </Subtitle>
      </Content>

      <Button onClick={handleChat}>
        ابدأ المحادثة
      </Button>
    </Card>
  );
}

export default CTASection;

const Card = styled.div`
  background: var(--color-grey-0);
  width: 90%;
  max-width: 1250px;
  min-height: 28rem;
  border-radius: 2.5rem;
  padding: 0 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  direction: rtl;
  box-shadow: 0 2rem 5rem rgba(0, 0, 0, 0.06);
`;

const ImageGroup = styled.div`
  position: relative;
  width: 26rem;
  height: 12rem;
  flex-shrink: 0;
  margin-left: 3rem;
`;

const CircleImage = styled.img`
  width: 11rem;
  height: 11rem;
  border-radius: 50%;
  object-fit: cover;
  position: absolute;
  border: 4px solid var(--color-grey-0);

  &.img-back {
    right: 6rem;
    z-index: 1;
  }
  &.img-middle {
    right: 3rem;
    z-index: 2;
  }
`;

const LogoCircle = styled.div`
  width: 11rem;
  height: 11rem;
  border-radius: 50%;
  background: var(--color-brand-600);
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 9rem;
  z-index: 3;
  box-shadow: 0 1rem 3rem rgba(79, 70, 229, 0.25);
`;

const Content = styled.div`
  flex: 1;
  text-align: right;
  margin-right: 5rem;
`;

const Title = styled.h2`
  color: var(--color-brand-600);
  font-size: 3.2rem;
  font-weight: 800;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.5rem;
  color: var(--color-grey-500);
  line-height: 1.7;
  max-width: 55rem;
`;

const Button = styled.button`
  border: none;
  background: var(--color-brand-600);
  color: var(--color-grey-0);
  padding: 1.4rem 3rem;
  border-radius: 10rem;
  font-size: 1.4rem;
  font-weight: 700;
  cursor: pointer;
  min-width: 18rem;
  transition: 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;

  &:hover {
    background: var(--color-brand-700);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(79, 70, 229, 0.35);
  }
`;
