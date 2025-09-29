import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import {
  NavWrapper,
  Container,
  NavFlex,
  Logo,
  DesktopMenu,
  MobileMenuButton,
  MobileMenu,
} from "./style";

const Theme35NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Vision", href: "#vision" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <NavWrapper scrolled={isScrolled}>
      <Container>
        <NavFlex>
          {/* Logo */}
          <Logo>
            US <span>Udhayanidhi Stalin</span>
          </Logo>

          {/* Desktop Navigation */}
          <DesktopMenu>
            {navLinks.map((link) => (
              <a key={link.name} href={link.href}>
                {link.name}
              </a>
            ))}
            <button className="btn-command">Join the Movement</button>
          </DesktopMenu>

          {/* Mobile Menu Button */}
          <MobileMenuButton onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </MobileMenuButton>
        </NavFlex>

        {/* Mobile Navigation */}
        {isOpen && (
          <MobileMenu>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="btn-command">Join the Movement</button>
          </MobileMenu>
        )}
      </Container>
    </NavWrapper>
  );
};

export default Theme35NavBar;
