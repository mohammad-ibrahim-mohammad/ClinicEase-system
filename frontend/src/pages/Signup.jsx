import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineArrowRight,
} from "react-icons/hi2";
import { useForm, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Select from "react-select";
import useSignup from "../features/authentication/useSignup";
import SpinnerMini from "../ui/SpinnerMini";
import Logo from "../ui/Logo";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1.4fr;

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
  padding: 64px 48px;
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

const BrandLogo = styled.div`
  margin-bottom: 48px;
`;

const BrandTitle = styled.h1`
  color: white;
  font-size: 38px;
  font-weight: 900;
  line-height: 1.25;
  margin-bottom: 20px;

  span { color: #a5b4fc; }
`;

const BrandSubtitle = styled.p`
  color: rgba(255,255,255,0.75);
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 40px;
  max-width: 360px;
`;

const StepList = styled.ol`
  list-style: none;
  padding: 0; margin: 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

const StepItem = styled.li`
  display: flex;
  align-items: center;
  gap: 14px;
  color: rgba(255,255,255,0.9);
  font-size: 15px;
  font-weight: 500;
`;

const StepNum = styled.div`
  width: 32px; height: 32px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  color: white;
  font-weight: 800;
  font-size: 14px;
  display: flex; align-items: center; justify-content: center;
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
  max-width: 540px;
  animation: ${fadeIn} 0.5s ease both;
`;

const MobileLogoWrap = styled.div`
  display: none;
  justify-content: center;
  margin-bottom: 32px;

  @media (max-width: 900px) { display: flex; }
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

const FormTitle = styled.h2`
  font-size: 28px;
  font-weight: 800;
  color: var(--color-grey-900);
  margin-bottom: 6px;
  direction: rtl;
`;

const FormSubtitle = styled.p`
  font-size: 14px;
  color: var(--color-grey-500);
  margin-bottom: 28px;
  direction: rtl;
`;

const Grid2 = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 576px) { grid-template-columns: 1fr; }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
`;

const Label = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: var(--color-grey-700);
  direction: rtl;
`;

const ErrorMsg = styled.span`
  font-size: 12px;
  color: var(--color-red-500);
  direction: rtl;
`;

const InputWrap = styled.div`
  position: relative;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 13px 16px;
  border: 1.5px solid ${({ hasError }) => hasError ? "var(--color-red-500)" : "var(--color-grey-200)"};
  border-radius: 12px;
  font-size: 14px;
  color: var(--color-grey-900);
  background: var(--color-grey-0);
  transition: 0.2s;
  direction: rtl;

  &:focus {
    outline: none;
    border-color: ${({ hasError }) => hasError ? "var(--color-red-500)" : "var(--color-brand-500)"};
    box-shadow: 0 0 0 3px ${({ hasError }) => hasError ? "rgba(239,68,68,0.1)" : "rgba(99,102,241,0.12)"};
  }

  &::placeholder { color: var(--color-grey-400); }
  &[type="password"] { padding-left: 44px; }
`;

const EyeBtn = styled.button`
  position: absolute;
  left: 12px; top: 50%;
  transform: translateY(-50%);
  background: none; border: none;
  cursor: pointer; color: var(--color-grey-400);
  display: flex; align-items: center; padding: 0;

  svg { width: 18px; height: 18px; }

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
  display: flex; align-items: center; justify-content: center; gap: 8px;

  &:hover:not(:disabled) {
    background: var(--color-brand-700);
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(79,70,229,0.3);
  }

  &:disabled { opacity: 0.7; cursor: not-allowed; }
`;

const LoginLink = styled.p`
  text-align: center;
  font-size: 14px;
  color: var(--color-grey-500);
  margin-top: 20px;
  direction: rtl;

  a {
    color: var(--color-brand-600);
    font-weight: 700;
    text-decoration: none;

    &:hover { text-decoration: underline; }
  }
`;

const selectStyles = {
  control: (base, state) => ({
    ...base,
    border: `1.5px solid ${state.isFocused ? "var(--color-brand-500)" : "var(--color-grey-200)"}`,
    borderRadius: "12px",
    padding: "2px 4px",
    fontSize: "14px",
    boxShadow: state.isFocused ? "0 0 0 3px rgba(99,102,241,0.12)" : "none",
    background: "var(--color-grey-0)",
    "&:hover": { borderColor: "var(--color-brand-400)" },
  }),
  option: (base, state) => ({
    ...base,
    background: state.isSelected ? "var(--color-brand-600)" : state.isFocused ? "var(--color-brand-50)" : "white",
    color: state.isSelected ? "white" : "var(--color-grey-900)",
    fontSize: "14px",
  }),
};

