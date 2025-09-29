import React, { useEffect, useRef } from "react";
import { ArrowRight, Users, Award, Target } from "lucide-react";
import heroPortrait from "../../../assets/hero-portrait.jpg";
import tamilNaduBackdrop from "../../../assets/tamil-nadu-backdrop.jpg";
import {
  HeroSection,
  Background,
  ParallaxBg,
  GradientHero,
  GradientOverlay,
  ContentWrapper,
  LeftContent,
  Badge,
  Title,
  Subtitle,
  Actions,
  ActionButton,
  StatGrid,
  StatBox,
  HeroImageWrapper,
  YearBadge,
  ScrollIndicator,
} from "./style";

const Theme35Hero = () => {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        parallaxRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats = [
    { icon: Users, value: "10M+", label: "People Reached" },
    { icon: Award, value: "25+", label: "Initiatives" },
    { icon: Target, value: "100%", label: "Commitment" },
  ];

  return (
    <HeroSection>
      <Background>
        <ParallaxBg
          ref={parallaxRef}
          style={{ backgroundImage: `url(${tamilNaduBackdrop})` }}
        />
        <GradientHero />
        <GradientOverlay />
      </Background>

      <ContentWrapper>
        {/* Left Content */}
        <LeftContent>
          <div style={{ marginBottom: "1.5rem" }}>
            <Badge>A New Voice. A New Vision.</Badge>
          </div>

          <Title>
            A People's
            <span>Leader</span>
          </Title>

          <Subtitle>
            Empowering Tamil Nadu through innovation, justice, and inclusive
            leadership. Building a brighter future for every citizen.
          </Subtitle>

          <Actions>
            <ActionButton
              variant="contained"
              color="primary"
              endIcon={<ArrowRight />}
            >
              Learn More
            </ActionButton>
            <ActionButton variant="outlined" color="primary">
              Watch Vision
            </ActionButton>
          </Actions>

          <StatGrid>
            {stats.map((stat, idx) => (
              <StatBox key={idx} style={{ animationDelay: `${idx * 0.2}s` }}>
                <stat.icon size={32} color="#ff4d4d" />
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </StatBox>
            ))}
          </StatGrid>
        </LeftContent>

        {/* Right Content */}
        <HeroImageWrapper>
          <img src={heroPortrait} alt="Leader Portrait" />
          <YearBadge>
            <h4>2024</h4>
            <span>Leading Change</span>
          </YearBadge>
        </HeroImageWrapper>
      </ContentWrapper>

      <ScrollIndicator>
        <div />
      </ScrollIndicator>
    </HeroSection>
  );
};

export default Theme35Hero;
