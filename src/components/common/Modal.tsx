import { FC, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from '@emotion/styled'
import { theme } from '../../theme'

const ModalOverlay = styled.div`
  position: fixed;
  top: 0px;
  left: 0px;
  right: 0px;
  bottom: 0px;
  background: ${theme.palette.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
`

const ModalContent = styled.div`
  position: relative;
  background: ${theme.palette.background};
  padding: ${theme.spacing(3)};
  border-radius: 8px;
  max-height: 80vh;
  width: 60vw;
  overflow: auto;
  display: flex;
  justify-content: center;
`

const CloseButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: ${theme.palette.primary};
  border: none;
  padding: ${theme.spacing(1, 1.5)};
  border-radius: 16px;
  cursor: pointer;
  color: ${theme.palette.text.light};

  &:hover {
    opacity: 0.8;
  }
`

type TModalProps = {
  children: ReactNode
}

const Modal: FC<TModalProps> = ({ children }) => {
  const navigate = useNavigate()

  const handleClose = () => navigate(-1)

  return (
    <ModalOverlay onClick={handleClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={handleClose} data-testid="modal-close-button">
          X
        </CloseButton>
        {children}
      </ModalContent>
    </ModalOverlay>
  )
}

export default Modal
