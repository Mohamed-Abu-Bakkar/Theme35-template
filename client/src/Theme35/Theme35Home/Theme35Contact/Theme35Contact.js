import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import {
  Section,
  Container,
  Header,
  HeaderBadge,
  HeaderTitle,
  HeaderSubtitle,
  Grid,
  InfoTitle,
  InfoText,
  InfoItem,
  InfoIcon,
  InfoContent,
  SocialWrapper,
  SocialTitle,
  SocialGrid,
  SocialLink,
  FormWrapper,
  Label,
  StyledInput,
  StyledTextarea,
  SubmitButton,
  NewsletterBox,
  NewsletterTitle,
  NewsletterText,
  NewsletterForm,
  NewsletterInput,
  NewsletterButton,
} from "./style";

const Theme35Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent! Thank you for your message.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      details: ["info@udhayanidhistalin.in", "media@udhayanidhistalin.in"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 44 1234 5678", "+91 44 8765 4321"],
    },
    {
      icon: MapPin,
      title: "Office",
      details: ["123 Anna Salai", "Chennai, Tamil Nadu 600002"],
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Instagram, href: "#" },
    { icon: Youtube, href: "#" },
  ];

  return (
    <Section id="contact">
      <Container>
        {/* Header */}
        <Header>
          <HeaderBadge>Connect & Engage</HeaderBadge>
          <HeaderTitle>
            Let's Build the Future <span>Together</span>
          </HeaderTitle>
          <HeaderSubtitle>
            Your voice matters. Share your ideas, concerns, and suggestions.
            Together, we can create positive change for Tamil Nadu.
          </HeaderSubtitle>
        </Header>

        <Grid>
          {/* Contact Information */}
          <div>
            <InfoTitle>Get in Touch</InfoTitle>
            <InfoText>
              We're here to listen and engage with you. Reach out through any of
              the following channels.
            </InfoText>

            {contactInfo.map((info, index) => (
              <InfoItem key={index}>
                <InfoIcon>
                  <info.icon size={24} />
                </InfoIcon>
                <InfoContent>
                  <h4>{info.title}</h4>
                  {info.details.map((detail, i) => (
                    <p key={i}>{detail}</p>
                  ))}
                </InfoContent>
              </InfoItem>
            ))}

            {/* Social Links */}
            <SocialWrapper>
              <SocialTitle>Follow Us</SocialTitle>
              <SocialGrid>
                {socialLinks.map((social, index) => (
                  <SocialLink key={index} href={social.href}>
                    <social.icon size={20} />
                  </SocialLink>
                ))}
              </SocialGrid>
            </SocialWrapper>
          </div>

          {/* Contact Form */}
          <FormWrapper>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gap: "1.5rem" }}>
                <div
                  style={{
                    display: "grid",
                    gap: "1.5rem",
                    gridTemplateColumns: "1fr 1fr",
                  }}
                >
                  <div>
                    <Label>Full Name *</Label>
                    <StyledInput
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label>Email Address *</Label>
                    <StyledInput
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gap: "1.5rem",
                    gridTemplateColumns: "1fr 1fr",
                  }}
                >
                  <div>
                    <Label>Phone Number</Label>
                    <StyledInput
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 12345 67890"
                    />
                  </div>
                  <div>
                    <Label>Subject *</Label>
                    <StyledInput
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label>Message *</Label>
                  <StyledTextarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your thoughts, suggestions, or questions..."
                    required
                    multiline
                    rows={6}
                  />
                </div>

                <SubmitButton
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                >
                  Send Message{" "}
                  <Send style={{ marginLeft: "0.5rem" }} size={20} />
                </SubmitButton>
              </div>
            </form>
          </FormWrapper>
        </Grid>

        {/* Newsletter */}
        <NewsletterBox>
          <NewsletterTitle>Stay Updated</NewsletterTitle>
          <NewsletterText>
            Subscribe to our newsletter for the latest updates, initiatives, and
            news.
          </NewsletterText>
          <NewsletterForm>
            <NewsletterInput
              type="email"
              placeholder="Enter your email"
              variant="outlined"
            />
            <NewsletterButton>Subscribe</NewsletterButton>
          </NewsletterForm>
        </NewsletterBox>
      </Container>
    </Section>
  );
};

export default Theme35Contact;
