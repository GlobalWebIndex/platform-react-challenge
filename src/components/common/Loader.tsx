import { FC } from 'react'
import styled from '@emotion/styled'

import { theme } from '../../theme'

const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
`

const Spinner = styled.div<TStyleConfig>`
  border: ${(props) => props.borderWidth} solid ${theme.palette.border};
  border-left-color: ${theme.palette.primary};
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`

const styleConfig = {
  lg: {
    height: '100px',
    width: '100px',
    borderWidth: '8px',
  },
  md: {
    height: '50px',
    width: '50px',
    borderWidth: '4px',
  },
  sm: {
    height: '25px',
    width: '25px',
    borderWidth: '3px',
  },
}

type TStyleConfig = {
  height: string
  width: string
  borderWidth: string
}

type TLoaderProps = {
  size?: 'lg' | 'md' | 'sm'
}

const Loader: FC<TLoaderProps> = ({ size = 'sm' }) => {
  const { height, width, borderWidth } = styleConfig[size]

  return (
    <SpinnerContainer>
      <Spinner
        height={height}
        width={width}
        borderWidth={borderWidth}
        data-testid="spinner"
      />
    </SpinnerContainer>
  )
}

export default Loader
