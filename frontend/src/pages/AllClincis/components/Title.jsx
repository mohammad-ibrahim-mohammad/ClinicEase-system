import styled from "styled-components";

const TitleSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const TagBadge = styled.span`
  background-color: var(--color-blue-100);
  color: var(--color-blue-700);
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 9999px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  align-self: flex-start;
  margin-bottom: 4px;
`;

const MainTitle = styled.h1`
  font-size: 28px;
  font-weight: 800;
  color: var(--color-slate-900);
  margin: 0px;
  letter-spacing: -0.5px;
`;

const SubtitleText = styled.p`
  color: var(--color-slate-500);
  font-size: 14px;
  margin: 2px 0px 0px 0px;
  line-height: 22px;
  max-width: 680px;
`;

function Title({ badge, title, text }) {
  return (
    <TitleSection>
      <TagBadge>{badge}</TagBadge>
      <MainTitle>{title}</MainTitle>
      <SubtitleText>{text}</SubtitleText>
    </TitleSection>
  );
}
export default Title;
