import styled from "styled-components";
import { Button as MUIButton, TextField } from "@mui/material";

/* === Section & Container === */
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

/* === Grid Layout === */
export const Grid = styled.div`
  display: grid;
  gap: 3rem;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 2fr;
  }
`;

/* === Contact Info === */
export const InfoTitle = styled.h3`
  font-family: "Montserrat", sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1.5rem;
`;

export const InfoText = styled.p`
  font-family: "Poppins", sans-serif;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

export const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
`;

export const InfoIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  background: rgba(255, 77, 77, 0.1);
  border-radius: 0.75rem;
  flex-shrink: 0;

  svg {
    color: #ff4d4d;
  }
`;

export const InfoContent = styled.div`
  h4 {
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    color: #111827;
    margin-bottom: 0.5rem;
  }

  p {
    font-family: "Poppins", sans-serif;
    color: #6b7280;
  }
`;

/* === Social Links === */
export const SocialWrapper = styled.div`
  margin-top: 2rem;
`;

export const SocialTitle = styled.h4`
  font-family: "Montserrat", sans-serif;
  font-weight: 600;
  color: #111827;
  margin-bottom: 1rem;
`;

export const SocialGrid = styled.div`
  display: flex;
  gap: 1rem;
`;

export const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  transition: all 0.3s ease;

  &:hover {
    border-color: #ff4d4d;
    box-shadow: 0px 4px 12px rgba(255, 77, 77, 0.25);
  }
`;

/* === Contact Form === */
export const FormWrapper = styled.div`
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0px 8px 24px rgba(0, 0, 0, 0.05);
`;

export const Label = styled.label`
  display: block;
  font-size: 0.875rem;
  font-family: "Montserrat", sans-serif;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.5rem;
`;

export const StyledInput = styled(TextField)`
  && {
    width: 100%;
  }
`;

export const StyledTextarea = styled(TextField)`
  && {
    width: 100%;
  }
`;

export const SubmitButton = styled(MUIButton)`
  && {
    font-weight: 600;
    text-transform: none;
    border-radius: 0.75rem;
    padding: 0.75rem 1.5rem;
  }
`;

/* === Newsletter === */
export const NewsletterBox = styled.div`
  margin-top: 4rem;
  background: black;
  border-radius: 1rem;
  padding: 3rem;
  text-align: center;
  color: #fff;
  box-shadow: 0px 8px 24px rgba(255, 77, 77, 0.4);
`;

export const NewsletterTitle = styled.h3`
  font-family: "Montserrat", sans-serif;
  font-size: 1.875rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

export const NewsletterText = styled.p`
  font-family: "Poppins", sans-serif;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
`;

export const NewsletterForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 28rem;
  margin: 0 auto;

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

export const NewsletterInput = styled(TextField)`
  && {
    flex: 1;
    input {
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      border-radius: 0.5rem;
    }
  }
`;

export const NewsletterButton = styled(MUIButton)`
  && {
    font-weight: 600;
    text-transform: none;
    border-radius: 0.75rem;
    padding: 0.75rem 1.5rem;
    background: linear-gradient(135deg, #d60000, #000000ff);
    color: #ffffffff;
  }
`;
