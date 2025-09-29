import React from "react";
import { Heart, ArrowUp } from "lucide-react";
import {
  FooterWrapper,
  Container,
  Grid,
  Brand,
  BrandTitle,
  BrandSubtitle,
  Description,
  QuickLinks,
  Bottom,
  BackToTop,
} from "./style";

const Theme35Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Vision", href: "#vision" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Accessibility", href: "#" },
  ];

  return (
    <FooterWrapper>
      <Container>
        <Grid>
          {/* Brand Section */}
          <Brand>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "1.5rem",
              }}
            >
              <BrandTitle>US</BrandTitle>
              <BrandSubtitle>Udhayanidhi Stalin</BrandSubtitle>
            </div>
            <Description>
              A New Voice. A New Vision. Building a progressive Tamil Nadu
              through innovation, justice, and inclusive leadership.
            </Description>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: "0.875rem",
                color: "rgba(31,41,55,0.6)",
              }}
            >
              <span>Made with</span>
              <Heart
                size={16}
                style={{ margin: "0 0.25rem", color: "#ff4d4d" }}
              />
              <span>for Tamil Nadu</span>
            </div>
          </Brand>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: "700", marginBottom: "1.5rem" }}>
              Quick Links
            </h4>
            <QuickLinks>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </QuickLinks>
          </div>

          {/* Legal Links */}
          <div>
            <h4 style={{ fontWeight: "700", marginBottom: "1.5rem" }}>Legal</h4>
            <QuickLinks>
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </QuickLinks>
          </div>
        </Grid>

        {/* Bottom Footer */}
        <Bottom>
          <small>© 2024 Udhayanidhi Stalin. All rights reserved.</small>
          <BackToTop onClick={scrollToTop}>
            Back to top <ArrowUp size={16} />
          </BackToTop>
        </Bottom>
      </Container>
    </FooterWrapper>
  );
};

export default Theme35Footer;
