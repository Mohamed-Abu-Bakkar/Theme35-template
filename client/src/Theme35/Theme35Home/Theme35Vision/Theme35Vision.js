import React from "react";
import {
  Rocket,
  Users,
  Shield,
  Zap,
  GraduationCap,
  Building,
} from "lucide-react";

import {
  Section,
  Container,
  Header,
  HeaderBadge,
  HeaderTitle,
  HeaderSubtitle,
  InitiativesGrid,
  InitiativeCard,
  IconWrapper,
  InitiativeTitle,
  InitiativeDescription,
  FeatureList,
  FeatureItem,
  CTABox,
  CTATitle,
  CTAText,
  ActionButtons,
  ActionButton,
} from "./style";

const Theme35Vision = () => {
  const initiatives = [
    {
      icon: Rocket,
      title: "Innovation & Technology",
      description:
        "Driving digital transformation and technological advancement across Tamil Nadu.",
      features: ["Digital Governance", "Startup Ecosystem", "Tech Education"],
    },
    {
      icon: Users,
      title: "Youth Empowerment",
      description:
        "Creating opportunities and platforms for young leaders to shape the future.",
      features: [
        "Skill Development",
        "Employment Programs",
        "Leadership Training",
      ],
    },
    {
      icon: Shield,
      title: "Social Justice",
      description:
        "Ensuring equality and fair treatment for all communities and individuals.",
      features: ["Equal Rights", "Community Support", "Legal Reform"],
    },
    {
      icon: Zap,
      title: "Economic Growth",
      description:
        "Fostering sustainable economic development and prosperity for all.",
      features: ["Industry Growth", "Job Creation", "Investment Attraction"],
    },
    {
      icon: GraduationCap,
      title: "Education Excellence",
      description:
        "Building world-class educational infrastructure and opportunities.",
      features: [
        "Quality Education",
        "Research Centers",
        "Scholarship Programs",
      ],
    },
    {
      icon: Building,
      title: "Infrastructure Development",
      description:
        "Modern infrastructure that supports growth and improves quality of life.",
      features: ["Smart Cities", "Transportation", "Healthcare Facilities"],
    },
  ];

  return (
    <Section id="vision">
      <Container>
        {/* Header */}
        <Header>
          <HeaderBadge>Vision & Initiatives</HeaderBadge>
          <HeaderTitle>
            Building a <span>Progressive</span> Tamil Nadu
          </HeaderTitle>
          <HeaderSubtitle>
            Our comprehensive vision encompasses every aspect of governance,
            from technological innovation to social justice, ensuring inclusive
            growth for all citizens.
          </HeaderSubtitle>
        </Header>

        {/* Initiatives Grid */}
        <InitiativesGrid>
          {initiatives.map((initiative, index) => (
            <InitiativeCard key={index}>
              <IconWrapper>
                <initiative.icon size={32} />
              </IconWrapper>

              <InitiativeTitle>{initiative.title}</InitiativeTitle>
              <InitiativeDescription>
                {initiative.description}
              </InitiativeDescription>

              <FeatureList>
                {initiative.features.map((feature, featureIndex) => (
                  <FeatureItem key={featureIndex}>
                    <div />
                    <span>{feature}</span>
                  </FeatureItem>
                ))}
              </FeatureList>
            </InitiativeCard>
          ))}
        </InitiativesGrid>

        {/* CTA Section */}
        <CTABox>
          <CTATitle>Join the Movement for Change</CTATitle>
          <CTAText>
            Be part of the transformation. Together, we can build a Tamil Nadu
            that leads in innovation, equality, and prosperity.
          </CTAText>
          <ActionButtons>
            <ActionButton variant="contained" color="primary">
              Get Involved
            </ActionButton>
            <ActionButton variant="outlined" color="primary">
              Learn More
            </ActionButton>
          </ActionButtons>
        </CTABox>
      </Container>
    </Section>
  );
};

export default Theme35Vision;
