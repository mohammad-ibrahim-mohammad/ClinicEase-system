import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { HiOutlineEye, HiOutlineEyeSlash, HiOutlineArrowRight } from "react-icons/hi2";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { resetPassword as resetPasswordApi } from "../services/apiAuth";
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

const InputWrap = styled.div`
  position: relative;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 14px 18px;
  padding-left: 48px;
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

const EyeBtn = styled.button`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-grey-400);
  display: flex;
  align-items: center;
  padding: 0;

  svg { width: 20px; height: 20px; }
  &:hover { color: var(--color-brand-600); }
  &:focus { outline: none; }
`;

const HintText = styled.p`
  font-size: 13px;
  color: var(--color-grey-400);
  margin-top: -12px;
  margin-bottom: 20px;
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

const ErrorBox = styled.div`
  background: #fef2f2;
  border: 1.5px solid #fca5a5;
  border-radius: 12px;
  padding: 16px 20px;
  color: #b91c1c;
  font-size: 14px;
  margin-bottom: 20px;
  text-align: center;
`;

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [mismatch, setMismatch] = useState(false);

  const { mutate: doReset, isLoading } = useMutation({
    mutationFn: resetPasswordApi,
    onSuccess: () => {
      toast.success("Password reset successfully! Please log in.");
      navigate("/login", { replace: true });
    },
    onError: (err) => {
      toast.error(err.message || "Reset link is invalid or has expired.");
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (password !== passwordConfirm) {
      setMismatch(true);
      return;
    }
    setMismatch(false);
    doReset({ token, password, passwordConfirm });
  }

  return (
    <Page>
      <BrandPanel>
        <Logo size={48} textSize={26} showText={true} to="/" />
        <BrandTitle>
          Set a new <span>password</span>
        </BrandTitle>
        <BrandSubtitle>
          Choose a strong password you haven't used before. Make sure it's at least 8 characters long.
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

          <FormTitle>Create new password</FormTitle>
          <FormSubtitle>
            Your new password must be at least 8 characters long.
          </FormSubtitle>

          {mismatch && (
            <ErrorBox>Passwords do not match. Please try again.</ErrorBox>
          )}

          <form onSubmit={handleSubmit}>
            <Field>
              <Label htmlFor="password">New password</Label>
              <InputWrap>
                <StyledInput
                  id="password"
                  type={showPass ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setMismatch(false); }}
                  disabled={isLoading}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
                <EyeBtn type="button" onClick={() => setShowPass((v) => !v)}>
                  {showPass ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                </EyeBtn>
              </InputWrap>
            </Field>

            <Field>
              <Label htmlFor="passwordConfirm">Confirm new password</Label>
              <InputWrap>
                <StyledInput
                  id="passwordConfirm"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Repeat your new password"
                  value={passwordConfirm}
                  onChange={(e) => { setPasswordConfirm(e.target.value); setMismatch(false); }}
                  disabled={isLoading}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
                <EyeBtn type="button" onClick={() => setShowConfirm((v) => !v)}>
                  {showConfirm ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                </EyeBtn>
              </InputWrap>
            </Field>

            <HintText>Both passwords must match and be at least 8 characters.</HintText>

            <SubmitBtn type="submit" disabled={isLoading || !password || !passwordConfirm}>
              {isLoading ? <SpinnerMini /> : "Reset Password"}
            </SubmitBtn>
          </form>
        </FormBox>
      </FormPanel>
    </Page>
  );
}

export default ResetPassword;
