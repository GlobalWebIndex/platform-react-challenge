import { FC, ReactNode } from 'react'
import styled from '@emotion/styled'

import { theme } from '../../theme'

const Container = styled.div<{ columns: number }>`
  display: grid;
  grid-template-columns: ${({ columns }) => `repeat(${columns}, 1fr)`};
  grid-gap: ${theme.spacing(1.5)};
`

type TGridContainerProps = {
  children: ReactNode
  columns?: number
}

const GridContainer: FC<TGridContainerProps> = ({ children, columns = 4 }) => {
  return <Container columns={columns}>{children}</Container>
}

export default GridContainer
