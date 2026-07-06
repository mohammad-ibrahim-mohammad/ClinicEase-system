import { useEffect, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { HiArrowUp } from "react-icons/hi2";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Btn = styled.button`
  position: fixed;
  bottom: 3.2rem;
  inset-inline-end: 3.2rem;
  z-index: 9999;

  width: 4.8rem;
  height: 4.8rem;
  border-radius: 50%;
  border: none;
  cursor: pointer;

  background: var(--color-brand-600);
  color: #fff;
  box-shadow: 0 4px 20px rgba(79, 70, 229, 0.35);

  display: flex;
  align-items: center;
  justify-content: center;

  transition: background 0.2s, box-shadow 0.2s, transform 0.15s;

  animation: ${fadeIn} 0.25s ease;

  &:hover {
    background: var(--color-brand-700);
    box-shadow: 0 6px 24px rgba(79, 70, 229, 0.45);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  svg {
    width: 2rem;
    height: 2rem;
  }
`;

const SHOW_AFTER = 320;

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > SHOW_AFTER);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <Btn
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <HiArrowUp />
    </Btn>
  );
}

export default BackToTop;