function Signup() {
  const { t } = useTranslation();
  const { signup, isLoading } = useSignup();
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    getValues,
    formState: { errors },
    reset,
  } = useForm();

  const genderOptions = [
    { value: "male", label: t("male") },
    { value: "female", label: t("female") },
  ];

  function onSubmit(data) {
    signup(data, { onSettled: reset });
  }

  return (
    <Page>
      <BrandPanel>
        <BrandLogo>
          <Logo size={48} to="/" light />
        </BrandLogo>
        <BrandTitle>{t("signupWelcome")}</BrandTitle>
        <BrandSubtitle>{t("signupPanelDesc")}</BrandSubtitle>
        <StepList>
          <StepItem><StepNum>1</StepNum> {t("signupStep1")}</StepItem>
          <StepItem><StepNum>2</StepNum> {t("signupStep2")}</StepItem>
          <StepItem><StepNum>3</StepNum> {t("signupStep3")}</StepItem>
          <StepItem><StepNum>4</StepNum> {t("signupStep4")}</StepItem>
        </StepList>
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

          <FormTitle>{t("createAccountTitle")}</FormTitle>
          <FormSubtitle>{t("signupFormSubtitle")}</FormSubtitle>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid2>
              <Field>
                <Label>{t("fullName")}</Label>
                <StyledInput
                  hasError={!!errors.name}
                  placeholder={t("enterName")}
                  disabled={isLoading}
                  {...register("name", { required: t("nameRequired") })}
                />
                {errors.name && <ErrorMsg>{errors.name.message}</ErrorMsg>}
              </Field>

              <Field>
                <Label>{t("emailLabel")}</Label>
                <StyledInput
                  hasError={!!errors.email}
                  type="email"
                  placeholder="example@mail.com"
                  disabled={isLoading}
                  {...register("email", { required: t("emailRequired") })}
                />
                {errors.email && <ErrorMsg>{errors.email.message}</ErrorMsg>}
              </Field>
            </Grid2>

            <Grid2>
              <Field>
                <Label>{t("phoneLabel")}</Label>
                <StyledInput
                  hasError={!!errors.phone}
                  placeholder="+966 5X XXX XXXX"
                  disabled={isLoading}
                  {...register("phone", { required: t("phoneRequired") })}
                />
                {errors.phone && <ErrorMsg>{errors.phone.message}</ErrorMsg>}
              </Field>

              <Field>
                <Label>{t("ageLabel")}</Label>
                <StyledInput
                  hasError={!!errors.age}
                  type="number"
                  placeholder={t("agePlaceholder")}
                  disabled={isLoading}
                  {...register("age", { required: t("ageRequired"), min: { value: 1, message: t("invalidAge") } })}
                />
                {errors.age && <ErrorMsg>{errors.age.message}</ErrorMsg>}
              </Field>
            </Grid2>

            <Field>
              <Label>{t("genderLabel")}</Label>
              <Controller
                name="gender"
                control={control}
                rules={{ required: t("genderRequired") }}
                render={({ field }) => (
                  <Select
                    options={genderOptions}
                    isSearchable={false}
                    isDisabled={isLoading}
                    placeholder={t("genderPlaceholder")}
                    styles={selectStyles}
                    value={genderOptions.find((o) => o.value === field.value) || null}
                    onChange={(option) => field.onChange(option.value)}
                  />
                )}
              />
              {errors.gender && <ErrorMsg>{errors.gender.message}</ErrorMsg>}
            </Field>

            <Grid2>
              <Field>
                <Label>{t("passwordLabel")}</Label>
                <InputWrap>
                  <StyledInput
                    hasError={!!errors.password}
                    type={showPass ? "text" : "password"}
                    placeholder={t("minCharsPassword")}
                    disabled={isLoading}
                    {...register("password", {
                      required: t("passwordRequired"),
                      minLength: { value: 8, message: t("minCharsPassword") },
                    })}
                  />
                  <EyeBtn type="button" onClick={() => setShowPass((v) => !v)}>
                    {showPass ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                  </EyeBtn>
                </InputWrap>
                {errors.password && <ErrorMsg>{errors.password.message}</ErrorMsg>}
              </Field>

              <Field>
                <Label>{t("confirmPassword")}</Label>
                <InputWrap>
                  <StyledInput
                    hasError={!!errors.passwordConfirm}
                    type={showConfirm ? "text" : "password"}
                    placeholder={t("repeatPassword")}
                    disabled={isLoading}
                    {...register("passwordConfirm", {
                      required: t("confirmPasswordRequired"),
                      validate: (v) => v === getValues().password || t("passwordMismatch"),
                    })}
                  />
                  <EyeBtn type="button" onClick={() => setShowConfirm((v) => !v)}>
                    {showConfirm ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                  </EyeBtn>
                </InputWrap>
                {errors.passwordConfirm && <ErrorMsg>{errors.passwordConfirm.message}</ErrorMsg>}
              </Field>
            </Grid2>

            <SubmitBtn type="submit" disabled={isLoading}>
              {isLoading ? <SpinnerMini /> : t("createAccountBtn")}
            </SubmitBtn>
          </form>

          <LoginLink>
            {t("alreadyHaveAccount")}{" "}
            <Link to="/login">{t("login")}</Link>
          </LoginLink>
        </FormBox>
      </FormPanel>
    </Page>
  );
}

export default Signup;
