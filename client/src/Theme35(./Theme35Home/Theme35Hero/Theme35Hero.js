import React from 'react'
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  useTheme,
  useMediaQuery
} from '@mui/material'
import styled from 'styled-components'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

const HeroSection = styled(Box)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    width: 200%;
    height: 200%;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2" fill="rgba(255,255,255,0.1)"/></svg>');
    animation: float 20s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(180deg); }
  }
`

const HeroContent = styled(Box)`
  position: relative;
  z-index: 1;
  text-align: center;
  color: white;
`

const HeroTitle = styled(Typography)`
  font-weight: 700;
  margin-bottom: 24px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`

const HeroSubtitle = styled(Typography)`
  margin-bottom: 32px;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`

const CTAButton = styled(Button)`
  padding: 12px 32px;
  font-size: 1.1rem;
  font-weight: 600;
  background: linear-gradient(45deg, #ff6b6b, #ee5a24);
  border-radius: 30px;
  transition: all 0.3s ease;
  
  &:hover {
    background: linear-gradient(45deg, #ee5a24, #ff6b6b);
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(238, 90, 36, 0.4);
  }
`

const Theme35Hero = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  return (
    <HeroSection>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12}>
            <HeroContent>
              <HeroTitle 
                variant={isMobile ? 'h3' : 'h1'}
                component="h1"
              >
                Welcome to Theme35
              </HeroTitle>
              <HeroSubtitle 
                variant={isMobile ? 'h6' : 'h5'}
                component="p"
              >
                Transform your digital presence with our cutting-edge solutions.
                We create beautiful, functional, and responsive designs that elevate your brand.
              </HeroSubtitle>
              <Box sx={{ mt: 4 }}>
                <CTAButton
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                >
                  Get Started
                </CTAButton>
              </Box>
            </HeroContent>
          </Grid>
        </Grid>
      </Container>
    </HeroSection>
  )
}

export default Theme35Hero