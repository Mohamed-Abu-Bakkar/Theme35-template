import styled from "styled-components";

export const NavWrapper = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  transition: all 0.3s ease;
  background: ${(props) =>
    props.scrolled ? "rgba(243,244,246,0.95)" : "transparent"};
  backdrop-filter: ${(props) => (props.scrolled ? "blur(12px)" : "none")};
  box-shadow: ${(props) =>
    props.scrolled ? "0 2px 8px rgba(0,0,0,0.1)" : "none"};
`;

export const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

export const NavFlex = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 5rem;
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  color: #ff4d4d;

  span {
    margin-left: 0.5rem;
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    color: #111827;
  }
`;

export const DesktopMenu = styled.div`
  display: none;

  @media (min-width: 768px) {
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  a {
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    color: #111827;
    text-decoration: none;
    position: relative;
    transition: color 0.3s ease;

    &:hover {
      color: #ff4d4d;
    }

    &:hover::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -0.25rem;
      width: 100%;
      height: 2px;
      background: #ff4d4d;
      transition: width 0.3s ease;
    }
  }
`;

export const MobileMenuButton = styled.button`
  display: block;
  background: none;
  border: none;
  color: #111827;

  @media (min-width: 768px) {
    display: none;
  }
`;

export const MobileMenu = styled.div`
  background: rgba(243, 244, 246, 0.95);
  backdrop-filter: blur(12px);
  border-top: 1px solid #e5e7eb;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  a {
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    color: #374151;
    text-decoration: none;

    &:hover {
      color: #ff4d4d;
    }
  }
`;
