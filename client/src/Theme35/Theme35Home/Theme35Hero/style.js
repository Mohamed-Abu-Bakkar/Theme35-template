import styled, { keyframes } from "styled-components";
import { Button } from "@mui/material";

/* === Animations from Tailwind equivalents === */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideLeft = keyframes`
  from { opacity: 0; transform: translateX(50px); }
  to { opacity: 1; transform: translateX(0); }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: translateY(0); }
  50% { opacity: 0.6; transform: translateY(6px); }
`;

/* === Containers === */
export const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

export const Background = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
`;

export const ParallaxBg = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 120%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  will-change: transform;
`;

export const GradientHero = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 1));
  opacity: 0.9;
`;

export const GradientOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(30, 41, 59, 0.4); /* bg-secondary/40 */
`;

export const ContentWrapper = styled.div`
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 5rem 2rem;
  display: grid;
  gap: 3rem;
  grid-template-columns: 1fr;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    min-height: 100vh;
    align-items: center;
  }
`;

/* === Left Side === */
export const LeftContent = styled.div`
  text-align: center;
  animation: ${fadeUp} 1s ease forwards;

  @media (min-width: 1024px) {
    text-align: left;
  }
`;

export const Badge = styled.span`
  display: inline-block;
  background: rgba(255, 77, 77, 0.2); /* bg-primary/20 */
  color: #ff4d4d;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  backdrop-filter: blur(4px);
`;

export const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: clamp(3rem, 7vw, 5rem);
  font-weight: 900;
  color: #fff;
  line-height: 1.1;
  margin-bottom: 1.5rem;

  span {
    color: #ff4d4d; /* primary */
    display: block;
  }
`;

export const Subtitle = styled.p`
  font-family: "Poppins", sans-serif;
  font-size: 1.25rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  max-width: 40rem;
`;

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 3rem;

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

/* === Stats === */
export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
`;

export const StatBox = styled.div`
  text-align: center;
  animation: ${scaleIn} 0.6s ease forwards;
  color: #fff;

  h3 {
    font-family: "Montserrat", sans-serif;
    font-size: 1.5rem;
    font-weight: bold;
    margin: 0.25rem 0;
  }

  p {
    font-family: "Poppins", sans-serif;
    font-size: 0.875rem;
    opacity: 0.8;
  }
`;

/* === Right Side === */
export const HeroImageWrapper = styled.div`
  display: flex;
  justify-content: center;
  animation: ${slideLeft} 1s ease forwards;

  @media (min-width: 1024px) {
    justify-content: flex-end;
  }

  position: relative;

  img {
    border-radius: 1.5rem;
    object-fit: cover;
    width: 20rem;
    height: 24rem;
    box-shadow: 0px 4px 20px rgba(255, 77, 77, 0.4); /* shadow-command */
    z-index: 10;

    @media (min-width: 1024px) {
      width: 24rem;
      height: 30rem;
    }
  }
`;

export const YearBadge = styled.div`
  position: absolute;
  bottom: -1.5rem;
  right: -1.5rem;
  background: #ff4d4d;
  color: #fff;
  padding: 1rem;
  border-radius: 1rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  text-align: center;

  h4 {
    font-size: 1.5rem;
    font-weight: bold;
    margin: 0;
  }
  span {
    font-size: 0.875rem;
  }
`;

/* === Scroll Indicator === */
export const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  animation: ${bounce} 2s infinite;

  width: 1.5rem;
  height: 2.5rem;
  border: 2px solid rgba(255, 255, 255, 0.5);
  border-radius: 999px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 0.5rem;

  div {
    width: 0.25rem;
    height: 0.75rem;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 999px;
    animation: ${pulse} 1.5s infinite;
  }
`;
