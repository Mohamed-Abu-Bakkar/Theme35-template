import React from "react";
import { BookOpen, Film, Heart, Lightbulb } from "lucide-react";
import {
  Section,
  Container,
  Grid,
  Badge,
  Title,
  Paragraph,
  StatsGrid,
  StatCard,
  HighlightsGrid,
  HighlightCard,
  IconWrapper,
  HighlightTitle,
  HighlightText,
  QuoteWrapper,
  QuoteBox,
  QuoteText,
  QuoteAuthor,
} from "./style";

const Theme35About = () => {
  const highlights = [
    {
      icon: BookOpen,
      title: "Literature & History",
      description:
        "Deep connection to Tamil culture and heritage, promoting literary excellence.",
    },
    {
      icon: Film,
      title: "Cinema Background",
      description:
        "Understanding of creative arts and entertainment industry perspectives.",
    },
    {
      icon: Heart,
      title: "Social Justice",
      description:
        "Committed to equality, fairness, and progressive social reform.",
    },
    {
      icon: Lightbulb,
      title: "Innovation Focus",
      description:
        "Championing technological advancement and modern governance solutions.",
    },
  ];

  return (
    <Section id="about">
      <Container>
        <Grid>
          {/* Left Content */}
          <div>
            <div style={{ marginBottom: "1.5rem" }}>
              <Badge>About Udhayanidhi Stalin</Badge>
            </div>

            <Title>
              A Leader Rooted in <span>Tamil Values</span>
            </Title>

            <Paragraph>
              Udhayanidhi Stalin represents a new generation of political
              leadership in Tamil Nadu. With a unique background spanning
              cinema, literature, and politics, he brings fresh perspectives to
              governance and public service.
            </Paragraph>

            <Paragraph>
              His approach combines deep respect for Tamil heritage with
              innovative solutions for modern challenges. From youth empowerment
              to technological advancement, his vision encompasses inclusive
              development for all communities.
            </Paragraph>

            <StatsGrid>
              <StatCard>
                <div className="value">15+</div>
                <div className="label">Years of Public Service</div>
              </StatCard>
              <StatCard>
                <div className="value">50K+</div>
                <div className="label">Lives Directly Impacted</div>
              </StatCard>
            </StatsGrid>
          </div>

          {/* Right Content */}
          <HighlightsGrid>
            {highlights.map((highlight, index) => (
              <HighlightCard key={index}>
                <IconWrapper>
                  <highlight.icon size={32} />
                </IconWrapper>
                <HighlightTitle>{highlight.title}</HighlightTitle>
                <HighlightText>{highlight.description}</HighlightText>
              </HighlightCard>
            ))}
          </HighlightsGrid>
        </Grid>

        {/* Quote Section */}
        <QuoteWrapper>
          <QuoteBox>
            <QuoteText>
              "Leadership is not about being in charge. It's about taking care
              of those in your charge and serving the people with dedication and
              integrity."
            </QuoteText>
            <QuoteAuthor>— Udhayanidhi Stalin</QuoteAuthor>
          </QuoteBox>
        </QuoteWrapper>
      </Container>
    </Section>
  );
};

export default Theme35About;
