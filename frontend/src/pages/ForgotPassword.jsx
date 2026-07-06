import { useState } from "react";
import { Link } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { HiOutlineArrowRight, HiOutlineEnvelope } from "react-icons/hi2";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { forgotPassword as forgotPasswordApi } from "../services/apiAuth";
import SpinnerMini from "../ui/SpinnerMini";
import Logo from "../ui/Logo";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const BrandPanel = styled.div`
  background: linear-gradient(145deg, var(--color-brand-700) 0%, var(--color-brand-900) 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 64px 56px;
  position: relative;
  overflow: hidden;
  direction: rtl;

  &::before {
    content: "";
    position: absolute;
    top: -80px; right: -80px;
    width: 320px; height: 320px;
    border-radius: 50%;
    background: rgba(255,255,255,0.06);
  }
  &::after {
    content: "";
    position: absolute;
    bottom: -100px; left: -50px;
    width: 260px; height: 260px;
    border-radius: 50%;
    background: rgba(255,255,255,0.04);
  }

  @media (max-width: 900px) { display: none; }
`;

const BrandTitle = styled.h1`
  color: white;
  font-size: 38px;
  font-weight: 900;
  line-height: 1.25;
  margin-bottom: 20px;
  margin-top: 48px;
  span { color: #a5b4fc; }
`;

const BrandSubtitle = styled.p`
  color: rgba(255,255,255,0.75);
  font-size: 17px;
  line-height: 1.8;
  max-width: 400px;
`;

const FormPanel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-grey-50);
  padding: 48px 40px;
`;

const FormBox = styled.div`
  width: 100%;
  max-width: 440px;
  animation: ${fadeIn} 0.5s ease both;
`;

const MobileLogoWrap = styled.div`
  display: none;
  justify-content: center;
  margin-bottom: 32px;
  @media (max-width: 900px) { display: flex; }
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
  margin-bottom: 36px;
  line-height: 1.6;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 20px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: var(--color-grey-700);
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 14px 18px;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 12px;
  font-size: 15px;
  color: var(--color-grey-900);
  background: var(--color-grey-0);
  transition: 0.2s;

  &:focus {
    outline: none;
    border-color: var(--color-brand-500);
    box-shadow: 0 0 0 3px rgba(99,102,241,0.12);
  }
  &::placeholder { color: var(--color-grey-400); }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 15px;
  background: var(--color-brand-600);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover:not(:disabled) {
    background: var(--color-brand-700);
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(79,70,229,0.3);
  }
  &:disabled { opacity: 0.7; cursor: not-allowed; }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--color-grey-500);
  text-decoration: none;
  margin-bottom: 28px;
  transition: 0.2s;

  &:hover { color: var(--color-brand-600); }
  svg { width: 16px; height: 16px; }
`;

const SuccessBox = styled.div`
  background: #f0fdf4;
  border: 1.5px solid #86efac;
  border-radius: 16px;
  padding: 32px 28px;
  text-align: center;
  animation: ${fadeIn} 0.4s ease both;

  svg {
    width: 48px; height: 48px;
    color: #22c55e;
    margin-bottom: 16px;
  }

  h3 {
    font-size: 20px;
    font-weight: 800;
    color: #166534;
    margin-bottom: 10px;
  }

  p {
    font-size: 15px;
    color: #15803d;
    line-height: 1.6;
    margin-bottom: 24px;
  }
`;

const ReturnLink = styled(Link)`
  display: inline-block;
  padding: 12px 28px;
  background: var(--color-brand-600);
  color: white;
  border-radius: 10px;
  font-weight: 700;
  text-decoration: none;
  font-size: 15px;
  transition: 0.2s;

  &:hover { background: var(--color-brand-700); }
`;

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const { mutate: sendReset, isLoading } = useMutation({
    mutationFn: forgotPasswordApi,
    onSuccess: () => {
      setSent(true);
    },
    onError: (err) => {
      toast.error(err.message || "Could not send reset email. Please try again.");
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    sendReset({ email });
  }

  return (
    <Page>
      <BrandPanel>
        <Logo size={48} textSize={26} showText={true} to="/" />
        <BrandTitle>
          Reset your <span>password</span>
        </BrandTitle>
        <BrandSubtitle>
          Enter the email linked to your account and we'll send you a link to reset your password. The link expires in 10 minutes.
        </BrandSubtitle>
      </BrandPanel>

      <FormPanel>
        <FormBox>
          <MobileLogoWrap>
            <Logo size={44} textSize={22} to="/" />
          </MobileLogoWrap>

          <BackLink to="/login">
            <HiOutlineArrowRight />
            Back to Login
          </BackLink>

          {sent ? (
            <SuccessBox>
              <HiOutlineEnvelope />
              <h3>Check your inbox</h3>
              <p>
                We sent a password reset link to <strong>{email}</strong>.
                Check your email and follow the link — it expires in 10 minutes.
              </p>
              <ReturnLink to="/login">Return to Login</ReturnLink>
            </SuccessBox>
          ) : (
            <>
              <FormTitle>Forgot your password?</FormTitle>
              <FormSubtitle>
                No worries. Enter your email and we'll send you a reset link.
              </FormSubtitle>

              <form onSubmit={handleSubmit}>
                <Field>
                  <Label htmlFor="email">Email address</Label>
                  <StyledInput
                    id="email"
                    type="email"
                    placeholder="example@mail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    autoComplete="email"
                    required
                  />
                </Field>

                <SubmitBtn type="submit" disabled={isLoading || !email}>
                  {isLoading ? <SpinnerMini /> : "Send Reset Link"}
                </SubmitBtn>
              </form>
            </>
          )}
        </FormBox>
      </FormPanel>
    </Page>
  );
}

export default ForgotPassword;
