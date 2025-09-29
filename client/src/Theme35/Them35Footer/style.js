import styled from "styled-components";

/* Footer */
export const FooterWrapper = styled.footer`
  background: #000000; /* pure black */
  color: #ffffff; /* white text for contrast */
`;

export const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

export const Grid = styled.div`
  display: grid;
  gap: 2rem;
  padding: 4rem 0;

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const Brand = styled.div`
  grid-column: span 2;
`;

export const BrandTitle = styled.h3`
  font-size: 1.875rem;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  color: #ff4d4d;
`;

export const BrandSubtitle = styled.span`
  margin-left: 0.5rem;
  font-size: 1.25rem;
  font-family: "Poppins", sans-serif;
  font-weight: 600;
`;

export const Description = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-family: "Poppins", sans-serif;
  line-height: 1.6;
  margin: 1.5rem 0;
  max-width: 28rem;
`;

export const QuickLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  font-family: "Poppins", sans-serif;

  li {
    margin-bottom: 1rem;
  }

  a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #ff4d4d;
    }
  }
`;

export const Bottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding: 2rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
  }

  small {
    color: rgba(255, 255, 255, 0.6);
    font-family: "Poppins", sans-serif;
  }
`;

export const BackToTop = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.8);
  font-family: "Poppins", sans-serif;
  font-size: 0.875rem;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: #ff4d4d;
  }
`;
