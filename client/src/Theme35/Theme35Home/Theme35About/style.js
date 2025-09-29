import styled from "styled-components";

/* === Section & Container === */
export const Section = styled.section`
  padding: 6rem 2rem;
  background: rgba(240, 240, 240, 0.3); /* bg-muted/30 */
`;

export const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

/* === Layout === */
export const Grid = styled.div`
  display: grid;
  gap: 4rem;
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
`;

/* === Left Content === */
export const Badge = styled.span`
  color: #ff4d4d;
  font-family: "Montserrat", sans-serif;
  font-weight: 600;
  font-size: 1.125rem;
`;

export const Title = styled.h2`
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  font-size: clamp(2rem, 5vw, 3rem);
  color: #111827;
  margin: 2rem 0;
  line-height: 1.2;

  span {
    color: #ff4d4d;
  }
`;

export const Paragraph = styled.p`
  font-family: "Poppins", sans-serif;
  font-size: 1.125rem;
  color: #6b7280;
  line-height: 1.7;
  margin-bottom: 1.5rem;
`;

/* === Stats === */
export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

export const StatCard = styled.div`
  background: #fff;
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;

  div.value {
    font-family: "Montserrat", sans-serif;
    font-size: 1.875rem;
    font-weight: 700;
    color: #ff4d4d;
    margin-bottom: 0.5rem;
  }

  div.label {
    font-family: "Poppins", sans-serif;
    font-size: 0.875rem;
    color: #6b7280;
  }
`;

/* === Highlights Grid (Right) === */
export const HighlightsGrid = styled.div`
  display: grid;
  gap: 1.5rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const HighlightCard = styled.div`
  background: #fff;
  padding: 2rem;
  border-radius: 0.75rem;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-0.5rem);
    box-shadow: 0px 8px 24px rgba(255, 77, 77, 0.25);
  }
`;

export const IconWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 4rem;
  height: 4rem;
  background: rgba(255, 77, 77, 0.1);
  border-radius: 1rem;
  margin-bottom: 1.5rem;

  ${HighlightCard}:hover & {
    background: rgba(255, 77, 77, 0.2);
  }

  svg {
    color: #ff4d4d;
  }
`;

export const HighlightTitle = styled.h3`
  font-family: "Montserrat", sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
`;

export const HighlightText = styled.p`
  font-family: "Poppins", sans-serif;
  color: #6b7280;
  line-height: 1.6;
`;

/* === Quote Section === */
export const QuoteWrapper = styled.div`
  margin-top: 5rem;
  text-align: center;
`;

export const QuoteBox = styled.div`
  background: linear-gradient(135deg, #ff4d4d, #d60000);
  padding: 3rem;
  border-radius: 1.5rem;
  box-shadow: 0px 8px 24px rgba(255, 77, 77, 0.4);
  color: #fff;
`;

export const QuoteText = styled.blockquote`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 600;
  line-height: 1.5;
  margin-bottom: 1.5rem;
  max-width: 64rem;
  margin-left: auto;
  margin-right: auto;
`;

export const QuoteAuthor = styled.cite`
  font-family: "Poppins", sans-serif;
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.9);
`;
