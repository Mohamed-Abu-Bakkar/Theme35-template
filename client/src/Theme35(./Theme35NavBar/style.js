import styled from 'styled-components'
import { AppBar, Toolbar, Typography, Button } from '@mui/material'

export const StyledAppBar = styled(AppBar)`
  background: linear-gradient(45deg, #1976d2 30%, #21cbf3 90%);
  box-shadow: 0 3px 5px 2px rgba(25, 118, 210, 0.3);
`

export const StyledToolbar = styled(Toolbar)`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const LogoTypography = styled(Typography)`
  font-weight: bold;
  cursor: pointer;
  transition: color 0.3s ease;
  
  &:hover {
    color: #21cbf3;
  }
`

export const NavButton = styled(Button)`
  margin: 0 8px;
  color: white;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }
`