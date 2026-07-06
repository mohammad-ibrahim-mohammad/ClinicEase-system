import { useState } from "react";
import { Link } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { HiOutlineEye, HiOutlineEyeSlash, HiOutlineArrowRight } from "react-icons/hi2";
import { useTranslation } from "react-i18next";
import useLogin from "../../features/authentication/useLogin";
import SpinnerMini from "../../ui/SpinnerMini";
import Logo from "../../ui/Logo";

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

  @media (max-width: 900px) {
    display: none;
  }
`;

const BrandLogo = styled.div`
  margin-bottom: 48px;
  svg rect { fill: rgba(255,255,255,0.2); }
`;

const BrandTitle = styled.h1`
  color: white;
  font-size: 42px;
  font-weight: 900;
  line-height: 1.25;
  margin-bottom: 20px;

  span { color: #a5b4fc; }
`;

const BrandSubtitle = styled.p`
  color: rgba(255,255,255,0.75);
  font-size: 17px;
  line-height: 1.8;
  margin-bottom: 48px;
  max-width: 400px;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0; margin: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: 14px;
  color: rgba(255,255,255,0.9);
  font-size: 15px;
  font-weight: 500;
`;

const FeatureDot = styled.div`
  width: 10px; height: 10px;
  border-radius: 50%;
  background: #a5b4fc;
  flex-shrink: 0;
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
  font-size: 30px;
  font-weight: 800;
  color: var(--color-grey-900);
  margin-bottom: 8px;
  direction: rtl;
`;

const FormSubtitle = styled.p`
  font-size: 15px;
  color: var(--color-grey-500);
  margin-bottom: 36px;
  direction: rtl;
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
  direction: rtl;
`;

const InputWrap = styled.div`
  position: relative;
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
  direction: rtl;

  &:focus {
    outline: none;
    border-color: var(--color-brand-500);
    box-shadow: 0 0 0 3px rgba(99,102,241,0.12);
  }

  &::placeholder { color: var(--color-grey-400); }

  &[type="password"] { padding-left: 48px; }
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

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0;

  &::before, &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--color-grey-200);
  }

  span { font-size: 13px; color: var(--color-grey-400); white-space: nowrap; }
`;

const SignupLink = styled.p`
  text-align: center;
  font-size: 15px;
  color: var(--color-grey-500);
  direction: rtl;

  a {
    color: var(--color-brand-600);
    font-weight: 700;
    text-decoration: none;

    &:hover { text-decoration: underline; }
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--color-grey-500);
  text-decoration: none;
  margin-bottom: 28px;
  direction: rtl;
  transition: 0.2s;

  &:hover { color: var(--color-brand-600); }
  svg { width: 16px; height: 16px; }
`;

function Login() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const { login, isLoading } = useLogin();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;
    login({ email, password }, { onSettled: () => { setEmail(""); setPassword(""); } });
  }

  return (
    <Page>
      <BrandPanel>
        <BrandLogo>
          <Logo size={48} to="/" light />
        </BrandLogo>
        <BrandTitle>
          {t("loginWelcome")}
        </BrandTitle>
        <BrandSubtitle>
          {t("loginPanelDesc")}
        </BrandSubtitle>
        <FeatureList>
          <FeatureItem><FeatureDot /> {t("loginFeature1")}</FeatureItem>
          <FeatureItem><FeatureDot /> {t("loginFeature2")}</FeatureItem>
          <FeatureItem><FeatureDot /> {t("loginFeature3")}</FeatureItem>
          <FeatureItem><FeatureDot /> {t("loginFeature4")}</FeatureItem>
        </FeatureList>
      </BrandPanel>

      <FormPanel>
        <FormBox>
          <MobileLogoWrap>
            <Logo size={44} textSize={22} to="/" />
          </MobileLogoWrap>

          <BackLink to="/">
            <HiOutlineArrowRight />
            {t("backToHome")}
          </BackLink>

          <FormTitle>{t("loginFormTitle")}</FormTitle>
          <FormSubtitle>{t("loginFormSubtitle")}</FormSubtitle>

          <form onSubmit={handleSubmit}>
            <Field>
              <Label htmlFor="email">{t("emailLabel")}</Label>
              <StyledInput
                id="email"
                type="email"
                placeholder="example@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                autoComplete="username"
              />
            </Field>

            <Field>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Label htmlFor="password">{t("passwordLabel")}</Label>
                <Link
                  to="/forgot-password"
                  style={{ fontSize: "13px", color: "var(--color-brand-600)", fontWeight: 600, textDecoration: "none" }}
                >
                  Forgot password?
                </Link>
              </div>
              <InputWrap>
                <StyledInput
                  id="password"
                  type={showPass ? "text" : "password"}
                  placeholder={t("enterPasswordPlaceholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  autoComplete="current-password"
                />
                <EyeBtn type="button" onClick={() => setShowPass((v) => !v)}>
                  {showPass ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                </EyeBtn>
              </InputWrap>
            </Field>

            <SubmitBtn type="submit" disabled={isLoading}>
              {isLoading ? <SpinnerMini /> : t("loginBtnText")}
            </SubmitBtn>
          </form>

          <Divider><span>{t("or")}</span></Divider>

          <SignupLink>
            {t("noAccount")}{" "}
            <Link to="/signup">{t("createNewAccount")}</Link>
          </SignupLink>
        </FormBox>
      </FormPanel>
    </Page>
  );
}

export default Login;
