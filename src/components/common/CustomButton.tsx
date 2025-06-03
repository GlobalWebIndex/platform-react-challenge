import { FC, ReactNode } from 'react'
import styled from '@emotion/styled'

import { theme } from '../../theme'

const Button = styled.button`
  background: ${theme.palette.primary};
  border: none;
  color: ${theme.palette.background};
  padding: ${theme.spacing(1)};
  margin: ${theme.spacing(2, 0, 0, 0)};
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  text-decoration: none;
  width: 220px;
  height: 50px;

  &:hover {
    opacity: 0.8;
  }

  &:disabled {
    cursor: not-allowed;
    &:hover {
      opacity: 1;
    }
  }
`

type TCustomButtonProps = {
  children: ReactNode
  onClick: () => void
  disabled?: boolean
  dataTestId?: string
}

const CustomButton: FC<TCustomButtonProps> = ({
  children,
  onClick,
  disabled = false,
  dataTestId = 'custom-button',
}) => {
  return (
    <Button onClick={onClick} disabled={disabled} data-testid={dataTestId}>
      {children}
    </Button>
  )
}

export default CustomButton
