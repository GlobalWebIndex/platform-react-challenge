import { FC, ReactNode } from 'react';
import MuiModal from '@mui/material/Modal';
import Card from '@mui/material/Card';

interface ModalProps {
  children?: ReactNode;
  open: boolean;
  onClose?: any;
  keepMounted?: boolean;
}

const Modal: FC<ModalProps> = ({ children, open, onClose, keepMounted }) => {
  return (
    <MuiModal
      open={open}
      onClose={onClose}
      keepMounted={keepMounted}
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <Card sx={{ maxWidth: 345 }}>{children}</Card>
    </MuiModal>
  );
};

export default Modal;
