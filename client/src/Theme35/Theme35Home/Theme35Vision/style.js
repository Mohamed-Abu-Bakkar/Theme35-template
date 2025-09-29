import styled from "styled-components";
import { Button } from "@mui/material";

/* === Containers === */
export const Section = styled.section`
  padding: 6rem 2rem;
  background: #f9fafb; /* bg-background */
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
  color: #6b7280;
  line-height: 1.6;
  max-width: 48rem;
  margin: 0 auto;
`;

/* === Initiatives Grid === */
export const InitiativesGrid = styled.div`
  display: grid;
  gap: 2rem;
  margin-bottom: 4rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const InitiativeCard = styled.div`
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 1.25rem;
  padding: 2rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-0.5rem);
    border-color: rgba(255, 77, 77, 0.5);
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
  color: #ff4d4d;
  transition: all 0.3s ease;

  ${InitiativeCard}:hover & {
    background: #ff4d4d;
    color: #fff;
  }
`;

export const InitiativeTitle = styled.h3`
  font-family: "Montserrat", sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
  transition: color 0.3s ease;

  ${InitiativeCard}:hover & {
    color: #ff4d4d;
  }
`;

export const InitiativeDescription = styled.p`
  font-family: "Poppins", sans-serif;
  font-size: 1rem;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

export const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const FeatureItem = styled.div`
  display: flex;
  align-items: center;

  div {
    width: 0.5rem;
    height: 0.5rem;
    background: #ff4d4d;
    border-radius: 50%;
    margin-right: 0.75rem;
  }

  span {
    font-size: 0.875rem;
    color: #6b7280;
    font-family: "Poppins", sans-serif;
  }
`;

/* === Call to Action === */
export const CTABox = styled.div`
  text-align: center;
  background: linear-gradient(135deg, #ff4d4d, #d60000);
  border-radius: 1.5rem;
  padding: 3rem;
  box-shadow: 0px 8px 24px rgba(255, 77, 77, 0.4);
  color: #fff;
`;

export const CTATitle = styled.h3`
  font-family: "Montserrat", sans-serif;
  font-size: 1.875rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

export const CTAText = styled.p`
  font-family: "Poppins", sans-serif;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  margin-bottom: 2rem;
  max-width: 40rem;
  margin-left: auto;
  margin-right: auto;
`;

export const ActionButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

export const ActionButton = styled(Button)`
  && {
    font-weight: 600;
    text-transform: none;
    border-radius: 0.75rem;
    padding: 0.75rem 1.5rem;
  }
`;
