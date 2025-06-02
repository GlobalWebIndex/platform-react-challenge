import { Outlet } from 'react-router-dom'
import Navbar from '../common/Navbar'
import styled from '@emotion/styled'
import { theme } from '../../theme'

const Layout = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
`

const Content = styled.main`
  padding: ${theme.spacing(3)};
  background-color: ${theme.palette.background};
  display: flex;
  flex-direction: column;
  align-items: center;
`

export default function MainLayout() {
  return (
    <Layout>
      <Navbar />
      <Content>
        <Outlet />
      </Content>
    </Layout>
  )
}
