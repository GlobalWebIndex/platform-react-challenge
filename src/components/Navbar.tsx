import { Link, useLocation } from 'react-router-dom'
import styled from '@emotion/styled'

import { theme } from '../theme'

const Nav = styled.nav`
  padding: ${theme.spacing(1.25, 3)};
  display: flex;
  align-items: center;
  border-bottom: 1px solid ${theme.colors.border};
`

const LinksWrapper = styled.div`
  margin-left: auto;
`

const NavbarHeader = styled(Link)`
  color: ${theme.colors.primary};
  font-size: 25px;
  text-decoration: none;
`

const StyledLink = styled(Link)<{ active: boolean }>`
  margin-left: ${theme.spacing(2)};
  color: ${({ active }) => (active ? theme.colors.white : theme.colors.text)};
  padding: ${theme.spacing(1.5)};
  background: ${({ active }) => (active ? theme.colors.primary : 'none')};
  border-radius: 10px;
  text-decoration: none;

  &:hover {
    background: ${({ active }) => (active ? theme.colors.primary : theme.colors.hover)};
  }
`

export default function Navbar() {
  const location = useLocation()

  return (
    <Nav>
      <NavbarHeader to="/">The Cat Lover</NavbarHeader>
      <LinksWrapper>
        <StyledLink to="/" active={location.pathname === '/'}>
          Home
        </StyledLink>
        <StyledLink to="/breeds" active={location.pathname.startsWith('/breeds')}>
          Breeds
        </StyledLink>
        <StyledLink to="/favourites" active={location.pathname === '/favourites'}>
          Favourites
        </StyledLink>
      </LinksWrapper>
    </Nav>
  )
}
