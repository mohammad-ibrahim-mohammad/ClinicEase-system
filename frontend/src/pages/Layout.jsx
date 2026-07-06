import { Outlet } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import styled from "styled-components";

const ScreenWrapper = styled.div`
  background-color: var(--color-slate-50);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  font-family:
    "Inter",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    sans-serif;
  color: var(--color-slate-900);
  direction: rtl;
  text-align: right;
`;

function Layout() {
  return (
    <>
      <Navbar />
      <ScreenWrapper>
        <Outlet />
      </ScreenWrapper>
      <Footer />
    </>
  );
}

export default Layout;
