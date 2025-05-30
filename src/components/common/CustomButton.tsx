import { FC } from 'react'
import styled from '@emotion/styled'

import { theme } from '../../theme'

const Button = styled.button`
  background: ${theme.colors.primary};
  border: none;
  color: ${theme.colors.background};
  padding: ${theme.spacing(2)};
  margin: ${theme.spacing(2, 0)};
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  text-decoration: none;
  width: 220px;

  &:hover {
    background: ${theme.colors.hover};
  }
`

type TCustomButtonProps = {
  text: string
  onClick: () => void
  disabled?: boolean
}

const CustomButton: FC<TCustomButtonProps> = ({ text, onClick, disabled = false }) => {
  return (
    <Button onClick={onClick} disabled={disabled}>
      {text}
    </Button>
  )
}

export default CustomButton
