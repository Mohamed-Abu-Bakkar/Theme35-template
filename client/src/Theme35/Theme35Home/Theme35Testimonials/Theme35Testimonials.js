import React from "react";
import { Quote, Star } from "lucide-react";
import {
  Section,
  Container,
  Header,
  HeaderBadge,
  HeaderTitle,
  HeaderSubtitle,
  TestimonialsGrid,
  TestimonialCard,
  QuoteRow,
  QuoteText,
  CardFooter,
  GradientCard,
  GradientQuoteText,
  GradientFooter,
  StatsGrid,
  StatBox,
} from "./style";

const Theme35Testimonials = () => {
  const testimonials = [
    {
      name: "Dr. Priya Krishnan",
      role: "Education Advocate",
      location: "Chennai",
      content:
        "Udhayanidhi Stalin's commitment to education reform has been transformative. His innovative approaches to learning and technology integration have opened new opportunities for our children. His vision for inclusive education resonates with educators across Tamil Nadu.",
      rating: 5,
    },
    {
      name: "Rajesh Kumar",
      role: "Small Business Owner",
      location: "Coimbatore",
      content:
        "As a small business owner, I've witnessed firsthand how his policies support entrepreneurs and local businesses. The startup ecosystem he's fostering has created real opportunities for young innovators. His understanding of economic challenges is remarkable.",
      rating: 5,
    },
    {
      name: "Meera Devi",
      role: "Social Worker",
      location: "Madurai",
      content:
        "His dedication to social justice and community welfare is inspiring. The initiatives he champions have made tangible differences in rural communities. He listens to grassroots voices and translates concerns into meaningful action.",
      rating: 5,
    },
    {
      name: "Arjun Venkat",
      role: "Tech Professional",
      location: "Bangalore (Tamil Nadu origin)",
      content:
        "His progressive stance on technology and digital governance has positioned Tamil Nadu as a leader in innovation. His ability to bridge traditional values with modern solutions is exactly what our state needs for the future.",
      rating: 5,
    },
    {
      name: "Lakshmi Narayan",
      role: "Retired Government Officer",
      location: "Trichy",
      content:
        "In my 35 years of public service, I've rarely seen a leader who combines vision with practical implementation so effectively. His respect for institutional wisdom while driving reform shows maturity beyond his years.",
      rating: 5,
    },
  ];

  return (
    <Section id="testimonials">
      <Container>
        {/* Header */}
        <Header>
          <HeaderBadge>What People Are Saying</HeaderBadge>
          <HeaderTitle>
            Voices from <span>Tamil Nadu</span>
          </HeaderTitle>
          <HeaderSubtitle>
            Hear directly from citizens, professionals, and community leaders
            about the impact of progressive leadership and vision for our state.
          </HeaderSubtitle>
        </Header>

        {/* First Row of Testimonials */}
        <TestimonialsGrid>
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <TestimonialCard key={index}>
              <QuoteRow>
                <Quote size={32} color="rgba(255,77,77,0.5)" />
                <div style={{ display: "flex" }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} color="#facc15" fill="#facc15" />
                  ))}
                </div>
              </QuoteRow>

              <QuoteText>"{testimonial.content}"</QuoteText>

              <CardFooter>
                <h4>{testimonial.name}</h4>
                <p className="role">{testimonial.role}</p>
                <p className="location">{testimonial.location}</p>
              </CardFooter>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>

        {/* Second Row of Gradient Testimonials */}
        <div
          style={{
            display: "grid",
            gap: "2rem",
            gridTemplateColumns: "1fr",
          }}
        >
          {testimonials.slice(3).map((testimonial, index) => (
            <GradientCard key={index + 3}>
              <QuoteRow>
                <Quote size={32} color="rgba(255,255,255,0.5)" />
                <div style={{ display: "flex" }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} color="#fde047" fill="#fde047" />
                  ))}
                </div>
              </QuoteRow>

              <GradientQuoteText>"{testimonial.content}"</GradientQuoteText>

              <GradientFooter>
                <h4>{testimonial.name}</h4>
                <p className="role">{testimonial.role}</p>
                <p className="location">{testimonial.location}</p>
              </GradientFooter>
            </GradientCard>
          ))}
        </div>

        {/* Stats Section */}
        <StatsGrid>
          <StatBox>
            <h3>95%</h3>
            <p>Approval Rating</p>
          </StatBox>
          <StatBox>
            <h3>10M+</h3>
            <p>Citizens Reached</p>
          </StatBox>
          <StatBox>
            <h3>500+</h3>
            <p>Public Meetings</p>
          </StatBox>
          <StatBox>
            <h3>25+</h3>
            <p>Major Initiatives</p>
          </StatBox>
        </StatsGrid>
      </Container>
    </Section>
  );
};

export default Theme35Testimonials;
