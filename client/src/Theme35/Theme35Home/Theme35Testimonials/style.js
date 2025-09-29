import styled from "styled-components";

/* === Containers === */
export const Section = styled.section`
  padding: 6rem 2rem;
  background: rgba(240, 240, 240, 0.3); /* bg-muted/30 */
`;

export const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

/* === Header === */
export const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

export const HeaderBadge = styled.span`
  display: block;
  color: #ff4d4d;
  font-family: "Montserrat", sans-serif;
  font-weight: 600;
  font-size: 1.125rem;
  margin-bottom: 1rem;
`;

export const HeaderTitle = styled.h2`
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  font-size: clamp(2rem, 5vw, 3rem);
  color: #111827;
  margin-bottom: 2rem;
  line-height: 1.2;

  span {
    color: #ff4d4d;
  }
`;

export const HeaderSubtitle = styled.p`
  font-family: "Poppins", sans-serif;
  font-size: 1.25rem;
  color: #6b7280; /* muted-foreground */
  line-height: 1.6;
  max-width: 48rem;
  margin: 0 auto;
`;

/* === Testimonials Grid === */
export const TestimonialsGrid = styled.div`
  display: grid;
  gap: 2rem;
  margin-bottom: 3rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const TestimonialCard = styled.div`
  background: #fff;
  border: 1px solid #e5e7eb; /* border */
  border-radius: 1.25rem;
  padding: 2rem;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-0.5rem);
    box-shadow: 0px 8px 24px rgba(255, 77, 77, 0.25);
  }
`;

export const QuoteRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

export const QuoteText = styled.p`
  font-family: "Poppins", sans-serif;
  font-size: 1.125rem;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

export const CardFooter = styled.div`
  border-top: 1px solid #e5e7eb;
  padding-top: 1.5rem;

  h4 {
    font-family: "Montserrat", sans-serif;
    font-weight: 700;
    font-size: 1.125rem;
    color: #111827;
  }

  p {
    margin-top: 0.25rem;
    font-family: "Poppins", sans-serif;
  }

  p.role {
    color: #ff4d4d;
    font-weight: 500;
  }

  p.location {
    font-size: 0.875rem;
    color: #6b7280;
  }
`;

/* === Alternate Gradient Cards === */
export const GradientCard = styled.div`
  background: linear-gradient(135deg, #ff4d4d, #d60000);
  border-radius: 1.25rem;
  padding: 2rem;
  box-shadow: 0px 8px 24px rgba(255, 77, 77, 0.3);
  color: #fff;
`;

export const GradientQuoteText = styled.p`
  font-family: "Poppins", sans-serif;
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  margin-bottom: 2rem;
`;

export const GradientFooter = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 1.5rem;

  h4 {
    font-family: "Montserrat", sans-serif;
    font-weight: 700;
    font-size: 1.125rem;
    color: #fff;
  }

  p.role {
    color: rgba(255, 255, 255, 0.8);
    font-family: "Poppins", sans-serif;
    font-weight: 500;
  }

  p.location {
    font-size: 0.875rem;
    color: rgba(255, 255, 255, 0.6);
    font-family: "Poppins", sans-serif;
  }
`;

/* === Stats Grid === */
export const StatsGrid = styled.div`
  margin-top: 4rem;
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(2, 1fr);

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const StatBox = styled.div`
  text-align: center;

  h3 {
    font-family: "Montserrat", sans-serif;
    font-size: 2.25rem;
    font-weight: 700;
    color: #ff4d4d;
    margin-bottom: 0.5rem;
  }

  p {
    font-family: "Poppins", sans-serif;
    color: #6b7280;
  }
`;
