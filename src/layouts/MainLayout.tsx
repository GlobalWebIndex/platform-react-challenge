import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import styled from '@emotion/styled'

const Layout = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
`

const Content = styled.main`
  flex: 1;
  padding: 1rem;
  background-color: #f9f9f9;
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
