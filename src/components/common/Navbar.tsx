import { Link, useLocation } from 'react-router-dom'
import styled from '@emotion/styled'

import { theme } from '../../theme'
import { routesConfig } from '../../constants'
import { createShouldForwardProp } from '../../utils/emotionUtils'

// filter out the `isActive` prop from being forwarded to the DOM element
const shouldForwardProp = createShouldForwardProp(['isActive'])

const Nav = styled.nav`
  padding: ${theme.spacing(2, 0)};
  margin: ${theme.spacing(0, 3)};
  display: flex;
  align-items: center;
  border-bottom: 1px solid ${theme.palette.border};
  background-color: ${theme.palette.background};
`

const LinksWrapper = styled.div`
  margin-left: auto;
`

const NavbarHeader = styled(Link)`
  color: ${theme.palette.primary};
  font-size: 25px;
  text-decoration: none;
`

const StyledLink = styled(Link, {
  shouldForwardProp,
})<{ isActive: boolean }>`
  margin-left: ${theme.spacing(2)};
  color: ${({ isActive }) =>
    isActive ? theme.palette.text.light : theme.palette.text.dark};
  padding: ${theme.spacing(1.5)};
  background: ${({ isActive }) => (isActive ? theme.palette.primary : 'none')};
  border-radius: 10px;
  text-decoration: none;

  &:hover {
    background: ${({ isActive }) =>
      isActive ? theme.palette.primary : theme.palette.secondary};
  }
`

export default function Navbar() {
  const location = useLocation()

  return (
    <Nav>
      <NavbarHeader to={routesConfig.home}>The Cat Lover</NavbarHeader>
      <LinksWrapper>
        <StyledLink to={routesConfig.home} isActive={location.pathname === '/'}>
          Home
        </StyledLink>
        <StyledLink
          to={routesConfig.breeds}
          isActive={location.pathname.startsWith('/breeds')}
        >
          Breeds
        </StyledLink>
        <StyledLink
          to={routesConfig.favourites}
          isActive={location.pathname === '/favourites'}
        >
          Favourites
        </StyledLink>
      </LinksWrapper>
    </Nav>
  )
}
