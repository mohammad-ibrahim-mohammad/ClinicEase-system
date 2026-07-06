import styled from "styled-components";
import { Link } from "react-router-dom";

const LogoWrapper = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0;
  text-decoration: none;
  flex-shrink: 0;
  user-select: none;
`;

const IconBox = styled.div`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: ${({ $size }) => Math.round($size * 0.25)}px;
  background: ${({ $light }) =>
    $light ? "rgba(255,255,255,0.22)" : "var(--color-brand-600)"};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  position: relative;
`;

const WordMark = styled.span`
  display: inline-flex;
  align-items: center;
  font-family: "Inter", "Segoe UI", system-ui, sans-serif;
  font-weight: 800;
  font-size: ${({ $textSize }) => $textSize}px;
  letter-spacing: -0.5px;
  line-height: 1;
  margin-inline-start: ${({ $gap }) => $gap}px;
  white-space: nowrap;

  .clinic {
    color: ${({ $light }) => ($light ? "white" : "var(--color-brand-600)")};
  }
  .ease {
    color: ${({ $light }) =>
      $light ? "rgba(255,255,255,0.75)" : "var(--color-grey-700)"};
  }
`;

function Logo({ size = 36, textSize, to = "/", light = false, showText = true }) {
  const ts = textSize || Math.round(size * 0.56);
  const gap = Math.round(size * 0.28);
  const cross = Math.round(size * 0.48);
  const arm = Math.round(size * 0.18);
  const r = Math.round(size * 0.08);
  const cx = size / 2;

  return (
    <LogoWrapper to={to}>
      <IconBox $size={size} $light={light}>
        {/* Medical cross */}
        <svg
          width={cross}
          height={cross}
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* vertical bar */}
          <rect x="7" y="0" width="6" height="20" rx="2" fill="white" />
          {/* horizontal bar */}
          <rect x="0" y="7" width="20" height="6" rx="2" fill="white" />
        </svg>

        {/* Green badge */}
        <svg
          style={{ position: "absolute", top: -3, right: -3 }}
          width={Math.round(size * 0.38)}
          height={Math.round(size * 0.38)}
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="7" cy="7" r="7" fill="#22c55e" />
          <path
            d="M4 7L6 9L10 5"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </IconBox>

      {showText && (
        <WordMark $textSize={ts} $gap={gap} $light={light}>
          <span className="clinic">Clinic</span>
          <span className="ease">Ease</span>
        </WordMark>
      )}
    </LogoWrapper>
  );
}

export default Logo;
